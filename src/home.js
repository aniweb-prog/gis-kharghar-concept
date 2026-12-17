import {$,$$,still,ph,seen,onScroll,prog,img,fit,viewer,tabs,thumbs} from './app.js';
import {sprite} from './sprite.js';
import {places} from './places.js';
const sets={
 annual:{t:'Annual Day 2023-24',d:'The whole school takes the stage. The theme was Incredible India.',p:[['1979','Children in gold costumes dancing in a ring'],['1922','A devotional dance under a painted arch'],['2078','Seniors in red saris and white mundus'],['1892','Dancers in green, orange and gold'],['1930','Folk dancers in white and red'],['2104','A class in pink, purple and yellow'],['2010','The youngest classes in red']]},
 grad:{t:'Graduation and guests',d:'Caps, gowns, the lamp and the people who came to clap.',p:[['2134','The graduating group seated on stage'],['1838','Lighting the lamp'],['2155','Receiving certificates in gown and cap'],['2131','An address from the podium'],['2128','A class lined up on stage'],['2389','Performers and staff on stage'],['2452','The full staff on stage']]},
 sports:{t:'Sports day',d:'Chalk lanes on red earth, races, balances and a lot of shouting.',p:[['WA0010','Children lined up behind chalk numbers'],['WA0094','Waiting for a turn'],['WA0180','Chalk lanes ready for the race'],['WA0092','A balancing race'],['WA0172','Arms up at the start line'],['WA0161','Running between the cones'],['WA0028','Three lanes, one finish']]},
 yoga:{t:'Yoga and fitness',d:'Mats down, shoes off, eyes closed (mostly).',p:[['WA0134','Children sitting in meditation on yoga mats'],['WA0142','Looking up, hands on hips'],['WA0138','Pre-schoolers on pink and green mats'],['WA0144','A full class seated on the floor'],['WA0143','Stretching together'],['WA0149','Sitting cross-legged'],['WA0147','Trying a new pose']]},
 food:{t:'Health and nutrition',d:'Fruit to name, sort, arrange and then eat.',p:[['WA0170','Bowls of grapes, banana, pomegranate and apple'],['WA0158','A tree made from fruit slices'],['WA0089','A tray of whole fruit'],['WA0176','Fruit with name cards'],['WA0187','A butterfly made of fruit'],['WA0179','Biscuits topped with fruit'],['WA0174','Eating together at the yellow table']]}
};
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
if(gl){gl.getExtension('WEBGL_lose_context')?.loseContext();import('./scene.js').then(m=>m.globe(cv,places,id=>show(id),still)).then(ready).catch(e=>{console.warn(e);flat();});}else flat();
// gallery
const grid=$('#grid');let cur='annual';const open=viewer(()=>sets[cur].p),mark=tabs(k=>setTab(k));
function setTab(k){cur=k;mark(k);$('#lifeText').textContent=sets[k].d;thumbs(grid,sets[k].p,open,'p');}
setTab('annual');grid.classList.remove('go-in');seen(grid,()=>grid.classList.add('go-in'),{threshold:.1});
// statement: each word is pressed up as you scroll
const say=$('.say');if(!still){const words=[];$$('p',say).forEach(p=>{const t=p.textContent;p.setAttribute('aria-label',t);p.replaceChildren(...t.split(' ').flatMap(w=>{const i=document.createElement('i');i.textContent=w;i.ariaHidden='true';words.push(i);return[i,' '];}));});
 onScroll(()=>{const b=say.getBoundingClientRect(),q=(innerHeight*.86-b.top)/(innerHeight*.28+b.height*.75);words.forEach((w,i)=>w.classList.toggle('on',q>i/words.length));});}
// football rolls along the top of the sports ground
const kick=$('.kick'),kx=kick.getContext('2d');if(!still)img('img/s/roll.webp').then(s=>onScroll(()=>{const r=kick.parentNode.getBoundingClientRect();if(r.top>innerHeight*1.2||r.top<-200)return;const q=1-r.top/innerHeight,z=fit(kick,240),d=kick.clientWidth,x=-d+(innerWidth+d)*q*1.08,i=((Math.round(x/(Math.PI*d*.83)*24)%24)+24)%24;kx.clearRect(0,0,z,z);kx.drawImage(s,i%6*240,(i/6|0)*240,240,240,0,0,z,z);kick.style.transform=`translateX(${Math.min(x,innerWidth-d)}px)`;kick.style.opacity=x>innerWidth-d?0:1;}));
// clouds
if(!still)onScroll(()=>{if(scrollY<innerHeight*1.2)$('.clouds').style.setProperty('--s',scrollY);});
// curtain
const cu=$('#curtain');if(!still){const L=$('.l',cu),R=$('.r',cu),h=$('h2',cu),c=$('.cap',cu);onScroll(()=>{const p=prog(cu),e=Math.min(1,Math.max(0,(p-.08)/.72)),k=e*e*(3-2*e);$('.back',cu).style.setProperty('--p',k);L.style.transform=`scaleX(${1-.86*k}) skewX(${Math.sin(k*3.14)*5}deg)`;R.style.transform=`scaleX(${1-.86*k}) skewX(${-Math.sin(k*3.14)*5}deg)`;h.style.opacity=1-Math.min(1,k*2.6);h.style.transform=`scale(${1+k*.5})`;c.style.opacity=Math.max(0,(k-.7)/.3);});}
// shelves
$$('.shelf').forEach(s=>{$$('li',s).forEach((l,i)=>{l.style.setProperty('--i',i);const im=$('img',l);$('button',l).onclick=()=>{im.classList.remove('hop');void im.offsetWidth;im.classList.add('hop');};im.addEventListener('animationend',e=>{if(e.animationName==='hop'){im.classList.remove('hop');im.style.animation='none';im.style.opacity=1;}});});seen(s,()=>s.classList.add('go'),{threshold:.3});});
// banyan grows with the scroll
const tw=$('#tree'),tc=$('canvas',tw),tx=tc.getContext('2d'),li=$$('li',tw),sh=[];let lastF=-1;
const tree=()=>{const p=still?1:prog(tw),f=Math.round(Math.min(1,p/.9)*47),s=sh[f/12|0],z=fit(tc,1100);if(s&&(f!==lastF||tc._z!==z)){lastF=f;tc._z=z;const k=f%12;tx.clearRect(0,0,z,z);tx.drawImage(s,k%4*640,(k/4|0)*640,640,640,0,0,z,z);}const a=p<.2?0:p<.44?1:p<.74?2:3;li.forEach((l,i)=>l.classList.toggle('on',i===a));};
seen(tw,()=>[0,1,2,3].forEach(n=>img(`img/s/grow${n}.webp`).then(i=>{sh[n]=i;lastF=-1;tree();})),{rootMargin:'1500px'});onScroll(tree);
