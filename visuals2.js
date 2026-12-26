/* 구조 1, 반응 1–3.2의 도식과 그래프 */
(function(){
const V=window.VIS;
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||14}" fill="${o.f||'var(--ink)'}" font-weight="${o.w||500}">${t}</text>`;
const L=(a,b,c,d,o={})=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${o.c||'var(--ink)'}" stroke-width="${o.w||1.8}" ${o.d?`stroke-dasharray="${o.d}"`:''} stroke-linecap="round" ${o.m||''}/>`;
const C=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f||'var(--ink)'}" ${s?`stroke="${s}" stroke-width="1.6"`:''}/>`;
const R=(x,y,w,h,f,s,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||0}" fill="${f||'none'}" ${s?`stroke="${s}" stroke-width="1.6"`:''}/>`;
const svg=(w,h,s,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l||''}">${s}</svg>`;
const S='var(--soft)',B='var(--sl)',P='var(--hl)',N='var(--no)',G='var(--ok)';
let id=0;
const arrow=c=>{const i='av'+(++id);return [`<defs><marker id="${i}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker></defs>`,`marker-end="url(#${i})"`,`marker-start="url(#${i})" marker-end="url(#${i})"`]};
const fig=(s,n)=>`<figure class="vis">${s}${n?`<figcaption>${n}</figcaption>`:''}</figure>`;
const f1=(v,d=1)=>v.toFixed(d).replace('-','−');
const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹',sci=v=>{if(v==0)return '0';let e=Math.floor(Math.log10(v)+1e-9),m=v/10**e;return (Math.abs(m-1)<.005?'':m.toFixed(1)+' × ')+'10'+String(e).replace('-','⁻').replace(/\d/g,d=>SUP[d])};
/* 단추로 바꾸는 도식 */
const tog=(o,draw,note,lab)=>({html:`<figure class="vis"><div class="seg" role="group" aria-label="${lab||'보기 선택'}">${o.map(([k,n],i)=>`<button data-k="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="slot"></div><p class="read" aria-live="polite"></p>${note?`<figcaption>${note}</figcaption>`:''}</figure>`,
 init(el){const go=k=>{const [s,t]=draw(k);el.querySelector('.slot').innerHTML=s;el.querySelector('.read').textContent=t||'';el.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k))};el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>go(b.dataset.k));go(o[0][0])}});
const slide=(a,draw,note)=>({html:`<figure class="vis"><label class="rng"><span>${a.n}</span><input type="range" min="${a.min}" max="${a.max}" step="${a.st||1}" value="${a.v}"></label><div class="slot"></div><p class="read" aria-live="polite"></p>${note?`<figcaption>${note}</figcaption>`:''}</figure>`,
 init(el){const i=el.querySelector('input'),go=()=>{const [s,t]=draw(+i.value);el.querySelector('.slot').innerHTML=s;el.querySelector('.read').textContent=t||''};i.oninput=go;go()}});
/* 좌표 그래프 */
function plot(o){const w=o.w||420,h=o.h||270,l=o.l||56,r=o.r||14,t=o.t||16,b=o.b||46;const X=v=>l+(v-o.x[0])/(o.x[1]-o.x[0])*(w-l-r),Y=v=>h-b-(v-o.y[0])/(o.y[1]-o.y[0])*(h-t-b);
 let s='';(o.yt||[]).forEach(v=>{const [q,n]=Array.isArray(v)?v:[v,String(v).replace('-','−')];s+=L(l,Y(q),w-r,Y(q),{c:'var(--line)',w:1})+T(l-7,Y(q)+4,n,{a:'end',s:12,f:S})});
 (o.xt||[]).forEach(v=>{const [q,n]=Array.isArray(v)?v:[v,String(v).replace('-','−')];s+=L(X(q),h-b,X(q),h-b+5,{c:S,w:1.2})+T(X(q),h-b+18,n,{s:12,f:S})});
 s+=(o.pre?o.pre(X,Y):'')+L(l,t-4,l,h-b,{c:S,w:1.4})+L(l,h-b,w-r,h-b,{c:S,w:1.4});
 (o.cv||[]).forEach(c=>{let p=c.p;if(c.f){const [a,z]=c.r||o.x,n=c.n||120;p=[];for(let i=0;i<=n;i++){const v=a+(z-a)*i/n;p.push([v,c.f(v)])}}s+=`<polyline points="${p.map(q=>X(q[0]).toFixed(1)+','+Y(q[1]).toFixed(1)).join(' ')}" fill="none" stroke="${c.c||B}" stroke-width="${c.w||2.4}" stroke-linejoin="round" ${c.d?`stroke-dasharray="${c.d}"`:''}/>`});
 s+=(o.post?o.post(X,Y):'')+T((l+w-r)/2,h-8,o.xl||'',{s:13,f:S})+`<text transform="translate(14 ${(t+h-b)/2}) rotate(-90)" text-anchor="middle" font-size="13" fill="${S}">${o.yl||''}</text>`;
 return svg(w,h,s,o.al||((o.yl||'')+' 그래프'))}

V.heat=()=>fig(plot({x:[0,100],y:[-40,140],yt:[0,50,100],xl:'가한 열 (모식적)',yl:'온도 / °C',al:'물의 가열 곡선',cv:[{p:[[0,-30],[8,0],[24,0],[42,100],[86,100],[96,128]]}],post:(X,Y)=>T(X(9),Y(-24),'얼음',{s:13,w:700,a:'start'})+T(X(16),Y(0)-9,'융해',{s:13,w:700,f:P})+T(X(35),Y(42),'물',{s:13,w:700,a:'start'})+T(X(64),Y(100)-9,'끓음',{s:13,w:700,f:P})+T(X(89),Y(122),'수증기',{s:13,w:700,a:'end'})}),
 '물의 가열 곡선. 기울어진 구간에서는 평균 운동 에너지가, 평평한 구간에서는 입자 사이의 퍼텐셜 에너지가 커진다. 끓을 때는 입자를 완전히 떼어 놓아야 하므로 구간이 더 길다.');

V.hlines=()=>tog([['1','n = 1로'],['2','n = 2로'],['3','n = 3으로']],k=>{const m=+k,y=[0,232,142,96,70,54,43,30],c={1:P,2:B,3:N}[m],[d,e]=arrow(c);let s=d;
 for(let n=1;n<=7;n++){s+=L(60,y[n],330,y[n],{c:n==m?c:S,w:n==m?2.6:1.3,d:n==7?'4 4':''});if(n<6)s+=T(50,y[n]+5,'n = '+n,{a:'end',s:13,w:n==m?700:500})}s+=T(50,34,'n = ∞',{a:'end',s:13});
 for(let n=m+1,i=0;n<=6;n++,i++)s+=L(90+i*42,y[n],90+i*42,y[m]-3,{c,w:2,m:e});
 const E=n=>1/(m*m)-1/(n*n),a=E(m+1),z=1/(m*m),X=v=>40+(v-a)/(z-a)*280;s+=T(30,268,'낮은 에너지',{a:'start',s:12,f:S})+T(350,268,'높은 에너지',{a:'end',s:12,f:S});
 s+=R(30,276,320,34,'var(--paper)','var(--line)');for(let n=m+1;n<14;n++)s+=L(X(E(n)),278,X(E(n)),308,{c,w:n<9?2:1.2});s+=L(X(z),276,X(z),310,{c:S,d:'3 3',w:1.6});
 return [svg(364,320,s,'수소의 전자 전이와 방출선'),{1:'자외선 영역. 점선이 수렴 한계이며 그 에너지가 이온화 에너지다.',2:'가시광선 영역. 왼쪽 끝의 선이 빨간색 656 nm(3 → 2)이다.',3:'적외선 영역.'}[m]]},'위: 전자 전이(준위 간격은 모식적). 아래: 실제 에너지 비율로 놓은 방출선. 에너지가 클수록 선이 촘촘해진다.');

V.orb=()=>{const ax=(s,n)=>svg(130,120,L(12,62,118,62,{c:'var(--line)',w:1.2})+L(65,8,65,114,{c:'var(--line)',w:1.2})+L(28,99,102,25,{c:'var(--line)',w:1.2})+s+T(114,57,'x',{s:12,f:S})+T(73,16,'z',{s:12,f:S})+T(107,28,'y',{s:12,f:S}),n);
 const lobe=(r,f)=>`<g transform="translate(65 62) rotate(${r})"><path d="M0 0C-20 -14 -17 -46 0 -46S20 -14 0 0Z" fill="${f}" fill-opacity=".85" stroke="${B}" stroke-width="1.5"/></g>`,p=r=>lobe(r,'var(--wash-sl)')+lobe(r+180,'var(--wash-sl)');
 const c=(s,n)=>`<div class="vcell">${s}<div class="vcap">${n}</div></div>`;const sub=x=>`p<sub>${x}</sub>`;
 return `<figure class="vis"><div class="vgrid o4">${c(ax(C(65,62,30,'var(--wash-sl)',B),'s 오비탈'),'s: 공 모양')}${c(ax(p(90),'px'),sub('x'))}${c(ax(p(45),'py'),sub('y'))}${c(ax(p(0),'pz'),sub('z'))}</div><figcaption>세 p 오비탈은 서로 수직이고 에너지가 같다.</figcaption></figure>`};

V.sie=()=>{const D={Na:[496,4562,6910,9543,13354,16613,20117,25496],Mg:[738,1451,7733,10543,13630,18020,21711,25661],Al:[578,1817,2745,11577,14842,18379,23326,27465],Si:[787,1577,3232,4356,16091,19805,23780,29287]},v={Na:1,Mg:2,Al:3,Si:4},lg=Math.log10;
 return tog(Object.keys(D).map(k=>[k,k]),k=>{const j=v[k];return [plot({x:[.5,8.5],y:[2.5,4.6],xt:[1,2,3,4,5,6,7,8],yt:[[3,'10³'],[4,'10⁴']],xl:'떼어 낸 전자의 순서',yl:'IE / kJ mol⁻¹ (로그 눈금)',cv:[{p:D[k].map((q,i)=>[i+1,lg(q)])},{p:[[j,lg(D[k][j-1])],[j+1,lg(D[k][j])]],c:P,w:4}],post:(X,Y)=>D[k].map((q,i)=>C(X(i+1),Y(lg(q)),4.5,i<j?B:P)).join('')}),`${j}번째와 ${j+1}번째 사이에서 가장 크게 뛴다. 원자가 전자 ${j}개, ${j<3?j:j+10}족이다.`]},'파란 점은 원자가 전자, 보라색 점은 안쪽 주껍질의 전자다.')};

V.gas=()=>tog([['a','P–V'],['b','P–1/V'],['c','V–T (K)'],['d','V–T (°C)']],k=>({
 a:[plot({x:[0,10],y:[0,10],xl:'V',yl:'P',cv:[{f:v=>9/v,r:[.95,9.6]},{f:v=>16/v,r:[1.7,9.6],c:P}],post:(X,Y)=>T(X(2.1),Y(2.6),'낮은 온도',{s:12,f:B,a:'end'})+T(X(5.6),Y(3.9),'높은 온도',{s:12,f:P,a:'start'})}),'온도가 일정하면 PV가 일정하다. 반비례 곡선이다.'],
 b:[plot({x:[0,10],y:[0,10],xl:'1/V',yl:'P',cv:[{p:[[0,0],[9.5,8.6]]}]}),'P는 1/V에 비례한다. 원점을 지나는 직선이다.'],
 c:[plot({x:[0,500],y:[0,10],xt:[0,100,200,300,400,500],xl:'T / K',yl:'V',cv:[{p:[[110,2.0],[480,8.73]]},{p:[[0,0],[110,2]],d:'6 5'}]}),'V는 절대 온도에 비례한다. 연장하면 원점을 지난다.'],
 d:[plot({x:[-300,200],y:[0,10],xt:[-273,-200,-100,0,100,200],xl:'T / °C',yl:'V',cv:[{p:[[-163,2.0],[200,8.6]]},{p:[[-273,0],[-163,2]],d:'6 5'}]}),'−273 °C에서 V = 0으로 만난다. 섭씨온도에는 비례하지 않는다.']}[k]),'점선은 외삽한 부분이다. 실제 기체는 그 전에 액체가 된다.','그래프 선택');

const hump=(a,p,z,c,d)=>{return `<path d="M60 ${a}H104C140 ${a} 150 ${p} 185 ${p}S232 ${z} 268 ${z}H330" fill="none" stroke="${c||B}" stroke-width="2.6" ${d?`stroke-dasharray="${d}"`:''}/>`};
const axes=(w=360,h=250)=>L(40,14,40,h-30,{c:S,w:1.4})+L(40,h-30,w-12,h-30,{c:S,w:1.4})+T(200,h-8,'반응 진행',{s:13,f:S})+`<text transform="translate(20 ${h/2-10}) rotate(-90)" text-anchor="middle" font-size="13" fill="${S}">퍼텐셜 에너지</text>`;
V.eprof=()=>tog([['x','발열'],['n','흡열']],k=>{const ex=k=='x',a=ex?118:182,z=ex?182:118,p=44,[d1,,m1]=arrow(P),[d2,e2]=arrow(N);
 return [svg(360,250,d1+d2+axes()+hump(a,p,z)+T(66,a+20,'반응물',{s:13,w:700})+T(306,ex?z+20:z-10,'생성물',{s:13,w:700})+L(104,a,300,a,{c:S,w:1.2,d:'4 4'})+L(88,p,184,p,{c:S,w:1.2,d:'4 4'})+L(92,a-2,92,p+2,{c:P,m:m1})+T(84,(a+p)/2+4,'E<tspan dy="4" font-size="10">a</tspan>',{s:15,w:700,f:P,a:'end'})+L(284,a,284,z+(ex?-3:3),{c:N,m:e2})+T(292,(a+z)/2+5,'ΔH '+(ex?'&lt; 0':'&gt; 0'),{s:14,w:700,f:N,a:'start'})+T(186,p-10,'전이 상태',{s:13}),'에너지 그림'),ex?'생성물이 더 안정하다. 역반응의 활성화 에너지가 정반응보다 크다.':'반응물이 더 안정하다. 역반응의 활성화 에너지가 정반응보다 작다.']});

V.cat=()=>{const [d1,,m1]=arrow(B),[d2,,m2]=arrow(G),q=x=>({c:x,w:1.1,d:'4 4'});return fig(svg(400,250,d1+d2+axes(400)+hump(118,36,180)+hump(118,76,180,G,'7 5')+L(104,118,382,118,q(S))+L(188,36,288,36,q(B))+L(188,76,346,76,q(G))+L(282,116,282,38,{c:B,m:m1})+L(340,116,340,78,{c:G,m:m2})+T(276,62,'촉매 없음',{s:12.5,f:B,a:'end',w:700})+T(388,70,'촉매 있음',{s:12.5,f:G,a:'end',w:700})+T(290,102,'E<tspan dy="4" font-size="10">a</tspan>',{s:15,f:B,a:'start',w:700})+T(348,102,'E<tspan dy="4" font-size="10">a</tspan>',{s:15,f:G,a:'start',w:700})+T(74,138,'반응물',{s:13,w:700})+T(300,200,'생성물',{s:13,w:700}),'촉매의 에너지 그림'),'촉매는 활성화 에너지가 낮은 다른 경로를 만든다. 반응물과 생성물의 높이는 같으므로 ΔH는 변하지 않는다.')};

V.cool=()=>fig(plot({x:[0,10],y:[20,30],xt:[0,2,4,6,8,10],yt:[20,22,24,26,28,30],xl:'시간 / 분',yl:'온도 / °C',al:'냉각 보정 그래프',cv:[{p:[[0,21],[3,21]]},{p:[[3,21],[3.5,25.4],[4,26.9],[4.6,27.15]],c:B},{p:[[4.6,27.15],[10,25.35]]},{p:[[3,27.68],[4.6,27.15]],c:P,d:'6 5'}],post:(X,Y)=>{const [d,,m]=arrow(P);return d+L(X(3),Y(21.1),X(3),Y(27.6),{c:P,m})+T(X(2.8),Y(24.4),'ΔT',{a:'end',w:700,f:P,s:15})+T(X(3.1),Y(28.5),'연장한 최고 온도',{a:'start',s:13,f:P,w:700})+T(X(7.6),Y(26.8),'냉각 구간',{s:13,f:S})+T(X(1.4),Y(21.5),'섞기 전',{s:13,f:S})}}),'3분에 두 용액을 섞었다. 냉각 직선을 섞은 시각까지 연장하면 열 손실이 없을 때의 최고 온도를 추정할 수 있다.');

V.hess=()=>{const [d,e]=arrow(B),[d2,e2]=arrow(P);return fig(svg(360,200,d+d2+T(84,44,'C(s) + O₂(g)',{w:600})+T(290,44,'CO(g) + ½O₂(g)',{w:600})+T(180,180,'CO₂(g)',{w:600})+L(142,39,220,39,{c:P,w:2.2,m:e2})+T(180,26,'ΔH = ?',{f:P,w:700})+L(88,56,158,160,{c:B,w:2.2,m:e})+T(104,116,'−394',{a:'end',f:B,w:700})+L(280,56,204,160,{c:B,w:2.2,m:e})+T(262,116,'−283',{a:'start',f:B,w:700}),'헤스 순환'),'화살표를 거슬러 가면 부호가 바뀐다. ΔH = −394 − (−283) = −111 kJ mol⁻¹.')};

V.bh=()=>{const lv=[[0,'Na(s) + ½Cl₂(g)'],[107,'Na(g) + ½Cl₂(g)'],[228,'Na(g) + Cl(g)'],[724,'Na⁺(g) + e⁻ + Cl(g)'],[375,'Na⁺(g) + Cl⁻(g)'],[-411,'NaCl(s)']],Y=v=>18+(740-v)/1160*330,[d,e]=arrow(B),[d2,e2]=arrow(N),[d3,e3]=arrow(P);let s=d+d2+d3;
 const ln=(x1,x2,v)=>L(x1,Y(v),x2,Y(v),{w:2});s+=ln(20,232,0)+ln(20,232,107)+ln(20,232,228)+ln(20,400,724)+ln(250,400,375)+ln(20,400,-411);
 s+=T(28,Y(0)+17,lv[0][1],{a:'start',s:13})+T(28,Y(107)-6,lv[1][1],{a:'start',s:13})+T(28,Y(228)-6,lv[2][1],{a:'start',s:13})+T(28,Y(724)+17,lv[3][1],{a:'start',s:13})+T(258,Y(375)-7,lv[4][1],{a:'start',s:13})+T(28,Y(-411)-7,lv[5][1],{a:'start',s:13,w:700});
 s+=L(170,Y(0),170,Y(107)+2,{c:B,m:e})+T(178,Y(53)+5,'+107',{a:'start',s:13,f:B,w:700})+L(170,Y(107),170,Y(228)+2,{c:B,m:e})+T(178,Y(167)+5,'+121',{a:'start',s:13,f:B,w:700})+L(170,Y(228),170,Y(724)+2,{c:B,m:e})+T(178,Y(480)+5,'+496',{a:'start',s:13,f:B,w:700});
 s+=L(385,Y(724),385,Y(375)-3,{c:N,m:e2})+T(377,Y(550)+5,'−349',{a:'end',s:13,f:N,w:700})+L(110,Y(0)+24,110,Y(-411)-3,{c:N,m:e2})+T(118,Y(-240)+5,'생성 −411',{a:'start',s:13,f:N,w:700})+L(330,Y(-411),330,Y(375)+2,{c:P,w:2.6,m:e3})+T(322,Y(-30)+5,'격자 +786',{a:'end',s:14,f:P,w:700});
 return fig(svg(420,366,s,'염화 나트륨의 보른 하버 순환'),'위로 가는 화살표는 흡열, 아래로 가는 화살표는 발열이다. 단위 kJ mol⁻¹, 높이는 실제 비율이다.')};

V.gibbs=()=>tog([['a','ΔH −, ΔS +'],['b','ΔH +, ΔS +'],['c','ΔH −, ΔS −'],['d','ΔH +, ΔS −']],k=>{const [h,m,t]={a:[-3,-.6,'모든 온도에서 ΔG < 0이다. 항상 자발적이다.'],b:[4,-.8,'온도가 높을 때만 ΔG < 0이다.'],c:[-4,.8,'온도가 낮을 때만 ΔG < 0이다.'],d:[3,.6,'모든 온도에서 ΔG > 0이다. 항상 비자발적이다.']}[k];return [plot({x:[0,10],y:[-10,10],yt:[[0,'0']],xl:'T / K',yl:'ΔG',pre:(X,Y)=>`<rect x="${X(0)}" y="${Y(0)}" width="${X(10)-X(0)}" height="${Y(-10)-Y(0)}" fill="var(--wash-ok)"/>`,cv:[{p:[[0,h],[9.6,h+m*9.6]]}],post:(X,Y)=>T(X(.3),Y(-9.2),'자발적 (ΔG &lt; 0)',{a:'start',s:13,f:G,w:700})+T(X(.3),Y(h)+(h>0?-10:22),'절편 = ΔH',{a:'start',s:13})+(k=='b'||k=='c'?C(X(5),Y(0),5,P)+T(X(5),Y(0)-12,'T = ΔH/ΔS',{s:13,f:P,w:700}):'')}),t]},'기울기는 −ΔS이다. ΔS가 양수면 직선이 내려간다.','부호 조합');

V.rate=()=>slide({n:'시각',min:0,max:100,st:5,v:20},t=>{const f=x=>.5*Math.exp(-.025*x),m=-.0125*Math.exp(-.025*t),a=Math.max(0,t-28),z=Math.min(120,t+28);return [plot({x:[0,120],y:[0,.6],xt:[0,20,40,60,80,100,120],yt:[0,.2,.4,.6],xl:'시간 / s',yl:'농도 / mol dm⁻³',cv:[{f},{p:[[a,f(t)+m*(a-t)],[z,f(t)+m*(z-t)]],c:P,w:2.6}],post:(X,Y)=>C(X(t),Y(f(t)),5,P)}),`t = ${t} s에서 접선의 기울기 ${(m*1e3).toFixed(1).replace('-','−')} × 10⁻³, 속도 ${(-m*1e3).toFixed(1)} × 10⁻³ mol dm⁻³ s⁻¹`]},'반응물의 농도–시간 곡선(가상의 반응). 속도는 접선 기울기의 크기이며 시간이 지날수록 작아진다.');

V.mb=()=>({html:`<figure class="vis"><div class="ctl"><label class="ck"><input type="checkbox" data-t> 온도 올리기</label><label class="ck"><input type="checkbox" data-c> 촉매 넣기</label></div><div class="slot"></div><p class="read" aria-live="polite"></p><figcaption>회색 점선은 처음 온도의 분포다. 두 곡선 아래의 넓이는 같다.</figcaption></figure>`,
 init(el){const t=el.querySelector('[data-t]'),c=el.querySelector('[data-c]'),f=k=>e=>2*Math.sqrt(e/Math.PI)*k**-1.5*Math.exp(-e/k),fr=(k,a)=>{let s=0;for(let e=a;e<60;e+=.01)s+=f(k)(e+.005)*.01;return s};const go=()=>{const k=t.checked?1.5:1,a=c.checked?3:4.5;
 el.querySelector('.slot').innerHTML=plot({x:[0,9],y:[0,.55],xl:'운동 에너지',yl:'입자의 비율',pre:(X,Y)=>{let p=`${X(a)},${Y(0)}`;for(let e=a;e<=9.001;e+=.1)p+=` ${X(e).toFixed(1)},${Y(f(k)(e)).toFixed(1)}`;return `<polygon points="${p} ${X(9)},${Y(0)}" fill="${P}" fill-opacity=".35"/>`},cv:(t.checked?[{f:f(1),c:S,d:'5 5',w:1.8,n:500}]:[]).concat([{f:f(k),n:500}]),post:(X,Y)=>L(X(a),Y(0),X(a),Y(.36),{c:P,d:'5 4'})+T(X(a),Y(.38),'E<tspan dy="4" font-size="10">a</tspan>',{w:700,f:P,s:15})});
 el.querySelector('.read').textContent=`활성화 에너지 이상인 입자(보라색): ${(fr(k,a)*100).toFixed(1)}%`};t.onchange=c.onchange=go;go()}});

V.order=()=>tog([['0','0차'],['1','1차'],['2','2차']],k=>{const f={0:t=>1-t/8,1:t=>Math.exp(-.35*t),2:t=>1/(1+.55*t)}[k],g={0:()=>.55,1:c=>.9*c,2:c=>.9*c*c}[k],o={w:300,h:220,l:40,b:40};
 return [`<div class="vgrid n2"><div class="vcell">${plot({...o,x:[0,8],y:[0,1.08],xl:'시간',yl:'농도',cv:[{f,r:[0,7.8]}],post:(X,Y)=>{const H={0:[4],1:[1.98,3.96,5.94],2:[1.818,5.45]}[k];let y=1;return H.map(h=>{y/=2;return L(X(0),Y(y),X(h),Y(y),{c:P,w:1.1,d:'3 3'})+L(X(h),Y(y),X(h),Y(0),{c:P,w:1.1,d:'3 3'})}).join('')}})}</div><div class="vcell">${plot({...o,x:[0,1.05],y:[0,1],xl:'농도',yl:'속도',cv:[{f:g,r:[0,1],c:P}]})}</div></div>`,{0:'농도–시간은 직선, 속도–농도는 수평선이다.',1:'반감기가 일정하다. 속도–농도는 원점을 지나는 직선이다.',2:'반감기가 점점 길어진다. 속도–농도는 위로 휘는 곡선이다.'}[k]]},'점선은 농도가 절반이 될 때마다의 시각이다.','차수 선택');

V.arr=()=>fig(plot({x:[2.8,3.5],y:[-9,1],xt:[2.8,3.0,3.2,3.4].map(v=>[v,v.toFixed(1)]),yt:[-8,-6,-4,-2,0],xl:'1/T / 10⁻³ K⁻¹',yl:'ln k',al:'아레니우스 그래프',cv:[{p:[[2.85,-.6],[3.45,-7.8]]},{p:[[3,-2.4],[3.3,-2.4],[3.3,-6]],c:P,d:'5 4',w:1.8}],post:(X,Y)=>[2.85,3,3.15,3.3,3.45].map(v=>C(X(v),Y(-.6-12*(v-2.85)),4.5,B)).join('')+T(X(3.15),Y(-2.4)-8,'0.30 × 10⁻³',{s:12.5,f:P,w:700})+T(X(3.3)+8,Y(-4.2),'−3.6',{s:12.5,f:P,w:700,a:'start'})}),'기울기 = −3.6 ÷ (0.30 × 10⁻³) = −1.2 × 10⁴ K = −Eₐ/R. 그래프의 가로축이 1/T이므로 왼쪽이 높은 온도다.');

V.eq=()=>tog([['c','농도–시간'],['r','속도–시간']],k=>[plot({x:[0,10],y:[0,1],xl:'시간',yl:k=='c'?'농도':'속도',cv:k=='c'?[{f:t=>.35+.55*Math.exp(-.8*t)},{f:t=>.6*(1-Math.exp(-.8*t)),c:P}]:[{f:t=>.4+.5*Math.exp(-.8*t)},{f:t=>.4*(1-Math.exp(-.8*t)),c:P}],post:(X,Y)=>L(X(5.6),Y(0),X(5.6),Y(.97),{c:S,d:'4 4',w:1.3})+T(X(5.8),Y(.93),'여기부터 평형',{a:'start',s:13,f:S})+(k=='c'?T(X(8.6),Y(.6)-9,'생성물',{s:13,f:P,w:700})+T(X(8.6),Y(.35)+19,'반응물',{s:13,f:B,w:700}):T(X(1.6),Y(.68),'정반응',{s:13,f:B,w:700,a:'start'})+T(X(1.6),Y(.18),'역반응',{s:13,f:P,w:700,a:'start'}))}),k=='c'?'농도가 일정해진다. 두 농도가 같을 필요는 없다.':'두 속도가 같아지지만 0이 되지는 않는다.']);

V.qk=()=>slide({n:'B의 비율',min:5,max:97,v:30},p=>{const x=p/100,q=x/(1-x),K=4,X=v=>190+Math.log10(v/K)*95,[d,e]=arrow(P),near=Math.abs(q/K-1)<.03;return [svg(380,150,d+L(30,84,350,84,{c:S,w:2})+[.1,1,10,100].map(v=>v<=150&&X(v)>28&&X(v)<352?L(X(v),79,X(v),89,{c:S})+T(X(v),106,String(v),{s:12,f:S}):'').join('')+L(X(K),58,X(K),110,{c:G,w:2.6})+T(X(K),128,'K = 4.0',{w:700,f:G})+C(Math.max(32,Math.min(348,X(q))),84,7,P)+T(Math.max(46,Math.min(334,X(q))),near?50:66,'Q',{w:700,f:P,s:16})+(near?'':q<K?L(X(q)+14,36,X(K)-6,36,{c:P,w:2.4,m:e}):L(Math.min(348,X(q))-14,36,X(K)+6,36,{c:P,w:2.4,m:e})),'반응 지수와 평형 상수'),`[A] ${f1(1-x,2)}, [B] ${f1(x,2)} → Q = ${q<10?q.toFixed(2):q.toFixed(1)}. `+(near?'Q = K, 평형이다.':q<K?'Q < K, 정반응 쪽으로 진행한다.':'Q > K, 역반응 쪽으로 진행한다.')]},'A ⇌ B, K = 4.0인 반응. 슬라이더로 혼합물의 조성을 바꿔 본다. 눈금은 로그다.');

V.ph=()=>slide({n:'pH',min:0,max:14,st:.5,v:3},p=>{const X=v=>30+v*23;let s='';for(let i=0;i<14;i++)s+=`<rect x="${X(i)}" y="40" width="23.5" height="26" fill="${i<7?N:B}" fill-opacity="${(.12+.09*Math.abs(i-6.5)).toFixed(2)}"/>`;for(let i=0;i<=14;i+=2)s+=T(X(i),84,String(i),{s:12,f:S});s+=T(X(3),32,'산성',{s:13,f:N,w:700})+T(X(7),32,'중성',{s:13})+T(X(11),32,'염기성',{s:13,f:B,w:700})+`<path d="M${X(p)} 40v26" stroke="var(--ink)" stroke-width="4"/><path d="M${X(p)} 88l-7 13h14z" fill="var(--ink)"/>`;
 return [svg(380,104,s,'pH 척도'),`[H⁺] = ${sci(10**-p)}, [OH⁻] = ${sci(10**(p-14))} mol dm⁻³`]},'298 K 기준이다. 어느 pH에서나 두 농도의 곱은 1.0 × 10⁻¹⁴이다.');

/* 적정 곡선: 전하 균형을 풀어 계산 */
const KA=1.74e-5,KB=1.78e-5,KW=1e-14;
function pH(sa,sb,v){const Vt=25+v,a=2.5/Vt,b=.1*v/Vt;let lo=0,hi=14;const f=p=>{const h=10**-p,o=KW/h;return h+(sb?b:b*h/(h+KW/KB))-o-(sa?a:a*KA/(KA+h))};for(let i=0;i<50;i++){const m=(lo+hi)/2;f(m)>0?lo=m:hi=m}return lo}
window.__pH=pH;
V.titr=hl=>{const dr=k=>{const sa=k[0]=='s',sb=k[1]=='s',pt=[];for(let v=0;v<=50;v+=(v>22&&v<28)?.05:.5)pt.push([v,pH(sa,sb,v)]);const e=pH(sa,sb,25),h=pH(sa,sb,12.5);
  return [plot({w:420,h:300,x:[0,50],y:[0,14],xt:[0,12.5,25,37.5,50],yt:[0,2,4,6,7,8,10,12,14],xl:'넣은 염기 / cm³ (모두 0.100 mol dm⁻³)',yl:'pH',al:'적정 곡선',pre:(X,Y)=>hl?`<rect x="${X(0)}" y="${Y(4.4)}" width="${X(50)-X(0)}" height="${Y(3.1)-Y(4.4)}" fill="${N}" fill-opacity=".13"/><rect x="${X(0)}" y="${Y(10)}" width="${X(50)-X(0)}" height="${Y(8.3)-Y(10)}" fill="${P}" fill-opacity=".14"/>`+T(X(49.4),Y(3.75)+4,'메틸 오렌지',{a:'end',s:12,f:N})+T(X(.6),Y(9.15)+4,'페놀프탈레인',{a:'start',s:12,f:P}):'',cv:[{p:pt}],post:(X,Y)=>C(X(25),Y(e),5.5,P)+T(X(25)+11,Y(e)+(sa&&!sb?16:5),'당량점 '+e.toFixed(1),{a:'start',s:13,f:P,w:700})+(hl&&!sa&&sb?C(X(12.5),Y(h),5,G)+T(X(12.5),Y(h)+21,'반당량점 '+h.toFixed(2)+' = pK<tspan dy="4" font-size="10">a</tspan>',{s:12.5,f:G,w:700}):'')}),
  {ss:'급변 구간이 길어 대부분의 지시약을 쓸 수 있다.',ws:'당량점이 7보다 크다. 페놀프탈레인이 알맞다.',sw:'당량점이 7보다 작다. 메틸 오렌지가 알맞다.',ww:'급변 구간이 거의 없어 알맞은 지시약이 없다.'}[k]]};
 if(!hl){const [s]=dr('ss');return fig(s,'0.100 mol dm⁻³ HCl 25.0 cm³에 같은 농도의 NaOH를 넣을 때를 계산한 곡선이다. 당량점은 25.0 cm³, pH 7.0이다.')}
 return tog([['ss','강산 + 강염기'],['ws','약산 + 강염기'],['sw','강산 + 약염기'],['ww','약산 + 약염기']],dr,'산 25.0 cm³에 염기를 넣을 때를 계산한 곡선이다. 약산은 에탄산(pKₐ 4.76), 약염기는 암모니아(pK<sub>b</sub> 4.75)이다. 색 띠는 지시약의 변색 범위다.','산과 염기의 조합')};

/* 전지 */
const beaker=(x,y,w,h,f)=>`<path d="M${x} ${y}V${y+h}H${x+w}V${y}" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="${x+1}" y="${y+22}" width="${w-2}" height="${h-23}" fill="${f}"/>`;
V.cell=()=>{const [d,e]=arrow(B),[d2,e2]=arrow(P),[d3,e3]=arrow(N);return fig(svg(420,290,d+d2+d3+beaker(24,130,150,122,'var(--wash-hl)')+beaker(246,130,150,122,'var(--wash-sl)')+R(70,84,20,130,S)+R(330,84,20,130,N)+`<path d="M136 196V112Q136 98 150 98H270Q284 98 284 112V196" fill="none" stroke="var(--line)" stroke-width="15"/>`
 +L(80,84,80,36,{w:2})+L(80,36,184,36,{w:2})+L(236,36,340,36,{w:2})+L(340,36,340,84,{w:2})+C(210,36,24,'var(--card)','var(--ink)')+T(210,42,'V',{w:700,s:17})+L(104,22,164,22,{c:B,w:2.4,m:e})+T(134,15,'e⁻',{f:B,w:700})+L(256,22,316,22,{c:B,w:2.4,m:e})+T(286,15,'e⁻',{f:B,w:700})
 +T(66,80,'−',{s:20,w:700,a:'end'})+T(358,78,'+',{s:18,w:700,a:'start'})+T(62,110,'Zn',{w:700,a:'end'})+T(358,110,'Cu',{w:700,a:'start'})+T(210,103,'염다리 KNO₃',{s:12.5,w:600})
 +L(190,128,150,128,{c:P,m:e2})+T(196,133,'NO₃⁻',{a:'start',s:12.5,f:P,w:700})+L(222,152,270,152,{c:N,m:e3})+T(216,157,'K⁺',{a:'end',s:12.5,f:N,w:700})+T(104,238,'Zn²⁺, SO₄²⁻',{s:12.5})+T(318,238,'Cu²⁺, SO₄²⁻',{s:12.5})+T(99,274,'산화: Zn → Zn²⁺ + 2e⁻',{s:13,w:700})+T(321,274,'환원: Cu²⁺ + 2e⁻ → Cu',{s:13,w:700}),'아연 구리 볼타 전지'),'왼쪽이 산화 전극, 오른쪽이 환원 전극이다. 아연은 녹아 가벼워지고 구리에는 구리가 석출되어 무거워진다.')};
V.elys=()=>{const [d,e]=arrow(B),[d2,e2]=arrow(N),[d3,e3]=arrow(P);return fig(svg(420,280,d+d2+d3+beaker(90,110,240,126,'var(--wash-no)')+R(140,66,18,134,S)+R(262,66,18,134,S)+L(149,66,149,28,{w:2})+L(149,28,196,28,{w:2})+L(224,28,271,28,{w:2})+L(271,28,271,66,{w:2})+L(196,18,196,38,{w:4})+L(204,8,204,48,{w:2})+L(216,18,216,38,{w:4})+L(224,8,224,48,{w:2})
 +L(188,56,158,56,{c:B,w:2.2,m:e})+T(186,72,'e⁻',{f:B,w:700,s:13})+L(262,56,232,56,{c:B,w:2.2,m:e})+T(236,72,'e⁻',{f:B,w:700,s:13})+T(132,62,'−',{s:20,w:700,a:'end'})+T(290,60,'+',{s:18,w:700,a:'start'})
 +T(208,150,'Pb²⁺',{s:14,w:700,f:N})+L(190,158,164,158,{c:N,m:e2})+T(212,186,'Br⁻',{s:14,w:700,f:P})+L(228,190,256,190,{c:P,m:e3})+T(210,226,'용융 PbBr₂',{s:13})
 +T(84,96,'환원 전극',{s:13,w:700,a:'end'})+T(336,96,'산화 전극',{s:13,w:700,a:'start'})+T(116,266,'Pb²⁺ + 2e⁻ → Pb',{s:13,w:700})+T(306,266,'2Br⁻ → Br₂ + 2e⁻',{s:13,w:700}),'용융 브로민화 납의 전기 분해'),'전원이 전자를 (−)극으로 밀어 넣는다. 양이온은 (−)극에서 환원되고 음이온은 (+)극에서 산화된다.')};
V.fuel=()=>tog([['a','산성 (H⁺ 이동)'],['b','염기성 (OH⁻ 이동)']],k=>{const ac=k=='a',[d,e]=arrow(B),[d2,e2]=arrow(ac?N:P),[d3,e3]=arrow(S);return [svg(420,240,d+d2+d3+R(130,70,24,130,'var(--line)')+R(266,70,24,130,'var(--line)')+R(154,70,112,130,ac?'var(--wash-no)':'var(--wash-hl)')+T(210,92,'전해질',{s:13,f:S})+L(142,70,142,28,{w:2})+L(142,28,186,28,{w:2})+L(234,28,278,28,{w:2})+L(278,28,278,70,{w:2})+R(186,14,48,28,'var(--card)','var(--ink)',4)+T(210,33,'전구',{s:13})+L(150,52,196,52,{c:B,w:2.2,m:e})+T(212,57,'e⁻',{f:B,w:700})+L(226,52,268,52,{c:B,w:2.2,m:e})
 +(ac?L(172,136,248,136,{c:N,w:2.6,m:e2})+T(210,126,'H⁺',{w:700,f:N,s:16}):L(248,136,172,136,{c:P,w:2.6,m:e2})+T(210,126,'OH⁻',{w:700,f:P,s:16}))
 +L(70,96,124,96,{c:S,m:e3})+T(46,101,'H₂',{w:700})+L(350,96,296,96,{c:S,m:e3})+T(374,101,'O₂',{w:700})+(ac?L(296,176,350,176,{c:S,m:e3})+T(376,181,'H₂O',{w:700}):L(124,176,70,176,{c:S,m:e3})+T(44,181,'H₂O',{w:700}))+T(118,226,'산화 전극 (−)',{s:13,w:700})+T(302,226,'환원 전극 (+)',{s:13,w:700}),'수소 연료 전지'),ac?'물이 환원 전극에서 생긴다.':'물이 산화 전극에서 생긴다.']},'두 경우 모두 전자는 외부 회로를 따라 산화 전극에서 환원 전극으로 흐른다.','전해질 선택');
})();
