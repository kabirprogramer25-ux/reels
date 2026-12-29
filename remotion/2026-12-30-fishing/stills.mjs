import {bundle} from '@remotion/bundler';import {selectComposition,renderStill} from '@remotion/renderer';
const s=await bundle({entryPoint:'./src/index.jsx',publicDir:'./public'});const b='/usr/bin/google-chrome';const c=await selectComposition({serveUrl:s,id:'Fishing',browserExecutable:b});
for(const t of process.argv.slice(2))await renderStill({composition:c,serveUrl:s,frame:Math.round(t*30),output:`st/s_${Number(t).toFixed(2).padStart(5,'0')}.jpeg`,imageFormat:'jpeg',browserExecutable:b,scale:.45});
