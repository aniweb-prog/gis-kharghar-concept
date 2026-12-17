import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import landURL from './land.png';
const C={navy:'#2b2f66',blue:'#3f78e0',sky:'#9cc3f5',gold:'#e3bf6a',yellow:'#ffc531',pink:'#f2619c',red:'#e0523f',green:'#58ad62',leaf:'#3f9455',brown:'#9a5f3c',white:'#fff8ee',earth:'#b9583a'};
let bump;
function bumpTex(){ // thumb-pressed clay surface
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');
  x.fillStyle='#808080';x.fillRect(0,0,512,512);
  for(let i=0;i<420;i++){const r=10+Math.random()*46,a=Math.random()*512,b=Math.random()*512,v=Math.random()>.5?255:0;
    for(const ox of[-512,0,512])for(const oy of[-512,0,512]){const px=a+ox,py=b+oy;if(px<-r||py<-r||px>512+r||py>512+r)continue;
      const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,`rgba(${v},${v},${v},.13)`);g.addColorStop(1,`rgba(${v},${v},${v},0)`);x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r);}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t;}
const mats={};
const mat=c=>mats[c]||(mats[c]=new T.MeshPhysicalMaterial({color:C[c]||c,roughness:.62,sheen:.5,sheenRoughness:.6,sheenColor:new T.Color('#ffffff').multiplyScalar(.25),bumpMap:bump,bumpScale:1.6}));
const n3=(x,y,z)=>Math.sin(x*5.1+y*3.3)*Math.cos(z*4.7-y*2.9)+.5*Math.sin(z*9.3+x*7.7+y*6.1);
function clay(geo,amp=.012){const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=amp*n3(x*3,y*3,z*3),l=Math.hypot(x,y,z)||1;p.setXYZ(i,x+x/l*k,y+y/l*k,z+z/l*k);}geo.computeVertexNormals();return geo;}
const M=(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.rotation.set(rx,ry,rz);Array.isArray(s)?m.scale.set(...s):m.scale.setScalar(s);m.castShadow=m.receiveShadow=true;return m;};
const box=(w,h,d,r=.05)=>new RoundedBoxGeometry(w,h,d,5,Math.min(r,w/2.01,h/2.01,d/2.01));
const ball=(r,a=.015)=>clay(new T.SphereGeometry(r,40,28),a);
const cyl=(a,b,h,s=32)=>clay(new T.CylinderGeometry(a,b,h,s,6),.006);
const cap=(r,l)=>new T.CapsuleGeometry(r,l,8,18);
const tor=(R,r)=>new T.TorusGeometry(R,r,16,40);
const G=(...k)=>{const g=new T.Group();g.add(...k);return g;};
const make={
 tree(){const g=G(M(cyl(.09,.17,.5),'brown',0,.22,0));
  for(const[a,r]of[[.5,.2],[2.2,.22],[3.9,.2],[5.3,.23]])g.add(M(cap(.022,.36),'brown',Math.cos(a)*r,.24,Math.sin(a)*r)); // aerial roots
  for(const[x,y,z,r,c]of[[0,.72,0,.33,'green'],[.3,.6,.08,.24,'leaf'],[-.3,.6,.05,.25,'leaf'],[.08,.6,.28,.23,'green'],[-.06,.6,-.28,.24,'leaf'],[.17,.86,-.06,.2,'leaf'],[-.17,.84,.1,.2,'green']])g.add(M(ball(r,.03),c,x,y,z));return g;},
 school(){const g=G(M(box(.95,.42,.4),'white',0,.21,0),M(box(.34,.62,.46),'gold',0,.31,0),M(box(1.02,.07,.46,.03),'red',0,.44,0),M(new T.ConeGeometry(.32,.24,4),'red',0,.74,0,0,Math.PI/4),M(box(.13,.24,.05),'navy',0,.12,.23),M(cap(.012,.3),'brown',0,.98,0),M(box(.17,.1,.02,.01),'yellow',.1,1.06,0));
  for(const x of[-.38,-.25,.25,.38])g.add(M(box(.09,.12,.04),'sky',x,.25,.2));g.add(M(cyl(.07,.07,.03),'white',0,.49,.235,Math.PI/2));return g;},
 cap(){const g=G(M(cyl(.22,.25,.2),'navy',0,.14,0),M(box(.66,.06,.66,.025),'navy',0,.28,0,0,.5),M(ball(.035),'yellow',0,.33,0),M(cap(.014,.24),'yellow',.16,.33,.12,0,-.65,Math.PI/2),M(cap(.016,.16),'yellow',.29,.22,.22),M(cyl(.02,.05,.12),'yellow',.29,.1,.22));g.rotation.z=-.08;return G(g);},
 football(){const g=G(M(ball(.28),'white',0,.28,0));const t=(1+Math.sqrt(5))/2;for(const[a,b]of[[1,t],[-1,t],[1,-t],[-1,-t]])for(const v of[[0,a,b],[a,b,0],[b,0,a]]){const n=new T.Vector3(...v).normalize(),m=M(cyl(.085,.085,.03,5),'navy');m.position.copy(n).multiplyScalar(.272).add(new T.Vector3(0,.28,0));m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);g.add(m);}return g;},
 books(){const g=new T.Group();[['pink',.13,.2],['yellow',.12,-.15],['green',.11,.35]].reduce((y,[c,h,r])=>{const b=G(M(box(.62,h,.46,.035),c,0,0,0),M(box(.58,h*.62,.46,.02),'white',.035,0,.012));b.position.y=y+h/2;b.rotation.y=r;g.add(b);return y+h;},0);g.add(M(ball(.11),'red',0,.45,0),M(cap(.012,.05),'brown',0,.57,0));return g;},
 flask(){const p=[[0,0],[.26,0],[.3,.05],[.28,.12],[.1,.4],[.085,.6],[.12,.63],[.11,.67],[0,.67]].map(a=>new T.Vector2(...a));const c=new T.SplineCurve(p).getPoints(50).map(v=>new T.Vector2(Math.max(v.x,0),v.y));
  return G(M(new T.LatheGeometry(c,40),'sky'),M(cyl(.292,.338,.17),'pink',0,.1,0),M(ball(.045),'pink',.02,.78,0),M(ball(.03),'pink',-.05,.89,0),M(ball(.02),'pink',.04,.97,0));},
 fruit(){const g=G(M(cyl(.36,.22,.14),'green',0,.08,0),M(ball(.17),'red',-.14,.26,.06),M(ball(.16),'yellow',.15,.25,.08),M(ball(.15),'#e8843a',.02,.28,-.14));
  g.add(M(new T.TorusGeometry(.26,.05,12,24,2),'yellow',.02,.26,.02,0,.4,.6));for(const[x,y,z]of[[0,.2,.27],[.07,.23,.25],[-.03,.28,.25],[.04,.31,.22]])g.add(M(ball(.05),'#8a5bc4',x,y,z));return g;},
 kite(){const s=new T.Shape();s.moveTo(0,.36);s.quadraticCurveTo(.2,.16,.3,0);s.quadraticCurveTo(.14,-.22,0,-.36);s.quadraticCurveTo(-.14,-.22,-.3,0);s.quadraticCurveTo(-.2,.16,0,.36);const e=c=>new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.025,bevelThickness:.02,bevelSegments:4});
  const a=G(M(e(),'yellow'),M(box(.5,.03,.03,.012),'pink',0,0,.06),M(box(.03,.66,.03,.012),'pink',0,0,.06),M(box(.14,.09,.03,.012),'red',0,-.42,.02));a.position.set(0,.82,0);a.rotation.z=.35;
  return G(a,M(cap(.012,.5),'white',.06,.26,0,0,0,-.2));},
 pin(){return G(M(ball(.15,.004),'red',0,.42,0),M(new T.ConeGeometry(.135,.34,32),'red',0,.2,0,Math.PI),M(ball(.06,0),'white',0,.44,.115));},
 blocks(){const b=(c,x,y,r)=>{const k=M(box(.3,.3,.3,.05),c,x,y,0,0,r);return k;};return G(b('red',-.18,.15,.2),b('blue',.18,.15,-.15),b('yellow',.01,.45,.35));},
 pencil(){const g=G(M(cyl(.08,.08,.6,6),'yellow',0,.46,0),M(new T.ConeGeometry(.085,.16,6),'white',0,.08,0,Math.PI),M(cyl(.085,.085,.06),'sky',0,.78,0),M(cap(.07,.04),'pink',0,.83,0));g.rotation.z=.2;return G(g);},
 computer(){return G(M(box(.78,.54,.08),'navy',0,.45,0),M(box(.66,.42,.04,.02),'sky',0,.46,.035),M(cap(.045,.12),'navy',0,.14,0),M(cyl(.2,.22,.05),'navy',0,.03,0),M(box(.3,.04,.02,.01),'white',-.1,.55,.06),M(box(.4,.04,.02,.01),'yellow',-.05,.46,.06),M(box(.22,.04,.02,.01),'pink',-.14,.37,.06));},
 tabla(){const t=(c,x,r,h,d)=>G(M(clay(new T.SphereGeometry(r,36,24),.008),c,x,h*.45,d,0,0,0,[1,h/r*.5,1]),M(cyl(r*.8,r*.86,.07),'white',x,h*.88,d),M(cyl(r*.34,r*.34,.03),'navy',x,h*.88+.04,d),M(tor(r*.86,.03),'brown',x,h*.82,d,Math.PI/2));return G(t('brown',-.22,.22,.56,0),t('gold',.25,.27,.46,.06));},
 bells(){const g=G(M(tor(.3,.05),'red',0,.1,0,Math.PI/2),M(tor(.3,.05),'red',0,.24,0,Math.PI/2),M(tor(.3,.05),'red',0,.38,0,Math.PI/2));for(let r=0;r<3;r++)for(let i=0;i<14;i++){const a=(i+r*.5)/14*Math.PI*2;g.add(M(ball(.058,.002),'yellow',Math.cos(a)*.35,.1+r*.14,Math.sin(a)*.35));}return g;},
 palette(){const s=new T.Shape();s.absellipse(0,0,.42,.32,0,6.283);const h=new T.Path();h.absellipse(.2,-.12,.07,.06,0,6.283);s.holes.push(h);const g=G(M(new T.ExtrudeGeometry(s,{depth:.04,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,curveSegments:40}),'gold'));
  [['red',-.25,.06],['yellow',-.1,.18],['blue',.1,.2],['green',.27,.08],['pink',-.2,-.12]].forEach(([c,x,y])=>g.add(M(ball(.07,.01),c,x,y,.07,0,0,0,[1,1,.6])));g.add(M(cap(.025,.6),'navy',.05,-.02,.16,0,0,-.8),M(cap(.035,.06),'red',.29,.2,.16,0,0,-.8));g.position.y=.36;g.rotation.x=-.25;return G(g);},
 board(){const g=G(M(box(.86,.56,.06,.03),'brown',0,.52,0),M(box(.76,.46,.04,.02),'leaf',0,.52,.025),M(cap(.025,.6),'brown',-.28,.3,-.06,.15),M(cap(.025,.6),'brown',.28,.3,-.06,.15));
  g.add(M(tor(.07,.013),'white',-.2,.56,.055),M(box(.13,.13,.02,.008),'yellow',.01,.56,.055),M(new T.TorusGeometry(.08,.013,10,3),'white',.21,.54,.055,0,0,Math.PI/2),M(box(.46,.018,.02,.008),'white',0,.4,.055));return g;}
};
const env=(r,s)=>{const p=new T.PMREMGenerator(r);s.environment=p.fromScene(new RoomEnvironment(),.04).texture;s.environmentIntensity=.42;};
function lights(s,size=4){const d=new T.DirectionalLight('#fff3dc',2.15);d.position.set(-4,6.5,5.5);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-size,right:size,top:size,bottom:-size,near:1,far:20});d.shadow.radius=6;d.shadow.bias=-.0004;d.shadow.normalBias=.03;const b=new T.DirectionalLight('#b9d3ff',.9);b.position.set(5,1,-3);s.add(d,b,new T.HemisphereLight('#e9f2ff','#8ea9dd',.75));}
const renderer0=(canvas)=>{const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:!canvas});r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.NoToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;return r;};

export function icons(names,px=380){bump=bump||bumpTex();const r=renderer0();r.setSize(px,px);const s=new T.Scene();env(r,s);lights(s,1.4);const cam=new T.PerspectiveCamera(22,1,.1,20);cam.position.set(0,1.25,3.2);cam.lookAt(0,.4,0);
  const out={};for(const n of names){const o=make[n]();o.rotation.y=-.35;s.add(o);r.render(s,cam);out[n]=r.domElement.toDataURL('image/png');s.remove(o);}r.dispose();r.forceContextLoss();return out;}

export async function globe(canvas,places,onPick,still){
  bump=bump||bumpTex();const r=renderer0(canvas);const s=new T.Scene();env(r,s);lights(s);const cam=new T.PerspectiveCamera(30,1,.1,40);
  const img=new Image();img.src=landURL;await img.decode();
  const W=1024,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);const id=x.getImageData(0,0,W,H),px=id.data;const m=new Float32Array(W*H);
  const sea=new T.Color(C.blue).convertLinearToSRGB(),land=new T.Color(C.gold).convertLinearToSRGB();
  for(let i=0;i<W*H;i++){const v=i>W*H*.83?0:px[i*4]/255;m[i]=v;const k=Math.min(1,Math.max(0,(v-.4)/.16));px[i*4]=255*(sea.r+(land.r-sea.r)*k);px[i*4+1]=255*(sea.g+(land.g-sea.g)*k);px[i*4+2]=255*(sea.b+(land.b-sea.b)*k);px[i*4+3]=255;}
  x.putImageData(id,0,0);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
  const R=1.75,geo=new T.SphereGeometry(R,360,220),p=geo.attributes.position,uv=geo.attributes.uv;
  const samp=(u,v)=>{const a=((Math.round(u*W)%W)+W)%W,b=Math.min(H-1,Math.max(0,Math.round(v*H)));return m[b*W+a];};
  for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),v=samp(uv.getX(i),1-uv.getY(i)),k=Math.min(1,Math.max(0,(v-.08)/.84)),h=.1*k*k*(3-2*k)+.012*n3(X*1.4,Y*1.4,Z*1.4),f=(R+h)/R;p.setXYZ(i,X*f,Y*f,Z*f);}
  geo.computeVertexNormals();
  const gm=mat('blue').clone();gm.color.set('#fff');gm.map=tex;gm.bumpMap=bump.clone();gm.bumpMap.repeat.set(5,3);gm.bumpScale=2.2;
  const world=new T.Group(),ballm=new T.Mesh(geo,gm);ballm.castShadow=ballm.receiveShadow=true;world.add(ballm);
  const tilt=new T.Group();tilt.add(world);s.add(tilt);
  const dir=(lat,lon)=>{const a=(lon+180)*Math.PI/180,b=(90-lat)*Math.PI/180;return new T.Vector3(-Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b));};
  const yawOf=(lat,lon)=>{const d=dir(lat,lon);return -Math.atan2(d.x,d.z);};
  const items=[];
  for(const q of places){const o=make[q.obj](),h=new T.Group(),d=dir(q.lat,q.lon);h.position.copy(d).multiplyScalar(R+.03);
    const up=d,east=new T.Vector3(0,1,0).cross(d).normalize(),north=d.clone().cross(east);// stand up, facing south so fronts read from the camera
    h.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(east,up,north.clone().negate()));
    if(q.lean)h.rotateX(q.lean);h.scale.setScalar(q.s||1);h.add(o);h.userData={id:q.id,s:q.s||1,t:9};world.add(h);items.push(h);
    if(q.id){const hit=new T.Mesh(new T.SphereGeometry(.42,8,6),new T.MeshBasicMaterial({visible:false}));hit.position.y=.35;h.add(hit);}}
  let yaw=yawOf(15,82),pitch=.3,ty=yaw,tp=pitch,drag=null,moved=0,vis=true,hover=null,t0=performance.now(),last=t0,intro=still?1:0;
  const size=()=>{const b=canvas.getBoundingClientRect();if(!b.width)return;r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<800?1.6:2));r.setSize(b.width,b.height,false);cam.aspect=b.width/b.height;const fit=2.72/Math.min(1,cam.aspect);cam.position.set(0,.34,fit/Math.tan(15*Math.PI/180));cam.updateProjectionMatrix();};
  new ResizeObserver(size).observe(canvas);size();
  const ray=new T.Raycaster(),mp=new T.Vector2();
  const pick=e=>{const b=canvas.getBoundingClientRect();mp.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(mp,cam);for(const h of ray.intersectObjects([world],true)){if(h.object===ballm)return null;let o=h.object;while(o&&!(o.userData&&'id'in o.userData))o=o.parent;if(o&&o.userData.id)return o;}return null;};
  canvas.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];moved=0;canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointermove',e=>{if(drag){const dx=e.clientX-drag[0],dy=e.clientY-drag[1];moved+=Math.abs(dx)+Math.abs(dy);ty+=dx*.0075;tp=Math.max(-.5,Math.min(.95,tp+dy*.005));drag=[e.clientX,e.clientY];}else if(e.pointerType==='mouse'){const o=pick(e);if(o!==hover){hover=o;if(o)o.userData.t=0;}canvas.style.cursor=o?'pointer':'grab';}});
  canvas.addEventListener('pointerup',e=>{if(drag&&moved<9){const o=pick(e);if(o){o.userData.t=0;onPick(o.userData.id);}}drag=null;});
  canvas.addEventListener('pointercancel',()=>{drag=null;});
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(canvas);
  function frame(now,fix){const dt=fix||Math.min(.05,(now-last)/1000);last=now;
    intro=Math.min(1,intro+dt/1.5);const sway=still||drag?0:Math.sin((now-t0)/3400)*.16;
    yaw+=(ty+sway-yaw)*Math.min(1,dt*6);pitch+=(tp-pitch)*Math.min(1,dt*6);
    world.rotation.y=yaw-(1-intro)**3*2.6;tilt.rotation.x=pitch;
    items.forEach((h,i)=>{const u=h.userData;u.t+=dt;const q=Math.exp(-5*u.t)*Math.sin(u.t*19)*.32;const a=Math.min(1,Math.max(0,intro*2.2-.5-i*.06)),g=a<1?1-(1-a)**3*(1-a*1.6):1;h.scale.set(u.s*g*(1+q*.5),u.s*Math.max(.001,g)*(1-q),u.s*g*(1+q*.5));});
    r.render(s,cam);}
  const loop=n=>{requestAnimationFrame(loop);if(vis&&!document.hidden&&!window.__stop)frame(n);};requestAnimationFrame(loop);window.__frame=frame;
  return{pose(y){yaw=ty=y;tp=pitch=.3;intro=1;frame(performance.now(),.001);const hits=items.filter(h=>h.userData.id).map(h=>{const v=new T.Vector3(0,.35,0).applyMatrix4(h.matrixWorld),n=v.clone().normalize();const c=cam.position.clone().sub(v).normalize();const f=n.dot(c);v.project(cam);return[h.userData.id,+(v.x/2+.5).toFixed(3),+(.5-v.y/2).toFixed(3),f>-.15?1:0];}).filter(h=>h[3]);return{img:canvas.toDataURL('image/png'),hits};},
  goto(id){const q=places.find(p=>p.id===id);if(!q)return;let d=yawOf(q.lat,q.lon)-ty;d=Math.atan2(Math.sin(d),Math.cos(d));ty+=d;tp=Math.max(-.3,Math.min(.75,q.lat*Math.PI/180*.75));const o=items.find(i=>i.userData.id===id);o.userData.t=still?9:-.45;if(!still)setTimeout(()=>{o.userData.t=0},450);}};
}
