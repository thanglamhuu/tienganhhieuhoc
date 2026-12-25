import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  Timestamp,
  GeoPoint,
  DocumentReference,
} from 'firebase/firestore';
import { db, auth } from '../firebase';

/**
 * Sao lưu / khôi phục TOÀN BỘ dữ liệu Firestore của ứng dụng.
 *
 * Định dạng file (giữ tương thích với bản backup cũ):
 *   {
 *     __meta: { version, createdAt, createdBy, counts, errors },
 *     <collection>: { <docId>: { ...fields, __collections: { <sub>: { <docId>: {...} } } } }
 *   }
 * Các kiểu đặc biệt của Firestore được mã hoá để khôi phục đúng kiểu:
 *   Timestamp -> { __type: 'timestamp', seconds, nanoseconds }
 *   GeoPoint  -> { __type: 'geopoint', latitude, longitude }
 *   DocRef    -> { __type: 'ref', path }
 */

/** Cây collection của ứng dụng (lấy theo firestore.rules và các đường dẫn dùng trong code). */
type Schema = { [collection: string]: Schema };

export const BACKUP_SCHEMA: Schema = {
  courses: {
    lessons: { words: {}, vocabSections: {}, quizSections: {} },
  },
  mockExams: {
    sections: { words: {}, questions: {}, errors: {} },
  },
  users: {
    pinnedWords: {},
    wrongQuestions: {},
    wordReviews: {},
    activityLogs: {},
    lessonProgress: {},
    courseProgress: {},
    goals: {},
  },
  leaderboard: {},
  feedbacks: {},
  login_sessions: {},
};

/** Collection gốc được khôi phục mặc định (login_sessions bị rules cấm ghi). */
export const DEFAULT_RESTORE_COLLECTIONS = [
  'courses',
  'mockExams',
  'users',
  'leaderboard',
  'feedbacks',
];

export const BACKUP_VERSION = 2;
const CONCURRENCY = 10;

export type BackupProgress = (message: string) => void;

export interface BackupMeta {
  version: number;
  createdAt: string;
  createdBy: string | null;
  counts: Record<string, number>;
  errors: { path: string; message: string }[];
}

export interface RestoreReport {
  written: number;
  failed: { path: string; message: string }[];
}

// ---------- Mã hoá / giải mã kiểu Firestore ----------

function encodeValue(value: any): any {
  if (value === null || value === undefined) return value;
  if (value instanceof Timestamp) {
    return { __type: 'timestamp', seconds: value.seconds, nanoseconds: value.nanoseconds };
  }
  if (value instanceof GeoPoint) {
    return { __type: 'geopoint', latitude: value.latitude, longitude: value.longitude };
  }
  if (value instanceof DocumentReference) {
    return { __type: 'ref', path: value.path };
  }
  if (Array.isArray(value)) return value.map(encodeValue);
  if (typeof value === 'object') {
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) out[k] = encodeValue(v);
    return out;
  }
  return value;
}

function decodeValue(value: any): any {
  if (value === null || value === undefined) return value;
  if (Array.isArray(value)) return value.map(decodeValue);
  if (typeof value === 'object') {
    if (value.__type === 'timestamp') return new Timestamp(value.seconds, value.nanoseconds);
    if (value.__type === 'geopoint') return new GeoPoint(value.latitude, value.longitude);
    if (value.__type === 'ref') return doc(db, value.path);
    // Bản backup cũ: Timestamp bị JSON.stringify thành { seconds, nanoseconds [, type] }
    const keys = Object.keys(value);
    if (
      typeof value.seconds === 'number' &&
      typeof value.nanoseconds === 'number' &&
      keys.every((k) => ['seconds', 'nanoseconds', 'type'].includes(k))
    ) {
      return new Timestamp(value.seconds, value.nanoseconds);
    }
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(value)) out[k] = decodeValue(v);
    return out;
  }
  return value;
}

// ---------- Tiện ích chạy song song có giới hạn ----------

async function runPool<T>(items: T[], worker: (item: T) => Promise<void>) {
  let index = 0;
  const runners = Array.from({ length: Math.min(CONCURRENCY, items.length) }, async () => {
    while (index < items.length) {
      const item = items[index++];
      await worker(item);
    }
  });
  await Promise.all(runners);
}

const errMsg = (e: any) => (e?.code ? `${e.code}: ${e.message}` : String(e?.message ?? e));

// ---------- Backup ----------

async function backupCollection(
  path: string,
  schema: Schema,
  meta: BackupMeta,
  onProgress?: BackupProgress,
): Promise<Record<string, any>> {
  const result: Record<string, any> = {};
  const snap = await getDocs(collection(db, path));
  const top = path.split('/')[0];
  meta.counts[top] = (meta.counts[top] ?? 0) + snap.size;

  const subNames = Object.keys(schema);
  await runPool(snap.docs, async (d) => {
    const entry: Record<string, any> = encodeValue(d.data());
    if (subNames.length) {
      entry.__collections = {};
      for (const sub of subNames) {
        const subPath = `${path}/${d.id}/${sub}`;
        try {
          entry.__collections[sub] = await backupCollection(subPath, schema[sub], meta, onProgress);
        } catch (e) {
          meta.errors.push({ path: subPath, message: errMsg(e) });
          entry.__collections[sub] = {};
        }
      }
    }
    result[d.id] = entry;
  });
  return result;
}

/** Đọc toàn bộ dữ liệu theo BACKUP_SCHEMA. Lỗi từng nhánh được ghi vào __meta.errors, không dừng cả quá trình. */
export async function backupFirestore(onProgress?: BackupProgress) {
  const meta: BackupMeta = {
    version: BACKUP_VERSION,
    createdAt: new Date().toISOString(),
    createdBy: auth.currentUser?.email ?? null,
    counts: {},
    errors: [],
  };
  const data: Record<string, any> = { __meta: meta };

  for (const [name, schema] of Object.entries(BACKUP_SCHEMA)) {
    onProgress?.(`Đang sao lưu ${name}...`);
    try {
      data[name] = await backupCollection(name, schema, meta, onProgress);
    } catch (e) {
      meta.errors.push({ path: name, message: errMsg(e) });
      data[name] = {};
      // Không đọc được danh sách users (không phải giáo viên) -> chỉ sao lưu user hiện tại.
      if (name === 'users' && auth.currentUser) {
        try {
          const uid = auth.currentUser.uid;
          const my = await getDoc(doc(db, 'users', uid));
          if (my.exists()) {
            const entry: Record<string, any> = encodeValue(my.data());
            entry.__collections = {};
            for (const sub of Object.keys(schema)) {
              try {
                entry.__collections[sub] = await backupCollection(`users/${uid}/${sub}`, schema[sub], meta);
              } catch (err) {
                meta.errors.push({ path: `users/${uid}/${sub}`, message: errMsg(err) });
              }
            }
            data.users[uid] = entry;
            meta.counts.users = (meta.counts.users ?? 0) + 1;
          }
        } catch (err) {
          meta.errors.push({ path: `users/${auth.currentUser.uid}`, message: errMsg(err) });
        }
      }
    }
  }
  onProgress?.('Sao lưu xong');
  return data;
}

/** Tải file backup JSON về máy. Trả về meta để hiển thị tóm tắt. */
export async function downloadBackup(onProgress?: BackupProgress): Promise<BackupMeta> {
  const data = await backupFirestore(onProgress);
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `backup_${data.__meta.createdAt.replace(/[:.]/g, '-')}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return data.__meta as BackupMeta;
}

// ---------- Restore ----------

type WriteJob = { path: string; data: any; merge: boolean };

function collectWrites(path: string, docs: Record<string, any>, merge: boolean, jobs: WriteJob[]) {
  for (const [id, raw] of Object.entries(docs ?? {})) {
    if (!raw || typeof raw !== 'object') continue;
    const { __collections, ...fields } = raw as any;
    const docPath = `${path}/${id}`;
    jobs.push({ path: docPath, data: decodeValue(fields), merge });
    if (__collections) {
      for (const [sub, subDocs] of Object.entries(__collections)) {
        collectWrites(`${docPath}/${sub}`, subDocs as any, false, jobs);
      }
    }
  }
}

/**
 * Ghi đè dữ liệu từ file backup (bản v1 cũ và v2 đều được).
 * Document của users được merge; các document khác được ghi đè.
 * Document nào bị rules từ chối sẽ nằm trong report.failed, các document khác vẫn được ghi.
 */
export async function restoreFirestore(
  data: any,
  options: { collections?: string[]; onProgress?: BackupProgress } = {},
): Promise<RestoreReport> {
  const wanted = options.collections ?? DEFAULT_RESTORE_COLLECTIONS;
  const jobs: WriteJob[] = [];
  for (const name of wanted) {
    if (data?.[name]) collectWrites(name, data[name], name === 'users', jobs);
  }

  const report: RestoreReport = { written: 0, failed: [] };
  let done = 0;
  await runPool(jobs, async (job) => {
    try {
      await setDoc(doc(db, job.path), job.data, job.merge ? { merge: true } : {});
      report.written++;
    } catch (e) {
      report.failed.push({ path: job.path, message: errMsg(e) });
    }
    done++;
    if (done % 50 === 0 || done === jobs.length) {
      options.onProgress?.(`Đang khôi phục ${done}/${jobs.length}...`);
    }
  });
  return report;
}
