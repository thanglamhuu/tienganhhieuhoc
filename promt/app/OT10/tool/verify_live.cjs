// node tool/verify_live.cjs CD02 BH... : so sánh quizSections trên Firestore với file đã build
const fs=require('fs');const [cd,L,C0]=process.argv.slice(2);
const P='tudiendich-db1fb',C=C0||'KH261229191515',B=`https://firestore.googleapis.com/v1/projects/${P}/databases/(default)/documents/courses/${C}/lessons/${L}`;
const val=v=>v==null?null:('stringValue' in v)?v.stringValue:('integerValue' in v)?+v.integerValue:('doubleValue' in v)?v.doubleValue:('booleanValue' in v)?v.booleanValue:('arrayValue' in v)?(v.arrayValue.values||[]).map(val):('mapValue' in v)?Object.fromEntries(Object.entries(v.mapValue.fields||{}).map(([k,x])=>[k,val(x)])):('nullValue' in v)?null:null;
(async()=>{const les=await (await fetch(B)).json();const lf=Object.fromEntries(Object.entries(les.fields).map(([k,v])=>[k,val(v)]));
const j=await (await fetch(B+'/quizSections?pageSize=100')).json();const docs=(j.documents||[]).map(d=>Object.fromEntries(Object.entries(d.fields).map(([k,v])=>[k,val(v)])));
const man=JSON.parse(fs.readFileSync(cd+'/manifest.json','utf8'));let err=[];
console.log(cd,lf.title,'| theory',(lf.readingContent||'').length,'| sections',docs.length,'/',man.exercises.length);
for(const ex of man.exercises){const d=docs.find(x=>(x.title||'')===ex.title);if(!d){err.push('missing '+ex.title);continue}
 const qs=d.questions||[];let n;
 if(ex.type==='csv'){{const t=fs.readFileSync(cd+'/'+ex.file,'utf8');let q=false,c=0;for(const ch of t){if(ch=='"')q=!q;else if(ch=='\n'&&!q)c++;}n=c-(t.endsWith('\n')?1:0)}}else n=JSON.parse(fs.readFileSync(cd+'/'+ex.file,'utf8')).questions.length;
 const nh=qs.filter(q=>q.hint).length,nt=qs.filter(q=>q.translation).length;
 console.log(' ',ex.title.slice(0,45),'| q',qs.length,'/',n,'| hint',nh,'| dịch',nt);
 if(qs.length!==n||nh!==qs.length||nt!==qs.length)err.push(ex.title)}
console.log(' errors',err)})();
