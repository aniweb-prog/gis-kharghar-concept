import {globe} from './scene.js';
import {sprite} from './sprite.js';
import {places} from './places.js';
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)];
const U='https://gisedu.in/wp-content/uploads/',still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ph=n=>/^\d{4}$/.test(n)?{s:`${U}IMG_${n}-1024x683.jpg`,l:`${U}IMG_${n}-1536x1024.jpg`}:{s:`${U}IMG-20210527-${n}.jpg`,l:`${U}IMG-20210527-${n}.jpg`};
const sets={
 annual:{t:'Annual Day 2023-24',d:'The whole school takes the stage. The theme was Incredible India.',p:[['1979','Children in gold costumes dancing in a ring'],['1922','A devotional dance under a painted arch'],['2078','Seniors in red saris and white mundus'],['1892','Dancers in green, orange and gold'],['1930','Folk dancers in white and red'],['2104','A class in pink, purple and yellow'],['2010','The youngest classes in red']]},
 grad:{t:'Graduation and guests',d:'Caps, gowns, the lamp and the people who came to clap.',p:[['2134','The graduating group seated on stage'],['1838','Lighting the lamp'],['2155','Receiving certificates in gown and cap'],['2131','An address from the podium'],['2128','A class lined up on stage'],['2389','Performers and staff on stage'],['2452','The full staff on stage']]},
 sports:{t:'Sports day',d:'Chalk lanes on red earth, races, balances and a lot of shouting.',p:[['WA0010','Children lined up behind chalk numbers'],['WA0094','Waiting for a turn'],['WA0180','Chalk lanes ready for the race'],['WA0092','A balancing race'],['WA0172','Arms up at the start line'],['WA0161','Running between the cones'],['WA0028','Three lanes, one finish']]},
 yoga:{t:'Yoga and fitness',d:'Mats down, shoes off, eyes closed (mostly).',p:[['WA0134','Children sitting in meditation on yoga mats'],['WA0142','Looking up, hands on hips'],['WA0138','Pre-schoolers on pink and green mats'],['WA0144','A full class seated on the floor'],['WA0143','Stretching together'],['WA0149','Sitting cross-legged'],['WA0147','Trying a new pose']]},
 food:{t:'Health and nutrition',d:'Fruit to name, sort, arrange and then eat.',p:[['WA0170','Bowls of grapes, banana, pomegranate and apple'],['WA0158','A tree made from fruit slices'],['WA0089','A tray of whole fruit'],['WA0176','Fruit with name cards'],['WA0187','A butterfly made of fruit'],['WA0179','Biscuits topped with fruit'],['WA0174','Eating together at the yellow table']]}
};
// globe
let world;const card=$('#card');
function show(id,quiet){const q=places.find(p=>p.id===id);$$('#spots button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id));
 const im=$('img',card);im.src=q.img?ph(q.img).s:`img/${q.ic}.webp`;im.className=q.img?'':'ico';im.alt='';$('h2',card).textContent=q.n;$('p',card).textContent=q.t;const a=$('a',card);a.href=q.go;a.textContent=q.b;a.dataset.set=sets[id]?id:'';
 card.hidden=false;if(!still&&!quiet){card.classList.remove('pop');void card.offsetWidth;card.classList.add('pop');}}
$$('#spots button').forEach(b=>b.onclick=()=>{show(b.dataset.id);world&&world.goto(b.dataset.id);});
$('#card a').onclick=e=>{if(e.target.dataset.set)setTab(e.target.dataset.set);};
$('#card button').onclick=()=>{card.hidden=true;$$('#spots button').forEach(b=>b.setAttribute('aria-pressed',false));};
const cv=$('#globe'),ready=w=>{world=w;window.__world=w;};
const flat=()=>{const c=cv.cloneNode();cv.replaceWith(c);sprite(c,id=>show(id),still).then(ready);};
const gl=document.createElement('canvas').getContext('webgl2',{failIfMajorPerformanceCaveat:!window.__stop});
if(gl){gl.getExtension('WEBGL_lose_context')?.loseContext();globe(cv,places,id=>show(id),still).then(ready).catch(e=>{console.warn(e);flat();});}else flat();
// gallery
const grid=$('#grid');let cur='annual';
function setTab(k){cur=k;const s=sets[k];$$('#tabs button').forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;});
 $('#lifeText').textContent=s.d;grid.replaceChildren(...s.p.map(([n,a],i)=>{const b=document.createElement('button');b.className='ph p'+i;b.setAttribute('aria-label','Open photo: '+a);const im=new Image();im.loading='lazy';im.alt=a;im.src=ph(n).s;im.onerror=()=>b.classList.add('miss');b.append(im);b.onclick=()=>open(i);return b;}));}
$$('#tabs button').forEach((b,i,all)=>{b.onclick=()=>setTab(b.dataset.k);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=all[(i+d+all.length)%all.length];n.focus();setTab(n.dataset.k);}};});
const dlg=$('#light');let at=0;
function open(i){const p=sets[cur].p;at=(i+p.length)%p.length;$('img',dlg).src=ph(p[at][0]).l;$('img',dlg).alt=p[at][1];$('p',dlg).textContent=p[at][1];if(!dlg.open)dlg.showModal();}
$('.prev',dlg).onclick=()=>open(at-1);$('.next',dlg).onclick=()=>open(at+1);$('.x',dlg).onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close();};dlg.onkeydown=e=>{if(e.key==='ArrowRight')open(at+1);if(e.key==='ArrowLeft')open(at-1);};
setTab('annual');
// chalk lanes draw once
const tr=$('#track');new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){tr.classList.add('drawn');o.disconnect();}},{threshold:.15}).observe(tr);
// enquiry preview: nothing leaves the page
$('#ask').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);$('#msg').textContent=`Hello, I am ${f.get('name').trim()}. I would like to know about admission to ${f.get('class')}. Please call me on ${f.get('phone').trim()}.`;$('#preview').hidden=false;$('#preview').focus();};
// mobile nav
const nb=$('#menu');nb.onclick=()=>{const o=nb.getAttribute('aria-expanded')!=='true';nb.setAttribute('aria-expanded',o);$('#nav').classList.toggle('open',o);};$$('#nav a').forEach(a=>a.onclick=()=>{nb.setAttribute('aria-expanded',false);$('#nav').classList.remove('open');});
