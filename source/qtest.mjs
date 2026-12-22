import fs from 'fs';
const s=fs.readFileSync('src/quizbank.js','utf8')+fs.readFileSync('src/quizmore.js','utf8');
const {QUIZ,PLACEQ,MOONQ,PLANETQ,LESSONQ}=new Function(s+';return {QUIZ,PLACEQ,MOONQ,PLANETQ,LESSONQ}')();
const all=[...QUIZ,...Object.values(MOONQ).flat(),...Object.values(PLANETQ).flat(),...Object.values(LESSONQ).flat()];
const c={};QUIZ.forEach(q=>c[q.s]=(c[q.s]||0)+1);console.log(QUIZ.length,c,'all',new Set(all).size);
all.forEach(q=>{if(q.a.length!==4||new Set(q.a).size!==4||!q.why||!q.s||!q.t)console.log('BAD',q)});
const seen={};all.forEach(q=>{if(seen[q.q]&&seen[q.q]!==q)console.log('dup',q.q);seen[q.q]=q});
console.log('maxA',Math.max(...all.flatMap(q=>q.a.map(a=>a.length))),'maxQ',Math.max(...all.map(q=>q.q.length)));
