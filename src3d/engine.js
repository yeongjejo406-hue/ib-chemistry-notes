/* 공용 3D 뷰어: 렌더러 하나를 모든 그림이 나눠 쓴다 */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,SphereGeometry,CylinderGeometry,ConeGeometry,TorusGeometry,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,MeshBasicMaterial,LineBasicMaterial,LineDashedMaterial,LineSegments,Line,Sprite,SpriteMaterial,CanvasTexture,DirectionalLight,HemisphereLight,Vector3,Quaternion,Color,DoubleSide,FrontSide,Points,PointsMaterial,SRGBColorSpace,BoxGeometry,EdgesGeometry} from 'three';
export const v3=(x=0,y=0,z=0)=>new Vector3(x,y,z);
export {Vector3,Quaternion,Group,Mesh,Color};
let R=null,bad=false;
export function gl(){if(R||bad)return R;try{R=new WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});R.setClearColor(0,0);R.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());R.domElement.addEventListener('webglcontextrestored',()=>views.forEach(v=>v.dirty=true))}catch(e){bad=true}return R}
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
export const dark=()=>{const t=document.documentElement.dataset.theme;return t?t=='dark':matchMedia('(prefers-color-scheme:dark)').matches};
export const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
export const pal=()=>({ink:css('--ink'),soft:css('--soft'),line:css('--line'),sl:css('--sl'),hl:css('--hl'),ok:css('--ok'),no:css('--no'),card:css('--card')});
/* 원소: 색, 공유 반지름(Å), 반데르발스 반지름(Å) */
export const EL={H:['#e8edf0',.31,1.1],C:['#5b666e',.76,1.7],N:['#3f6fd6',.71,1.55],O:['#d8433a',.66,1.52],F:['#57b36a',.57,1.47],Cl:['#2f9e4f',1.02,1.75],Br:['#a5532b',1.2,1.85],S:['#d9b22c',1.05,1.8],P:['#e08a2e',1.07,1.8],B:['#d79a86',.84,1.92],I:['#7a3fa0',1.39,1.98],Xe:['#3aa0ad',1.4,2.16],Si:['#b59a6a',1.11,2.1],Co:['#d0709a',1.26,2],Ni:['#5fae5a',1.24,2],Cu:['#c47a3e',1.32,2],Fe:['#c8693a',1.32,2],Na:['#8b63c9',1,1.02],R1:['#3f6fd6',.7,1.5],R2:['#d9b22c',.7,1.5],R3:['#2f9e4f',.7,1.5]};
const geo={s:new SphereGeometry(1,36,24),s2:new SphereGeometry(1,16,12),c:new CylinderGeometry(1,1,1,18,1,true),k:new ConeGeometry(1,1,24)};
const UP=v3(0,1,0);
function txt(t,col,o={}){const c=document.createElement('canvas'),g=c.getContext('2d'),px=64,f=`${o.w||700} ${px}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`;g.font=f;
 /* ^위첨자 _아래첨자 */
 const parts=[];String(t).replace(/\^\{([^}]*)\}|_\{([^}]*)\}|([^_^]+)/g,(m,a,b,d)=>parts.push(a!=null?[a,-1]:b!=null?[b,1]:[d,0]));let w=0;const sm=f.replace(px+'px',px*.66+'px');parts.forEach(p=>{g.font=p[1]?sm:f;p[2]=g.measureText(p[0]).width;w+=p[2]});
 c.width=Math.ceil(w+24);c.height=px*1.7;g.textBaseline='middle';let x=12;const y=c.height/2+2;
 if(o.halo){g.lineWidth=12;g.lineJoin='round';g.strokeStyle=o.halo;parts.reduce((q,p)=>{g.font=p[1]?sm:f;g.strokeText(p[0],q,y+p[1]*px*.3);return q+p[2]},12)}
 g.fillStyle=col;parts.forEach(p=>{g.font=p[1]?sm:f;g.fillText(p[0],x,y+p[1]*px*.3);x+=p[2]});
 const T=new CanvasTexture(c);T.colorSpace=SRGBColorSpace;return [T,c.width/c.height]}

export const views=new Set();
let raf=0,last=0;const inview=typeof IntersectionObserver=='undefined'?null:new IntersectionObserver(es=>es.forEach(e=>{const v=e.target._v;if(v){v.on=e.isIntersecting;v.dirty=true;wake()}}),{rootMargin:'80px'});
export function wake(){if(!raf)raf=requestAnimationFrame(loop)}
function loop(t){raf=0;const dt=Math.min(.05,(t-last)/1000||.016);last=t;let go=false;for(const v of views){if(!v.el.isConnected){v.kill();continue}if(!v.on)continue;if(v.anim||v.spin||v.play){v.step(dt);go=true}if(v.dirty)v.draw()}if(go)wake()}

export class View{
 constructor(el,o){this.el=el;this.cv=el.querySelector('canvas');this.g2=this.cv.getContext('2d');this.o=o;this.on=!inview;this.sc=new Scene();this.root=new Group();this.lab=new Group();this.mul=new Group();this.sc.add(this.root,this.mul,this.lab);
  this.cam=new PerspectiveCamera(28,1,.1,400);const d=new DirectionalLight('#fff',2.6);d.position.set(-4,7,9);const f=new DirectionalLight('#fff',.7);f.position.set(6,-3,4);this.sc.add(d,f,new HemisphereLight('#fff','#8a97a0',1.5));
  this.q0=new Quaternion();this.zoom=1;this.spin=!calm()&&o.spin!==false;this.anim=null;views.add(this);el._v=this;this.cv._v=this;inview&&inview.observe(this.cv);this.input();this.tick=null}
 clear(){this.play=null;[this.root,this.mul].forEach(R=>R.traverse(m=>{if(m.geometry&&!Object.values(geo).includes(m.geometry))m.geometry.dispose();if(m.material)m.material.dispose()}));this.root.clear();this.mul.clear();this.lab.children.forEach(s=>{s.material.map.dispose();s.material.dispose()});this.lab.clear();this.anim=null;this.P=pal();this.D=dark()}
 kill(){this.clear();views.delete(this);inview&&inview.unobserve(this.cv);this.ro&&this.ro.disconnect()}
 /* 나란히 놓고 제자리에서 도는 모둠 */
 part(x){const g=new Group();g.position.x=x;this.mul.add(g);return g}
 look(r,q){this.rad=r;if(q){this.root.quaternion.copy(q);this.q0.copy(q)}this.dirty=true;wake()}
 /* 재료 */
 mat(c,o={}){return new MeshStandardMaterial({color:c,roughness:o.r??.42,metalness:o.m??0,transparent:o.a!=null,opacity:o.a??1,depthWrite:o.a==null,side:o.two?DoubleSide:FrontSide,emissive:o.e||'#000',emissiveIntensity:o.e?.35:0})}
 ball(p,r,c,o={}){const m=new Mesh(o.lo?geo.s2:geo.s,this.mat(c,o));m.position.copy(p);m.scale.setScalar(r);(o.to||this.root).add(m);m.r=r;return m}
 rod(a,b,r,c,o={}){const m=new Mesh(geo.c,o.flat?new MeshBasicMaterial({color:c,transparent:true,opacity:o.a??1}):this.mat(c,o));(o.to||this.root).add(m);m.set=(a,b)=>{const d=b.clone().sub(a),l=d.length()||1e-6;m.position.copy(a).addScaledVector(d,.5);m.scale.set(r,l,r);m.quaternion.setFromUnitVectors(UP,d.multiplyScalar(1/l))};m.set(a,b);return m}
 dash(a,b,c,o={}){const g=new Group();const n=o.n||6;const seg=[];for(let i=0;i<n;i++)seg.push(this.rod(a,b,o.r||.045,c,{to:g,r:.8}));g.set=(a,b)=>seg.forEach((s,i)=>s.set(a.clone().lerp(b,(i+.2)/n),a.clone().lerp(b,(i+.75)/n)));g.set(a,b);(o.to||this.root).add(g);return g}
 arrow(a,b,r,c,o={}){const g=new Group();const s=this.rod(a,b,r,c,{to:g,...o}),k=new Mesh(geo.k,s.material);g.add(k);const h=r*(o.h||5);g.set=(a,b)=>{const d=b.clone().sub(a),l=d.length();g.visible=l>h*.7;if(!g.visible)return;d.normalize();const e=b.clone().addScaledVector(d,-h);s.set(a,e);k.position.copy(b).addScaledVector(d,-h/2);k.scale.set(r*2.6,h,r*2.6);k.quaternion.setFromUnitVectors(UP,d)};g.set(a,b);(o.to||this.root).add(g);return g}
 /* 결합: 두 원자색을 반씩 */
 bond(a,b,ca,cb,n=1,o={}){const G=new Group(),r=o.r||(n>1?.075:.1),off=n>1?.15:0,ps=[];const k=n==1?[0]:n==2?[-1,1]:[-1,0,1];k.forEach(()=>ps.push([this.rod(a,b,r,ca,{to:G}),this.rod(a,b,r,cb,{to:G})]));
  G.set=(a,b)=>{const d=b.clone().sub(a).normalize(),s=(o.side?o.side.clone():Math.abs(d.z)<.9?v3(0,0,1):v3(1,0,0)).cross(d).normalize();ps.forEach((p,i)=>{const q=s.clone().multiplyScalar(k[i]*off*(n==3?1.1:1)),x=a.clone().add(q),y=b.clone().add(q),m=x.clone().lerp(y,.5);p[0].set(x,m);p[1].set(m,y)})};G.set(a,b);(o.to||this.root).add(G);return G}
 /* 글자: 항상 화면을 본다. ref는 물체 또는 좌표 */
 text(t,ref,o={}){const [T,ar]=txt(t,o.c||this.P.ink,{halo:o.halo===undefined?this.P.card:o.halo,w:o.w});const s=new Sprite(new SpriteMaterial({map:T,depthTest:o.top?false:true,depthWrite:false,transparent:true}));const h=o.s||.5;s.scale.set(h*ar*1.7,h*1.7,1);s.ref=ref;s.off=o.r??(ref.r||0);s.renderOrder=o.top?9:5;s.par=o.par;this.lab.add(s);return s}
 atomC(e){let c=EL[e][0];if(this.D&&e=='C')c='#87939c';return c}
 atom(e,p,o={}){const r=o.r||(o.sf?EL[e][2]*o.sf:.2+EL[e][1]*.32),m=this.ball(p,r,o.c||this.atomC(e),o);if(o.t!==false){const lt=['H','S','I'].includes(e)&&!o.lt||(e=='C'&&this.D);m.tx=this.text(o.t||e,m,{c:e=='H'||e=='S'?'#1b2730':(e=='C'&&this.D?'#10181e':'#fff'),halo:null,s:Math.min(.46,r*.95)})}return m}
 mol(M,o={}){const P=M.a.map(a=>v3(a[1],a[2],a[3]).add(o.at||v3())),n=v3();const at=M.a.map((a,i)=>this.atom(a[0],P[i],{to:o.to,sf:o.sf,t:o.t===false||o.sf?false:undefined}));let bs=[];if(!o.sf)bs=M.b.map(([i,j,k])=>{let sd;if(k==2){const nb=M.b.filter(x=>x!==M.b.find(y=>y[0]==i&&y[1]==j)&&(x[0]==i||x[1]==i||x[0]==j||x[1]==j))[0];if(nb){const c=[nb[0],nb[1]].find(x=>x!=i&&x!=j),h=[nb[0],nb[1]].find(x=>x==i||x==j);sd=P[c].clone().sub(P[h]).cross(P[j].clone().sub(P[i])).normalize()}}return this.bond(P[i],P[j],this.atomC(M.a[i][0]),this.atomC(M.a[j][0]),k,{to:o.to,side:sd})});return {P,at,bs}}
 line(ps,c,o={}){const g=new BufferGeometry().setFromPoints(ps),m=new LineBasicMaterial({color:c,transparent:true,opacity:o.a??1}),l=new (o.seg?LineSegments:Line)(g,m);(o.to||this.root).add(l);return l}
 arc(o,a,b,r,c){const x=a.clone().normalize(),y=b.clone().normalize(),w=x.angleTo(y),ps=[];const q=new Quaternion().setFromUnitVectors(x,y);const ax=x.clone().cross(y).normalize();if(ax.length()<.5)ax.set(0,0,1);for(let i=0;i<=24;i++)ps.push(x.clone().applyAxisAngle(ax,w*i/24).multiplyScalar(r).add(o));for(let i=0;i<24;i++)this.rod(ps[i],ps[i+1],.022,c,{flat:1});return x.clone().applyAxisAngle(ax,w/2).multiplyScalar(r).add(o)}
 lone(o,d,c,o2={}){const u=d.clone().normalize(),l=o2.l||1.15,m=new Mesh(geo.s,this.mat(c,{a:.42,r:.3}));m.position.copy(o).addScaledVector(u,l*.62);m.scale.set(l*.36,l*.55,l*.36);m.quaternion.setFromUnitVectors(UP,u);m.renderOrder=2;this.root.add(m);const s=(Math.abs(u.y)<.9?v3(0,1,0):v3(1,0,0)).cross(u).normalize();[-1,1].forEach(k=>this.ball(o.clone().addScaledVector(u,l*.72).addScaledVector(s,k*.14),.065,c,{lo:1}));return m}
 surf(G,c,o={}){const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(G.p,3));g.setAttribute('normal',new Float32BufferAttribute(G.n,3));const m=new Mesh(g,this.mat(c,{a:o.a??.62,r:.3}));m.renderOrder=o.o||3;if(o.a==1){m.material.transparent=false;m.material.depthWrite=true}(o.to||this.root).add(m);return m}
 dots(p,c,s=.05,o={}){const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));const m=new Points(g,new PointsMaterial({color:c,size:s,transparent:true,opacity:o.a||.75,depthWrite:false}));(o.to||this.root).add(m);return m}
 box(w,h,d,c,o={}){const b=new BoxGeometry(w,h,d),e=new LineSegments(new EdgesGeometry(b),new LineBasicMaterial({color:c}));b.dispose();(o.to||this.root).add(e);return e}
 /* 갱신과 그리기 */
 step(dt){if(this.spin){this.root.quaternion.premultiply(new Quaternion().setFromAxisAngle(UP,dt*.35));}if(this.anim)this.anim(dt);if(this.play)this.play(dt);this.dirty=true}
 draw(){const r=gl();if(!r)return;this.dirty=false;const w=this.cv.clientWidth,h=this.cv.clientHeight;if(!w||!h)return;const dp=Math.min(2,devicePixelRatio||1),W=Math.round(w*dp),H=Math.round(h*dp);if(this.cv.width!=W||this.cv.height!=H){this.cv.width=W;this.cv.height=H}
  const s=r.domElement;if(s.width<W||s.height<H||s.width>W*3){r.setPixelRatio(1);r.setSize(Math.max(W,Math.min(s.width,W*2)),Math.max(H,Math.min(s.height,H*2)),false)}
  const a=w/h;this.cam.aspect=a;const t=Math.tan(14*Math.PI/180),wd=this.o.wide||1,dist=Math.max(this.rad/t,this.rad*wd/(t*a))*1.06/this.zoom;this.cam.position.set(0,0,dist);this.cam.near=dist*.05;this.cam.far=dist+this.rad*8;this.cam.updateProjectionMatrix();
  this.mul.children.forEach(g=>g.quaternion.copy(this.root.quaternion));this.sc.updateMatrixWorld();const c=v3(),d=v3();this.lab.children.forEach(q=>{if(q.ref.isVector3)c.copy(q.ref).applyMatrix4((q.par||this.root).matrixWorld);else{q.ref.getWorldPosition(c);let vis=true,o=q.ref;while(o){if(!o.visible)vis=false;o=o.parent}q.visible=vis&&!q.hide}d.copy(this.cam.position).sub(c).normalize();q.position.copy(c).addScaledVector(d,q.off*1.04)});
  r.setViewport(0,0,W,H);r.setScissor(0,0,W,H);r.setScissorTest(true);r.clear();r.render(this.sc,this.cam);this.g2.clearRect(0,0,W,H);this.g2.drawImage(s,0,s.height-H,W,H,0,0,W,H)}
 input(){const c=this.cv,P=new Map();let d0=0;const turn=(x,y)=>{this.spin=false;this.root.quaternion.premultiply(new Quaternion().setFromAxisAngle(UP,x)).premultiply(new Quaternion().setFromAxisAngle(v3(1,0,0),y)).normalize();this.dirty=true;wake()};this.turn=turn;
  c.addEventListener('pointerdown',e=>{P.set(e.pointerId,[e.clientX,e.clientY]);try{c.setPointerCapture(e.pointerId)}catch(_){ }if(P.size==2){const [a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1])/this.zoom}});
  c.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const x=e.clientX-p[0],y=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(P.size==1)turn(x*.0095,y*.0095);else if(P.size==2){const [a,b]=[...P.values()];this.zoom=Math.max(.5,Math.min(4,Math.hypot(a[0]-b[0],a[1]-b[1])/d0));this.dirty=true;wake()}});
  const up=e=>P.delete(e.pointerId);c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('keydown',e=>{const k={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]}[e.key];if(k){turn(...k);e.preventDefault()}else if(e.key=='+'||e.key=='='||e.key=='-'){this.zoom=Math.max(.5,Math.min(4,this.zoom*(e.key=='-'?.88:1.14)));this.dirty=true;wake();e.preventDefault()}});
  c.addEventListener('wheel',e=>{if(!this.big&&!e.ctrlKey)return;e.preventDefault();this.zoom=Math.max(.5,Math.min(4,this.zoom*Math.exp(-e.deltaY*.0015)));this.dirty=true;wake()},{passive:false});
  if(typeof ResizeObserver!='undefined'){this.ro=new ResizeObserver(()=>{this.dirty=true;wake()});this.ro.observe(c)}}
 home(){this.root.quaternion.copy(this.q0);this.zoom=1;this.dirty=true;wake()}
}
/* 등치면: 사면체 분할(marching tetrahedra). f(x,y,z)=level */
export function iso(f,lv,b,n=34){const [x0,x1,y0,y1,z0,z1]=b,m=Math.max(x1-x0,y1-y0,z1-z0)/n,nx=Math.ceil((x1-x0)/m),ny=Math.ceil((y1-y0)/m),nz=Math.ceil((z1-z0)/m),sx=nx+1,sy=ny+1,V=new Float32Array(sx*sy*(nz+1)),I=(i,j,k)=>i+sx*(j+sy*k);
 for(let k=0;k<=nz;k++)for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)V[I(i,j,k)]=f(x0+i*m,y0+j*m,z0+k*m)-lv;
 const p=[],nr=[],C=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]],TT=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]],h=m*.25;
 const N=q=>{const gx=f(q[0]+h,q[1],q[2])-f(q[0]-h,q[1],q[2]),gy=f(q[0],q[1]+h,q[2])-f(q[0],q[1]-h,q[2]),gz=f(q[0],q[1],q[2]+h)-f(q[0],q[1],q[2]-h),l=Math.hypot(gx,gy,gz)||1;return [-gx/l,-gy/l,-gz/l]};
 const tri=(a,b,c)=>{const na=N(a),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],x=u[1]*w[2]-u[2]*w[1],y=u[2]*w[0]-u[0]*w[2],z=u[0]*w[1]-u[1]*w[0];if(x*na[0]+y*na[1]+z*na[2]<0)[b,c]=[c,b];p.push(...a,...b,...c);nr.push(...na,...N(b),...N(c))};
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){let s=0;const v=C.map(c=>{const q=V[I(i+c[0],j+c[1],k+c[2])];if(q>0)s++;return q});if(!s||s==8)continue;const P=C.map(c=>[x0+(i+c[0])*m,y0+(j+c[1])*m,z0+(k+c[2])*m]);
  for(const t of TT){const A=t.filter(q=>v[q]>0),B=t.filter(q=>v[q]<=0);if(!A.length||!B.length)continue;const e=(a,b)=>{const r=v[a]/(v[a]-v[b]);return [0,1,2].map(q=>P[a][q]+(P[b][q]-P[a][q])*r)};
   if(A.length==1)tri(e(A[0],B[0]),e(A[0],B[1]),e(A[0],B[2]));else if(B.length==1)tri(e(A[0],B[0]),e(A[1],B[0]),e(A[2],B[0]));else{const a=e(A[0],B[0]),b=e(A[0],B[1]),c=e(A[1],B[1]),d=e(A[1],B[0]);tri(a,b,c);tri(a,c,d)}}}
 return {p,n:nr}}
