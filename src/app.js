// shared by every page
export const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
export const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
export const U='https://gisedu.in/wp-content/uploads/';
export const ph=n=>/^\d{4}$/.test(n)?{s:`${U}IMG_${n}-1024x683.jpg`,l:`${U}IMG_${n}-1536x1024.jpg`}:{s:`${U}IMG-20210527-${n}.jpg`,l:`${U}IMG-20210527-${n}.jpg`};
const nb=$('#menu');nb.onclick=()=>{const o=nb.getAttribute('aria-expanded')!=='true';nb.setAttribute('aria-expanded',o);$('#nav').classList.toggle('open',o);};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nb.setAttribute('aria-expanded',false);$('#nav').classList.remove('open');}));
addEventListener('click',e=>{try{sessionStorage.vt=e.clientX+','+e.clientY;}catch{}},true);
export const seen=(el,fn,o={threshold:.25})=>el&&new IntersectionObserver((e,ob)=>{if(e[0].isIntersecting){fn();ob.disconnect();}},o).observe(el);
// one scroll loop for everything tied to the page position
const subs=[];let queued=false;const run=()=>{queued=false;subs.forEach(f=>f());};
const ask=()=>{if(!queued){queued=true;requestAnimationFrame(run);}};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);
export const onScroll=f=>{subs.push(f);ask();};
export const prog=el=>{const b=el.getBoundingClientRect();return Math.min(1,Math.max(0,-b.top/(b.height-innerHeight)));};
export const img=src=>{const i=new Image();i.src=src;return i.decode().then(()=>i);};
export function fit(c,px){const s=Math.min(px,Math.round((c.clientWidth||300)*Math.min(devicePixelRatio,2)));if(c.width!==s){c.width=c.height=s;}return s;}
// objects that spin: idle turn, drag to spin with inertia, scroll adds a push
$$('canvas.turn').forEach(async c=>{const N=36,s=await img(`img/s/${c.dataset.s}.webp`),x=c.getContext('2d');let a=still?34:-74,v=0,t=0,drag=null,vis=true,last=-1,sy=scrollY;
  const draw=()=>{const i=((Math.round(a)%N)+N)%N,w=fit(c,400);if(i===last&&c._w===w)return;last=i;c._w=w;x.clearRect(0,0,w,w);x.drawImage(s,i%6*400,(i/6|0)*400,400,400,0,0,w,w);};
  c.onpointerdown=e=>{drag=e.clientX;c.setPointerCapture(e.pointerId);};c.onpointermove=e=>{if(drag!==null){const d=(e.clientX-drag)/11;a+=d;v=d;drag=e.clientX;}};c.onpointerup=c.onpointercancel=()=>{drag=null;};
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(c);
  (function loop(){requestAnimationFrame(loop);if(!vis)return;const d=scrollY-sy;sy=scrollY;if(drag===null){const home=Math.round(a/N)*N+(still?-2:Math.sin(t+=.013)*5.5);v+=d*.0022;v=v*.93+(home-a)*.0022;a+=v;}draw();})();});
// photo viewer, with the thumbnail growing into place
export function viewer(get){const dlg=$('#light');let at=0,from=null;const set=i=>{const p=get();at=(i+p.length)%p.length;const im=$('img',dlg);im.src=ph(p[at][0]).l;im.alt=p[at][1];$('p',dlg).textContent=p[at][1];};
  const morph=(a,b,f)=>{if(still||!document.startViewTransition||!a){f();return;}a.style.viewTransitionName='photo';const t=document.startViewTransition(()=>{a.style.viewTransitionName='';f();if(b)b.style.viewTransitionName='photo';});t.finished.finally(()=>{if(b)b.style.viewTransitionName='';});};
  const close=()=>{const i=$('img',dlg);morph(i,from&&from.isConnected?from:null,()=>dlg.close());};
  $('.prev',dlg).onclick=()=>set(at-1);$('.next',dlg).onclick=()=>set(at+1);$('.x',dlg).onclick=close;dlg.oncancel=e=>{e.preventDefault();close();};
  dlg.onclick=e=>{if(e.target===dlg)close();};dlg.onkeydown=e=>{if(e.key==='ArrowRight')set(at+1);if(e.key==='ArrowLeft')set(at-1);};
  return(i,el)=>{from=el&&$('img',el);morph(from,$('img',dlg),()=>{set(i);dlg.showModal();});};}
export function tabs(pick){const all=$$('#tabs button');all.forEach((b,i)=>{b.onclick=()=>pick(b.dataset.k);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=all[(i+d+all.length)%all.length];n.focus();pick(n.dataset.k);}};});return k=>all.forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});}
export function thumbs(box,list,open,cls){box.classList.remove('go-in');box.replaceChildren(...list.map(([n,a],i)=>{const b=document.createElement('button');b.className='ph '+(cls?cls+i:'');b.style.setProperty('--i',Math.min(i,14));b.setAttribute('aria-label','Open photo: '+a);const im=new Image();im.loading='lazy';im.alt=a;if(!cls){im.style.setProperty('--ar',/^\d{4}$/.test(n)?'3/2':'4/3');im.onload=()=>im.style.setProperty('--ar',im.naturalWidth+'/'+im.naturalHeight);}im.onerror=()=>b.classList.add('miss');im.src=ph(n).s;b.append(im);b.onclick=()=>open(i,b);return b;}));void box.offsetWidth;box.classList.add('go-in');}
// lanes: chalk draws, then the balls race to their places
const tr=$('#track');seen(tr,()=>{tr.classList.add('drawn');if(still)return;$$('.ball',tr).forEach((b,i)=>{const w=tr.clientWidth-b.offsetWidth;b.animate([{transform:`translateX(${-w}px) rotate(${-w/.48}deg)`},{transform:'translateX(8px) rotate(14deg)',offset:.86},{transform:$('#track').children[i].open?'rotate(45deg)':'none'}],{duration:[1900,2350,1650,2600,2100][i],delay:250,easing:'cubic-bezier(.35,.05,.3,1)',fill:'backwards'});});},{threshold:.15});
const ask1=$('#ask');if(ask1)ask1.onsubmit=e=>{e.preventDefault();const f=new FormData(ask1);$('#msg').textContent=`Hello, I am ${f.get('name').trim()}. I would like to know about admission to ${f.get('class')}. Please call me on ${f.get('phone').trim()}.`;$('#preview').hidden=false;$('#preview').focus();};
$$('.portrait').forEach(p=>p.onclick=()=>{p.classList.remove('wob');void p.offsetWidth;p.classList.add('wob');});
// gallery page
const mas=$('.masonry');if(mas){const wa=s=>s.split(' ').map(x=>'WA'+x),im=s=>s.split(' ');
 const A={annual:['Annual Day 2023-24',im('1979 2078 1922 2010 1930 2104 1892 1944 1987 2038 2128 1960 2134 2155 1838 1826 2131 2452 2389 1816 1801 1777 1860 1861 1859 1853 2338 2333')],
 sports:['Sports activity',wa('0010 0180 0172 0021 0092 0161 0094 0028 0093 0025 0023 0051 0017 0014 0024 0030 0018 0019 0020 0022 0026 0027 0011 0029 0016 0012 0013 0015 0167 0157 0098 0162 0099 0096 0163 0160 0168 0129 0102')],
 food:['Health and nutrition',wa('0170 0158 0089 0187 0176 0179 0174 0185 0175 0173 0181 0197 0184 0191')],
 yoga:['Yoga and fitness',wa('0134 0138 0144 0142 0143 0149 0147 0140 0135 0133 0131 0130')]};
 let cur;const list=()=>A[cur][1].map((n,i)=>[n,`${A[cur][0]}, photo ${i+1} of ${A[cur][1].length}`]);const open=viewer(list);const mark=tabs(k=>go(k,true));
 const go=(k,push)=>{cur=A[k]?k:'annual';mark(cur);$('.count').textContent=A[cur][1].length+' photos. Select one to see it larger.';thumbs(mas,list(),open);if(push)history.replaceState(null,'','#'+cur);};go(location.hash.slice(1));onhashchange=()=>go(location.hash.slice(1));}
// admission steps
const adm=$('#adm');if(adm){const fs=$$('fieldset',adm);let n=0;const show=()=>{fs.forEach((f,i)=>f.classList.toggle('cur-step',i===n));$('.path',adm).style.setProperty('--q',n/(fs.length-1));$('#stepNo').textContent=`Step ${n+1} of ${fs.length}`;$('#back').style.visibility=n?'visible':'hidden';$('#fwd').textContent=n===fs.length-2?'Check details':n===fs.length-1?'Start again':'Next';
  if(n===fs.length-1){const f=new FormData(adm);$('#sum').textContent=`${f.get('child')} would like to join ${f.get('class')}. The office can call ${f.get('father')} on ${f.get('fphone')}.`;}};
 adm.onsubmit=e=>{e.preventDefault();if(n===fs.length-1){adm.reset();n=0;show();return;}const bad=$$('input,select,textarea',fs[n]).find(i=>!i.checkValidity());if(bad){bad.reportValidity();return;}n++;show();$('input,textarea',fs[n])?.focus({preventScroll:true});};$('#back').onclick=()=>{n--;show();};show();}
