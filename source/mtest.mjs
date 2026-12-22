import fs from 'fs';
const src=fs.readFileSync('src/mathgen.js','utf8');
const M=new Function(src+';return {MATHS,genMath}')();
let nul=0,bad=0;const seen=new Set();
M.MATHS.forEach((b,lv)=>b&&b.forEach((f,i)=>{let n=0,shown=0;for(let k=0;k<3000;k++){const q=f();if(!q){n++;continue}
 if(q.a.length!==4||new Set(q.a).size!==4||q.a.some(x=>/NaN|undefined|-\d|\.\d{3}/.test(x))||/NaN|undefined/.test(q.q+q.why)){bad++;if(!seen.has(lv+'_'+i)){seen.add(lv+'_'+i);console.log('BAD',lv,i,JSON.stringify(q))}}
 else if(!shown++){console.log(`L${lv}.${i} [${q.t}] ${q.q}\n   ✔${q.a[0]} | ${q.a.slice(1).join(' / ')}\n   ${q.why}`)}}
 if(n>1500)console.log('many null',lv,i,n)}));
console.log('bad',bad);
