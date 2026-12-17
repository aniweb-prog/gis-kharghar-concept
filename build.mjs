import fs from 'fs';import {build} from 'esbuild';
fs.mkdirSync('out',{recursive:true});
const b=await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',write:false,loader:{'.png':'dataurl'}});
const f=p=>fs.readFileSync('node_modules/'+p).toString('base64');
let fonts=`@font-face{font-family:'Baloo 2 Variable';font-weight:400 800;font-display:swap;src:url(data:font/woff2;base64,${f('@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2')}) format('woff2')}`;
for(const w of[400,600,700])fonts+=`@font-face{font-family:Mukta;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${f(`@fontsource/mukta/files/mukta-latin-${w}-normal.woff2`)}) format('woff2')}`;
fs.writeFileSync('out/index.html',fs.readFileSync('src/page.html','utf8').replace('/*FONTS*/',()=>fonts).replace('/*JS*/',()=>b.outputFiles[0].text.replace(/<\/script/g,'<\\/script')));
console.log(fs.statSync('out/index.html').size);
