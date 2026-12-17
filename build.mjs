import fs from 'fs';import {build} from 'esbuild';import pages from './src/pages.js';
const rd=p=>fs.readFileSync(p,'utf8');fs.mkdirSync('out/assets/fonts',{recursive:true});
for(const f of fs.readdirSync('out/assets'))if(/\.js$/.test(f))fs.unlinkSync('out/assets/'+f);
await build({entryPoints:['src/app.js','src/home.js'],bundle:true,splitting:true,minify:true,format:'esm',outdir:'out/assets',chunkNames:'[name]',loader:{'.png':'dataurl'}});
let css='';const font=(n,w,src,out)=>{fs.copyFileSync('node_modules/'+src,'out/assets/fonts/'+out);css+=`@font-face{font-family:${n};font-weight:${w};font-display:swap;src:url(fonts/${out}) format('woff2')}`;};
font("'Baloo 2 Variable'",'400 800','@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2','baloo2.woff2');
for(const w of[400,600,700])font('Mukta',w,`@fontsource/mukta/files/mukta-latin-${w}-normal.woff2`,`mukta-${w}.woff2`);
fs.writeFileSync('out/assets/style.css',css+rd('src/style.css'));
const home=rd('src/home.html'),svg=rd('src/filters.svg'),cut=(a,b)=>{const i=home.indexOf(a);return home.slice(i,home.indexOf(b,i)+b.length);};
const track=cut('<section id="classes">','</section>').replace('<canvas class="kick" aria-hidden="true"></canvas>',''),visit=cut('<section id="visit">','</section>');
const links=(cur)=>pages.map(p=>`<a href="${p.f}.html"${p.f==='admission'?' class="adm"':''}${p.f===cur?' aria-current="page"':''}>${p.n}</a>`).join('');
const shell=(f,t,b,js)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>${t} (design concept)</title><meta name="description" content="Website design concept for Global International School and Junior College, Kharghar. Not the official website.">
<link rel="icon" href="https://gisedu.in/wp-content/uploads/Global-Logo_1280-300x300.png"><link rel="preload" href="assets/fonts/baloo2.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="assets/style.css">
<script>document.documentElement.classList.toggle('js',!matchMedia('(prefers-reduced-motion: reduce)').matches||${f==='admission'});addEventListener('pagereveal',()=>{try{const[x,y]=(sessionStorage.vt||'').split(',');if(y){const s=document.documentElement.style;s.setProperty('--vx',x+'px');s.setProperty('--vy',y+'px');}}catch(e){}});</script>
<script type="module" src="assets/${js}.js"></script></head><body>
${svg}<p class="note">Design concept. This is not the school's official website, which is <a href="https://gisedu.in/">gisedu.in</a>.</p>
<header><div class="wrap"><div class="bar clay"><a href="index.html"><img src="https://gisedu.in/wp-content/uploads/Global-Logo_1280-300x300.png" alt="" width="48" height="48"><span>Global International<br>School, Kharghar</span></a><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${links(f)}</nav></div></div></header>
<main>${b}</main>
<dialog id="light" aria-label="Photo"><img alt=""><div class="lb"><p></p><button class="prev">Previous</button><button class="next">Next</button><button class="x">Close</button></div></dialog>
<footer class="end"><div class="wrap"><nav aria-label="Footer"><a href="index.html">Home</a>${links('')}</nav><p>Design concept for Global International School and Junior College, Kharghar. Logo, photos and text belong to the school, and photos load from gisedu.in.</p><p><a href="https://www.facebook.com/globalinternationalschoolkharghar">Facebook</a>&ensp;<a href="https://www.instagram.com/global_international_school1/">Instagram</a></p></div></footer></body></html>`;
fs.writeFileSync('out/index.html',shell('index','Global International School, Kharghar',home,'home'));
for(const p of pages)fs.writeFileSync(`out/${p.f}.html`,shell(p.f,p.t+', Global International School',p.b.replace('<!--TRACK-->',track).replace('<!--VISIT-->',visit),'app'));
