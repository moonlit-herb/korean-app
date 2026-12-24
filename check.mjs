// 콘텐츠 점검: node check.mjs
import f from 'fs';
const s=n=>f.readFileSync(new URL(n,import.meta.url),'utf8');
const {CARDS,QUIZ,TALKS,WORDS,LEGACY,AUDIO}=new Function(['data.js','words.js','legacy.js','audio.js'].map(s).join('\n')+';return {CARDS,QUIZ,TALKS,WORDS,LEGACY,AUDIO}')();
const bad=[],seen=new Set();
const look=(name,list,id,text,size,re)=>{const t=new Set();for(const x of list){const i=id(x),k=text(x);
  if(!re.test(i))bad.push(`${name}: 번호 형식 오류 "${i}" (${k})`);if(seen.has(i))bad.push(`${name}: 번호 중복 ${i}`);seen.add(i);
  if(t.has(k))bad.push(`${name}: 내용 중복 ${k}`);t.add(k);if(size&&(x.length!==size||x.some(v=>!v)))bad.push(`${name}: 빈칸이나 칸 수 오류 ${i}`)}
  console.log(`${name} ${list.length}개, 다음 번호는 ${list.map(id).sort().at(-1)} 다음`)};
look('카드',CARDS,x=>x[6],x=>x[0],7,/^c\d{3}$/);
look('퀴즈',QUIZ,x=>x[6],x=>x[0]+x[2]+x[1],7,/^q\d{3}$/);
look('회화',TALKS,x=>x.id,x=>x.t,0,/^t\d{2}$/);
look('단어',WORDS,x=>x[9],x=>x[1],10,/^w\d{3}$/);
const mute=[...CARDS.flatMap(x=>[x[0],x[3]]),...WORDS.flatMap(x=>[x[1],x[5],x[7]])].filter(t=>!AUDIO[t]);
console.log(`음성 파일이 없는 문장 ${mute.length}개`);
if(bad.length){console.error(bad.join('\n'));process.exit(1)}console.log('이상 없음');
