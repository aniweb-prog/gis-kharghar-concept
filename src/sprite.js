// Same globe without a GPU: 72 pre-rendered frames, 5 degrees apart.
import D from './frames.json';
const N=72,src=i=>`img/globe/${String(i).padStart(2,'0')}.webp`;
export async function sprite(canvas,onPick,still){
  const x=canvas.getContext('2d'),im=Array(N),load=i=>new Promise(r=>{if(im[i])return r();const m=new Image();m.onload=()=>{im[i]=m;r();};m.onerror=()=>r();m.src=src(i);});
  let pos=D.start,to=pos,drag=null,moved=0,vis=true,last=-1,dirty=true;const t0=performance.now();
  await load(Math.round(pos)%N);
  (async()=>{const o=[...Array(N).keys()].sort((a,b)=>{const d=i=>Math.min((i-D.start+N)%N,(D.start-i+N)%N);return d(a)-d(b);});for(let i=0;i<N;i+=6)await Promise.all(o.slice(i,i+6).map(load));})();
  let W=1,H=1,S=1;const size=()=>{const b=canvas.getBoundingClientRect(),r=Math.min(devicePixelRatio,2);W=b.width;H=b.height;S=Math.min(W,H);canvas.width=W*r;canvas.height=H*r;x.setTransform(r,0,0,r,0,0);dirty=true;};new ResizeObserver(size).observe(canvas);size();
  const idx=()=>((Math.round(pos)%N)+N)%N;
  const hit=e=>{const b=canvas.getBoundingClientRect(),px=(e.clientX-b.left-(W-S)/2)/S,py=(e.clientY-b.top-(H-S)/2)/S;let best=null,bd=.085;for(const[id,u,v]of D.hits[idx()]){const d=Math.hypot(u-px,v-py);if(d<bd){bd=d;best=id;}}return best;};
  canvas.onpointerdown=e=>{drag=e.clientX;moved=0;canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(drag!==null){const d=e.clientX-drag;moved+=Math.abs(d);to+=d*.0075/(Math.PI*2)*N;drag=e.clientX;}else if(e.pointerType==='mouse')canvas.style.cursor=hit(e)?'pointer':'grab';};
  canvas.onpointerup=e=>{if(drag!==null&&moved<9){const h=hit(e);if(h)onPick(h);}drag=null;};canvas.onpointercancel=()=>{drag=null;};
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(canvas);
  const draw=()=>{const i=idx();if((i!==last||dirty)&&im[i]){x.clearRect(0,0,W,H);x.drawImage(im[i],(W-S)/2,(H-S)/2,S,S);last=i;dirty=false;}};
  const loop=n=>{requestAnimationFrame(loop);if(!vis)return;const sway=still||drag!==null?0:Math.sin((n-t0)/3400)*2.4;pos+=(to+sway-pos)*.12;draw();};requestAnimationFrame(loop);draw();
  return{goto(id){const t=D.face[id];if(t===undefined)return;let d=((t-to)%N+N)%N;if(d>N/2)d-=N;to+=d;}};
}
