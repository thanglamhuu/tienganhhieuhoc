// In ra danh sách (ref ô file, đường dẫn) để upload theo đúng thứ tự manifest.
const fs=require('fs'),path=require('path');
const dir=path.resolve(process.argv[2]); const tab=+process.argv[3]; const off=+(process.argv[4]||0);
const man=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8'));
const REF={imported:51,inline_choice:59,rewrite_correction:67,verb_form_gap_fill:75,word_bank_gap_fill:83,word_bank_paragraph:91,sentence_matching:99,extra_word_find:107,one_word_gap_fill:115,key_word_transformation:123,word_formation_capitals:131,grammar_tense_choice:139,phrasal_verb_transformation:145};
const acts=[];
for(const ex of man.exercises){
  let card=ex.card;
  if(card==='word_bank_gap_fill'){const o=JSON.parse(fs.readFileSync(path.join(dir,ex.file),'utf8')); if(o.isParagraphMode) card='word_bank_paragraph';}
  acts.push({name:'file_upload',input:{ref:'ref_'+(REF[card]+off),tabId:tab,paths:[path.join(dir,ex.file).replace(/\//g,'\\')]}});
  acts.push({name:'computer',input:{action:'wait',duration:3,tabId:tab}});
}
console.log(JSON.stringify(acts));
