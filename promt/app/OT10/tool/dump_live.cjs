// node dump_live.cjs <courseId> <lessonId> : in ra bài học + quizSections dạng JSON thường
const [C,L]=process.argv.slice(2);const P='tudiendich-db1fb';
const B=`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents/courses/${C}/lessons/${L}`;
const val=v=>v==null?null:('stringValue' in v)?v.stringValue:('integerValue' in v)?+v.integerValue:('doubleValue' in v)?v.doubleValue:('booleanValue' in v)?v.booleanValue:('arrayValue' in v)?(v.arrayValue.values||[]).map(val):('mapValue' in v)?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,val(x)])):('nullValue' in v)?null:('timestampValue' in v)?v.timestampValue:null;
const obj=d=>Object.fromEntries(Object.entries(d.fields||{}).map(([k,v])=>[k,val(v)]));
(async()=>{const les=obj(await (await fetch(B)).json());const j=await (await fetch(B+'/quizSections?pageSize=100')).json();
console.log(JSON.stringify({lesson:les,quizSections:(j.documents||[]).map(d=>({id:d.name.split('/').pop(),...obj(d)}))},null,1))})();
