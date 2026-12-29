const fs=require('fs');
const P='tudiendich-db1fb', C='KH261229191515', L='BH261229191557';
const url=`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents/courses/${C}/lessons/${L}/quizSections?pageSize=100`;
const val=v=>v==null?null:('stringValue' in v)?v.stringValue:('integerValue' in v)?+v.integerValue:('booleanValue' in v)?v.booleanValue:('arrayValue' in v)?(v.arrayValue.values||[]).map(val):('mapValue' in v)?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,val(x)])):null;
function csv(t){const rows=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'){r.push(f);rows.push(r);r=[];f=''}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
(async()=>{
 const j=await (await fetch(url)).json(); const docs=(j.documents||[]).map(d=>Object.fromEntries(Object.entries(d.fields).map(([k,v])=>[k,val(v)])));
 const man=JSON.parse(fs.readFileSync('manifest.json','utf8'));
 const lesson=await (await fetch(`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents/courses/${C}/lessons/${L}`)).json();
 console.log('lesson', val(lesson.fields.title), 'access', val(lesson.fields.accessType), 'theory len', (val(lesson.fields.readingContent)||'').length);
 let err=0;
 for(const ex of man.exercises){
  const key=ex.file.slice(0,2); const d=docs.find(x=>x.title.includes(ex.title.split('.')[0]+'.') && x.title.includes(ex.title.slice(3,22)));
  const rows=csv(fs.readFileSync(ex.file,'utf8')).slice(1);
  if(!d){console.log(key,'MISSING');err++;continue}
  let bad=0;
  d.questions.forEach((q,i)=>{const r=rows[i]; const opts=r.slice(2,6); if(JSON.stringify(q.options)!==JSON.stringify(opts)||q.options[q.correctAnswerIndex]!==r[1]||!q.hint||!q.translation)bad++;});
  console.log(key, d.type, d.questions.length+'/'+rows.length, 'bad', bad, '|', d.title.slice(0,40));
  err+=bad+(d.questions.length!==rows.length);
 }
 console.log('quiz docs', docs.length, 'errors', err);
})();
