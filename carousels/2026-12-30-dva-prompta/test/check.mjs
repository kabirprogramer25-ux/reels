// Тесты написаны до запуска. node check.mjs
import fs from 'node:fs';
export const T=[['1299',1299],['1 299,90 сом.',1299.9],['1,299.90',1299.9],['1.299,90',1299.9],['12.500',12500],['1\u00a0299,90',1299.9],['Цена: 85,50 сом.',85.5],['0',0],['',null],['по запросу',null]];
for(const f of fs.readdirSync('answers').sort()){
 const s=fs.readFileSync('answers/'+f,'utf8'),m=s.match(/```(?:js|javascript)?\n([\s\S]*?)```/);
 const code=(m?m[1]:s).replace(/^export (default )?/gm,'');let fn;
 try{fn=new Function('console','module','exports',code+'\nreturn parsePrice')({log(){},assert(){},table(){},error(){},warn(){}},{},{})}catch(e){console.log(f,'НЕ ЗАПУСТИЛСЯ',e.message);continue}
 let ok=0;const L=T.map(([i,w])=>{let g;try{g=fn(i)}catch(e){g='throw '+e.message}const y=Object.is(g,w);ok+=y;return `${y?'+':'-'} ${JSON.stringify(i)} -> ${typeof g==='object'?JSON.stringify(g):String(g)}`+(y?'':` (надо ${w})`)});
 console.log(`\n${f}: ${ok}/${T.length}\n`+L.join('\n'))}
