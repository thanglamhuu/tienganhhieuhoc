// Bộ chạy hàng đợi prompt trên gemini.google.com (dán vào trang qua javascript_tool, lưu ở localStorage.__gr để nạp lại).
// Hàng đợi và kết quả lưu ở IndexedDB "gr" (store jobs: {id,prompt,status,res,tries,tab}).
(() => {
  const S = ms => new Promise(r => setTimeout(r, ms));
  const db = () => new Promise((ok, no) => { const q = indexedDB.open('gr', 1); q.onupgradeneeded = () => q.result.createObjectStore('jobs', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); });
  const tx = async (mode, fn) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('jobs', mode); const s = t.objectStore('jobs'); const r = fn(s); t.oncomplete = () => ok(r && r.result !== undefined ? r.result : r); t.onerror = () => no(t.error); }); };
  const all = () => tx('readonly', s => s.getAll());
  const put = j => tx('readwrite', s => s.put(j));
  window.__grAdd = async (jobs, reset) => { for (const j of jobs) { if (!reset) { const old = await tx('readonly', s => s.get(j.id)); if (old && old.status === 'done') continue; } await put({ id: j.id, prompt: j.prompt, status: 'todo', res: '', tries: 0 }); } return (await all()).length; };
  window.__grStat = async () => { const a = await all(); const c = {}; a.forEach(j => c[j.status] = (c[j.status] || 0) + 1); return { c, run: !!window.__grRunning, cur: window.__grCur, err: a.filter(j => j.status === 'fail').map(j => j.id).slice(0, 30), log: (window.__grLog || []).slice(-5) }; };
  const log = m => { (window.__grLog = window.__grLog || []).push(new Date().toLocaleTimeString() + ' ' + m); };
  const q = sel => document.querySelector(sel);
  const ensureTemp = async () => {
    for (let k = 0; k < 20; k++) {
      if (q('[aria-label="Turn off temporary chat"],[aria-label="Tắt cuộc trò chuyện tạm thời"]')) return true;
      const b = q('[aria-label="Turn on temporary chat"],[aria-label="Bật cuộc trò chuyện tạm thời"]'); if (b) { b.click(); await S(1500); continue; }
      await S(500);
    }
    throw 'temp chat not on';
  };
  const ensureMode = async () => {
    const m = window.__grMode || 'Neon';
    for (let k = 0; k < 6; k++) {
      const p = q('[aria-label^="Open mode picker"],[aria-label^="Mở công cụ chọn chế độ"]');
      if (p && p.getAttribute('aria-label').includes(m)) return true;
      if (p) { p.click(); await S(1000); const it = [...document.querySelectorAll('button,[role=menuitem],[role=menuitemradio]')].find(e => e.offsetParent && e.innerText.includes(m) && !/mode picker|chọn chế độ/.test(e.getAttribute('aria-label') || '')); if (it) it.click(); }
      await S(1000);
    }
    throw 'mode not set';
  };
  const newChat = async () => { const b = [...document.querySelectorAll('a,button')].find(e => (e.getAttribute('aria-label') || '') === 'New chat' || (e.getAttribute('aria-label') || '') === 'Cuộc trò chuyện mới'); if (b) b.click(); await S(2500); await ensureTemp(); await ensureMode(); };
  const busy = () => !!q('[aria-label="Stop response"],[aria-label="Dừng phản hồi"]') || [...document.querySelectorAll('button')].some(b => /^(Stop|Dừng)/i.test(b.getAttribute('aria-label') || ''));
  const lastResp = () => { const r = [...document.querySelectorAll('model-response')].pop(); return r ? r : null; };
  const extract = r => { if (!r) return ''; const codes = [...r.querySelectorAll('pre code, code-block code')]; let t = codes.map(c => c.innerText).sort((a, b) => b.length - a.length)[0] || ''; if (!t) { const m = r.innerText.match(/\[[\s\S]*\]/); t = m ? m[0] : ''; } return t.trim(); };
  const okJson = t => { try { const v = JSON.parse(t); return Array.isArray(v) && v.length > 0; } catch (e) { return false; } };
  const ask = async (prompt) => {
    await newChat();
    const ed = q('.ql-editor'); if (!ed) throw 'no editor';
    ed.focus(); document.execCommand('selectAll'); document.execCommand('insertText', false, prompt); await S(1200);
    if (ed.innerText.length < prompt.length * 0.9) throw 'paste short ' + ed.innerText.length + '/' + prompt.length;
    if (!q('[aria-label="Turn off temporary chat"],[aria-label="Tắt cuộc trò chuyện tạm thời"]')) throw 'temp off before send';
    if (!(q('[aria-label^="Open mode picker"],[aria-label^="Mở công cụ chọn chế độ"]')?.getAttribute('aria-label') || '').includes(window.__grMode || 'Neon')) throw 'mode wrong before send';
    const prev = lastResp();
    const send = q('[aria-label="Send message"],[aria-label="Gửi tin nhắn"]'); if (!send) throw 'no send'; send.click();
    const t0 = Date.now(); let last = '', stable = 0;
    while (Date.now() - t0 < 600000) {
      await S(2000);
      const cur = lastResp(); if (!cur || cur === prev) continue;
      const t = extract(lastResp());
      if (!busy() && t && t === last) { if (++stable >= 2) return t; } else stable = 0;
      last = t;
      if (!busy() && Date.now() - t0 > 60000 && !t) { const tx = (lastResp() || {}).innerText || ''; if (tx.length > 0) return ''; }
    }
    return last;
  };
  window.__grRun = async (tab) => {
    if (window.__grRunning) return 'already';
    window.__grRunning = true; window.__grStop = false;
    try {
      while (!window.__grStop) {
        const a = await all();
        const j = a.find(x => x.status === 'todo' || x.status === 'retry' || (x.status === 'doing' && x.tab === tab && x.id !== window.__grCur));
        if (!j) break;
        j.status = 'doing'; j.tab = tab; await put(j); window.__grCur = j.id;
        let t = '';
        try { t = await ask(j.prompt); } catch (e) { log(j.id + ' err ' + e); }
        j.tries = (j.tries || 0) + 1;
        if (okJson(t)) { j.status = 'done'; j.res = t; log(j.id + ' ok ' + t.length); }
        else { j.status = j.tries >= 3 ? 'fail' : 'retry'; j.res = t; log(j.id + ' bad ' + (t || '').length); }
        await put(j);
        await S(1500);
      }
    } finally { window.__grRunning = false; window.__grCur = null; }
    return 'stopped';
  };
  // Nút xuất: bấm thật (computer click) để có user gesture, chép kết quả đã xong ra clipboard
  window.__grExportBtn = () => {
    let b = document.getElementById('__grx'); if (b) return 'exists';
    b = document.createElement('button'); b.id = '__grx'; b.textContent = 'GR EXPORT';
    b.style.cssText = 'position:fixed;top:6px;left:45%;z-index:99999;padding:6px 14px;background:#c00;color:#fff;font-weight:bold;border-radius:6px';
    b.onclick = async () => { const a = (await all()).filter(j => j.status === 'done' && (!window.__grPrefix || j.id.startsWith(window.__grPrefix))); const o = {}; a.forEach(j => o[j.id] = j.res); await navigator.clipboard.writeText(JSON.stringify(o)); b.textContent = 'GR EXPORT (' + a.length + ' copied)'; };
    document.body.appendChild(b); return 'ok';
  };
  window.__grLoadBtn = () => {
    let i = document.getElementById('__grl'); if (i) return 'exists';
    i = document.createElement('input'); i.type = 'file'; i.id = '__grl'; i.setAttribute('aria-label', 'GR bundle loader');
    i.style.cssText = 'position:fixed;top:40px;left:45%;z-index:99999';
    i.onchange = async () => { const t = await i.files[0].text(); const b = JSON.parse(t); window.__grLoaded = await window.__grAdd(b.jobs, b.reset); i.value = ''; };
    document.body.appendChild(i); return 'ok';
  };
  window.__grClear = () => tx('readwrite', s => s.clear());
  return 'gr ready';
})();
