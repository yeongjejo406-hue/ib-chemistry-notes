/* 도식. 모두 현재 색 변수(CSS)를 사용한다. */
(function(){
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||14}" fill="${o.f||'var(--ink)'}" font-weight="${o.w||500}">${t}</text>`;
const L=(a,b,c,d,o={})=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${o.c||'var(--ink)'}" stroke-width="${o.w||1.8}" ${o.d?`stroke-dasharray="${o.d}"`:''} stroke-linecap="round"/>`;
const W=(x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),nx=-dy/l*4,ny=dx/l*4;return `<polygon points="${x1},${y1} ${x2+nx},${y2+ny} ${x2-nx},${y2-ny}" fill="var(--ink)"/>`};
const D=(x1,y1,x2,y2)=>{let s='';const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy);for(let i=1;i<=5;i++){const t=i/5,w=4*t,nx=-dy/l*w,ny=dx/l*w,x=x1+dx*t,y=y1+dy*t;s+=L(x+nx,y+ny,x-nx,y-ny,{w:1.4})}return s};
const LP=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="8" ry="14" fill="var(--wash-sl)" stroke="var(--sl)"/><circle cx="-3" cy="0" r="1.9" fill="var(--sl)"/><circle cx="3" cy="0" r="1.9" fill="var(--sl)"/></g>`;
const svg=(w,h,s,l)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l||''}">${s}</svg>`;
let aid=0;
const defs=()=>{const id='ar'+(++aid);return [id,`<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--no)"/></marker></defs>`]};
const curl=(id,d)=>`<path d="${d}" fill="none" stroke="var(--no)" stroke-width="2" marker-end="url(#${id})"/>`;
const fig=(items,note)=>`<figure class="vis"><div class="vgrid n${items.length}">${items.map(([s,c])=>`<div class="vcell">${s}<div class="vcap">${c}</div></div>`).join('')}</div>${note?`<figcaption>${note}</figcaption>`:''}</figure>`;

const V={};
V.vsepr=()=>fig([
 [svg(130,110,L(35,53,55,53)+L(35,59,55,59)+L(75,53,95,53)+L(75,59,95,59)+T(65,61,'C')+T(24,61,'O')+T(106,61,'O'),'CO2 직선형'),'직선형 180°'],
 [svg(130,110,L(65,48,65,26)+L(57,64,37,78)+L(73,64,93,78)+T(65,61,'B')+T(65,20,'F')+T(28,88,'F')+T(102,88,'F'),'BF3 평면 삼각형'),'평면 삼각형 120°'],
 [svg(130,110,L(65,46,65,26)+L(56,60,34,72)+W(69,63,82,86)+D(73,59,96,66)+T(65,60,'C')+T(65,20,'H')+T(25,80,'H')+T(87,101,'H')+T(106,72,'H'),'CH4 사면체'),'사면체 109.5°'],
 [svg(130,110,LP(65,30,0)+L(56,62,34,76)+W(67,66,72,88)+D(74,62,96,74)+T(65,63,'N')+T(25,84,'H')+T(74,103,'H')+T(105,80,'H'),'NH3 삼각뿔'),'삼각뿔 107°'],
 [svg(130,110,LP(48,32,-35)+LP(82,32,35)+L(57,64,38,82)+L(73,64,92,82)+T(65,63,'O')+T(30,95,'H')+T(100,95,'H'),'H2O 굽은형'),'굽은형 104.5°']],
 '파란 타원은 비공유 전자쌍, 채운 쐐기는 앞쪽, 점선 쐐기는 뒤쪽을 향하는 결합이다.');
V.oct=()=>fig([
 [svg(130,120,L(65,50,65,24)+L(65,68,65,94)+L(56,59,28,59)+W(72,63,96,78)+D(72,55,96,42)+T(65,64,'P')+T(65,19,'Cl',{s:12})+T(65,108,'Cl',{s:12})+T(18,63,'Cl',{s:12})+T(105,88,'Cl',{s:12})+T(105,40,'Cl',{s:12}),'PCl5'),'삼각쌍뿔'],
 [svg(130,120,L(65,50,65,24)+L(65,68,65,94)+LP(38,59,90)+W(72,63,96,78)+D(72,55,96,42)+T(65,64,'S')+T(65,19,'F',{s:12})+T(65,108,'F',{s:12})+T(105,88,'F',{s:12})+T(105,40,'F',{s:12}),'SF4'),'시소형'],
 [svg(130,120,L(65,50,65,24)+L(65,68,65,94)+LP(84,40,50)+LP(84,78,130)+L(54,59,28,59)+T(65,64,'Cl')+T(65,19,'F',{s:12})+T(65,108,'F',{s:12})+T(19,63,'F',{s:12}),'ClF3'),'T자형'],
 [svg(130,120,L(65,50,65,24)+L(65,68,65,94)+W(57,63,32,76)+W(73,63,98,76)+D(57,55,34,44)+D(73,55,96,44)+T(65,64,'S')+T(65,19,'F',{s:12})+T(65,108,'F',{s:12})+T(24,86,'F',{s:12})+T(106,86,'F',{s:12})+T(26,42,'F',{s:12})+T(104,42,'F',{s:12}),'SF6'),'팔면체'],
 [svg(130,120,LP(65,30,0)+LP(65,90,0)+W(54,63,30,76)+W(76,63,100,76)+D(54,55,32,44)+D(76,55,98,44)+T(65,64,'Xe')+T(22,86,'F',{s:12})+T(108,86,'F',{s:12})+T(24,42,'F',{s:12})+T(106,42,'F',{s:12}),'XeF4'),'평면 사각형']]);
V.sigpi=()=>fig([
 [svg(200,122,L(10,55,190,55,{c:'var(--soft)',w:1,d:'4 4'})+'<ellipse cx="82" cy="55" rx="34" ry="20" fill="var(--wash-sl)" stroke="var(--sl)" stroke-width="1.6"/><ellipse cx="118" cy="55" rx="34" ry="20" fill="var(--wash-sl)" fill-opacity=".7" stroke="var(--sl)" stroke-width="1.6"/><circle cx="62" cy="55" r="4" fill="var(--ink)"/><circle cx="138" cy="55" r="4" fill="var(--ink)"/>'+T(100,114,'결합축에 전자 밀도가 모인다',{s:12,f:'var(--soft)'}),'시그마 결합'),'σ 결합: 정면 겹침'],
 [svg(200,122,L(10,50,190,50,{c:'var(--soft)',w:1,d:'4 4'})+[62,138].map(x=>`<ellipse cx="${x}" cy="28" rx="15" ry="20" fill="var(--wash-hl)" stroke="var(--hl)" stroke-width="1.6"/><ellipse cx="${x}" cy="72" rx="15" ry="20" fill="var(--wash-hl)" stroke="var(--hl)" stroke-width="1.6"/><circle cx="${x}" cy="50" r="4" fill="var(--ink)"/>`).join('')+'<path d="M76 20Q100 8 124 20M76 80Q100 92 124 80" fill="none" stroke="var(--hl)" stroke-width="2" stroke-dasharray="3 3"/>'+T(100,114,'축 위아래에 전자 밀도가 있다',{s:12,f:'var(--soft)'}),'파이 결합'),'π 결합: 옆 겹침']]);

/* 선 그래프 */
window.lineChart=function(c){const w=440,h=c.nx?300:270,l=56,r=12,t=18,b=c.nx?52:36,n0=c.nx,X=n0?v=>l+(v-c.xt[0])/(c.xt[c.xt.length-1]-c.xt[0])*(w-l-r-14)+4:i=>l+20+i*((w-l-r-40)/(c.x.length-1)),Y=v=>t+(c.max-v)/(c.max-c.min)*(h-t-b),xs=n0||c.y.map((_,i)=>i);
 let s='';const n=4;for(let i=0;i<=n;i++){const v=c.min+(c.max-c.min)*i/n;s+=L(l,Y(v),w-r,Y(v),{c:'var(--line)',w:1})+T(l-8,Y(v)+4,(Number.isInteger(v)?String(v):v.toFixed(1)).replace('-','−'),{a:'end',s:12,f:'var(--soft)'})}
 const ln=(a,z)=>`<polyline points="${c.y.slice(a,z).map((v,i)=>X(xs[a+i]).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}" fill="none" stroke="var(--sl)" stroke-width="2.4"/>`;s+=c.gap?ln(0,c.gap)+ln(c.gap):ln(0);
 c.y.forEach((v,i)=>{const hot=(c.hot||[]).includes(i),up=i==0||c.y[i-1]<=v;s+=`<circle cx="${X(xs[i])}" cy="${Y(v)}" r="${c.nolab?3.5:5}" fill="${hot?'var(--hl)':'var(--sl)'}"/>`+(c.nolab?'':T(X(xs[i]),Y(v)+(up||n0?-11:20),String(v).replace('-','−'),{s:12,w:600,f:hot?'var(--hl)':'var(--ink)'}))+(n0?'':T(X(i),h-14,c.x[i],{s:14,w:600}))});
 if(n0)s+=c.xt.map(v=>T(X(v),h-32,String(v),{s:13,w:600})).join('')+T((l+w)/2,h-8,c.xl,{s:13,f:'var(--soft)'});
 s+=`<text transform="translate(14 ${h/2-10}) rotate(-90)" text-anchor="middle" font-size="12" fill="var(--soft)">${c.yl}</text>`;
 return `<div class="chart">${svg(w,h,s,c.yl+' 그래프')}</div>`};
V.ie=(hl)=>{const d={2:{x:['Li','Be','B','C','N','O','F','Ne'],y:[520,900,801,1086,1402,1314,1681,2081],min:400,max:2200},3:{x:['Na','Mg','Al','Si','P','S','Cl','Ar'],y:[496,738,578,787,1012,1000,1251,1520],min:400,max:1600}};
 return {html:`<figure class="vis"><div class="seg" role="group" aria-label="주기 선택"><button data-p="2" aria-pressed="true">2주기</button><button data-p="3" aria-pressed="false">3주기</button></div><div class="slot"></div><figcaption>${hl?'보라색 점은 추세에서 떨어지는 13족과 16족이다.':'전체 추세는 증가다. 중간에 떨어지는 두 곳의 이유는 HL 내용이다.'}</figcaption></figure>`,
 init(el){const go=p=>{el.querySelector('.slot').innerHTML=lineChart(Object.assign({yl:'IE₁ / kJ mol⁻¹',hot:hl?[2,5]:[]},d[p]));el.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==p))};el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>go(b.dataset.p));go(2)}}};

/* 결합 삼각형 */
const EN={Cs:.8,K:.8,Rb:.8,Na:.9,Ba:.9,Li:1,Ca:1,Sr:1,Mg:1.3,Ti:1.5,Al:1.6,Mn:1.6,Be:1.6,Zn:1.7,Fe:1.8,Pb:1.8,Si:1.9,Cu:1.9,Ag:1.9,B:2,Sn:2,P:2.2,H:2.2,C:2.6,S:2.6,I:2.7,Br:3,N:3,Cl:3.2,O:3.4,F:4};
V.tri=()=>{const pts=[['Cs','Cs','m'],['Na','Na','m'],['Cu','Cu','m'],['Cu','Zn','m'],['Cs','F','i'],['Na','Cl','i'],['Mg','O','i'],['Sr','Br','i'],['Al','Br','c'],['Si','O','c'],['H','Cl','c'],['C','O','c'],['F','F','c'],['H','H','c']];
 const lab={CsCs:'',NaNa:'Cs, Na',CuCu:'Cu',CuZn:'CuZn',CsF:'CsF',NaCl:'NaCl',MgO:'MgO',SrBr:'SrBr₂',AlBr:'AlBr₃',SiO:'SiO₂',HCl:'HCl',CO:'CO₂',FF:'F₂',HH:'H₂'};
 const X=v=>50+(v-.8)/3.2*440,Y=v=>300-v/3.2*265,col={m:'var(--soft)',i:'var(--ok)',c:'var(--sl)'};
 const opt=s=>Object.keys(EN).sort((a,b)=>EN[a]-EN[b]).map(k=>`<option value="${k}" ${k==s?'selected':''}>${k} (${EN[k].toFixed(1)})</option>`).join('');
 return {html:`<figure class="vis"><div class="ctl"><label>원소 1 <select data-a>${opt('Na')}</select></label><label>원소 2 <select data-b>${opt('Cl')}</select></label></div><div class="slot"></div><p class="read" aria-live="polite"></p><figcaption>점의 색은 실제 물질의 주된 결합이다(초록 이온, 파랑 공유, 회색 금속). 내가 고른 조합이 어떤 점들과 가까운지 비교해 본다. 시험에서는 데이터 북의 구역 경계를 쓴다.</figcaption></figure>`,
 init(el){const A=el.querySelector('[data-a]'),B=el.querySelector('[data-b]');const go=()=>{const a=EN[A.value],b=EN[B.value],d=Math.abs(a-b),m=(a+b)/2;let s=`<polygon points="${X(.8)},${Y(0)} ${X(4)},${Y(0)} ${X(2.4)},${Y(3.2)}" fill="var(--wash-sl)" stroke="var(--sl)" stroke-width="1.5"/>`;
  s+=T(X(2.4)-14,30,'이온',{w:700,f:'var(--ok)',a:'end'})+T(X(.8)-4,Y(0)+22,'금속',{w:700,f:'var(--soft)',a:'start'})+T(X(4)+4,Y(0)+22,'공유',{w:700,f:'var(--sl)',a:'end'})+T(X(2.4),Y(0)+38,'평균 전기음성도',{s:12,f:'var(--soft)'})+`<text transform="translate(16 170) rotate(-90)" text-anchor="middle" font-size="12" fill="var(--soft)">전기음성도 차</text>`;
  [1,2,3].forEach(v=>s+=T(X(v),Y(0)+18,v,{s:11,f:'var(--soft)'}));[1,2,3].forEach(v=>s+=T(40,Y(v)+4,v,{s:11,f:'var(--soft)'}));
  pts.forEach(([p,q,k])=>{const x=X((EN[p]+EN[q])/2),y=Y(Math.abs(EN[p]-EN[q]));s+=`<circle cx="${x}" cy="${y}" r="4" fill="${col[k]}"/>`+T(x+7,y-5,lab[p+q],{s:11,a:'start',f:'var(--soft)'})});
  s+=`<circle cx="${X(m)}" cy="${Y(d)}" r="8" fill="none" stroke="var(--no)" stroke-width="3"/>`;
  el.querySelector('.slot').innerHTML=svg(520,342,s,'결합 삼각형');el.querySelector('.read').textContent=`${A.value}, ${B.value}: 차 ${d.toFixed(1)}, 평균 ${m.toFixed(2)}`};A.onchange=B.onchange=go;go()}}};

/* d 오비탈 갈라짐 */
V.dsplit=()=>{const L5=[['I⁻',700,'빨강','초록','#d22f2f','#2f9e4f'],['Cl⁻',640,'주황–빨강','청록','#e4572e','#1f9aa5'],['H₂O',600,'주황','파랑','#f0862b','#2d6fd2'],['NH₃',560,'노랑–연두','보라','#d6c62a','#7a4fc4'],['CN⁻',430,'보라','노랑','#7a4fc4','#e0c52a']];
 return {html:`<figure class="vis"><label class="rng">리간드 <input type="range" min="0" max="4" value="2" aria-label="리간드 선택"><b></b></label><div class="slot"></div><p class="read" aria-live="polite"></p><figcaption>리간드가 바뀔 때의 방향을 보여 주는 설명용 모형이다. 파장은 특정 착이온의 측정값이 아니다.</figcaption></figure>`,
 init(el){const r=el.querySelector('input');const go=()=>{const [n,w,a,o,c1,c2]=L5[r.value];const gap=22+(+r.value)*24,c=100;let s='';for(let i=0;i<5;i++)s+=L(30+i*24,c,48+i*24,c,{w:3});s+=T(90,c+26,'자유 이온',{s:12,f:'var(--soft)'});
  const up=c-gap*.6,dn=c+gap*.4;[0,1].forEach(i=>s+=L(262+i*30,up,284+i*30,up,{w:3,c:'var(--hl)'}));[0,1,2].forEach(i=>s+=L(247+i*30,dn,269+i*30,dn,{w:3,c:'var(--sl)'}));
  s+=L(152,c,240,up,{c:'var(--line)',d:'4 4'})+L(152,c,240,dn,{c:'var(--line)',d:'4 4'});const id=defs();s+=id[1]+`<line x1="356" y1="${dn}" x2="356" y2="${up+2}" stroke="var(--no)" stroke-width="2" marker-end="url(#${id[0]})"/>`+T(366,c-gap*.1+5,'ΔE',{a:'start',w:700,f:'var(--no)'});
  s+=`<circle cx="430" cy="62" r="17" fill="${c1}"/>`+T(430,97,'흡수',{s:12,f:'var(--soft)'})+`<circle cx="485" cy="62" r="17" fill="${c2}"/>`+T(485,97,'보이는 색',{s:12,f:'var(--soft)'});
  el.querySelector('.slot').innerHTML=svg(520,170,s,'d 오비탈의 갈라짐');el.querySelector('b').textContent=n;el.querySelector('.read').textContent=`${a} 빛을 흡수하고 보색인 ${o}으로 보인다. 간격이 클수록 흡수하는 파장이 짧다.`};r.oninput=go;go()}}};

V.irbar=()=>{const d=[['O–H (알코올)',3200,3600],['N–H',3300,3500],['C–H',2840,3100],['O–H (카복실산)',2400,3400],['C≡C',2100,2260],['C=O',1700,1750],['C=C',1610,1680],['C–O',1000,1300]];const X=v=>140+(4000-v)/3500*400;let s=`<rect x="${X(1500)}" y="8" width="${X(500)-X(1500)}" height="226" fill="var(--wash-sl)"/>`+T((X(1500)+X(500))/2,226,'지문 영역',{s:12,f:'var(--soft)'});
 [4000,3000,2000,1500,1000,500].forEach(v=>s+=L(X(v),8,X(v),234,{c:'var(--line)',w:1})+T(X(v),252,v,{s:11,f:'var(--soft)'}));d.forEach(([n,a,b],i)=>{const y=16+i*25;s+=`<rect x="${X(b)}" y="${y}" width="${Math.max(6,X(a)-X(b))}" height="14" rx="3" fill="${n.includes('산')||n=='C=O'?'var(--hl)':'var(--sl)'}"/>`+T(132,y+12,n,{a:'end',s:12.5})});s+=T(340,270,'파수 / cm⁻¹',{s:12,f:'var(--soft)'});
 return `<figure class="vis">${svg(556,278,s,'결합별 적외선 흡수 범위')}<figcaption>보라색 두 막대(C=O와 넓은 O–H)가 함께 있으면 카복실산이다.</figcaption></figure>`};

V.split=()=>{const P=[[1],[1,1],[1,2,1],[1,3,3,1]],N=['단일선','이중선','삼중선','사중선'];return {html:`<figure class="vis"><div class="seg" role="group" aria-label="이웃 H의 수">${[0,1,2,3].map(n=>`<button data-n="${n}" aria-pressed="false">이웃 H ${n}개</button>`).join('')}</div><div class="slot"></div><p class="read" aria-live="polite"></p></figure>`,
 init(el){const go=n=>{const p=P[n],c=260,g=26,m=Math.max(...p);let s=L(60,130,460,130,{c:'var(--soft)',w:1.2});p.forEach((v,i)=>{const x=c+(i-(p.length-1)/2)*g,h=98*v/m;s+=`<path d="M${x-9} 130Q${x-2} 128 ${x} ${130-h}Q${x+2} 128 ${x+9} 130" fill="var(--wash-hl)" stroke="var(--hl)" stroke-width="2"/>`+T(x,148,v,{s:12,f:'var(--soft)'})});el.querySelector('.slot').innerHTML=svg(520,156,s,N[n]);el.querySelector('.read').textContent=`${n} + 1 = ${n+1}개로 갈라진다: ${N[n]}, 세기비 ${p.join(':')}`;el.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n==n))};el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>go(+b.dataset.n));go(2)}}};

/* 메커니즘 */
const prof=(two)=>{let s=L(30,14,30,140,{c:'var(--soft)',w:1.2})+L(30,140,235,140,{c:'var(--soft)',w:1.2})+T(132,156,'반응 진행',{s:11,f:'var(--soft)'})+`<text transform="translate(18 78) rotate(-90)" text-anchor="middle" font-size="11" fill="var(--soft)">에너지</text>`;
 s+=two?`<path d="M36 92C62 92 66 26 88 26S108 66 122 66S140 44 156 44S184 120 230 120" fill="none" stroke="var(--hl)" stroke-width="2.4"/>`+T(88,19,'전이 상태 1',{s:11})+T(122,84,'탄소 양이온',{s:11,f:'var(--hl)',w:700})+T(176,38,'전이 상태 2',{s:11}):`<path d="M36 92C80 92 96 30 126 30S172 120 230 120" fill="none" stroke="var(--hl)" stroke-width="2.4"/>`+T(126,22,'전이 상태',{s:11,f:'var(--hl)',w:700});
 return svg(245,162,s+T(48,108,'반응물',{s:11})+T(204,135,'생성물',{s:11}),two?'SN1 에너지 그림':'SN2 에너지 그림')};
V.mSN2=()=>{const [i,d]=defs();const a=svg(250,150,d+T(34,80,'HO',{w:600})+'<circle cx="50" cy="71" r="1.9" fill="var(--ink)"/><circle cx="50" cy="78" r="1.9" fill="var(--ink)"/>'+T(48,62,'−',{s:14})+T(140,81,'C',{w:600})+T(152,66,'δ+',{s:11,f:'var(--soft)'})+L(150,76,196,76)+T(208,81,'Br',{w:600})+T(222,66,'δ−',{s:11,f:'var(--soft)'})+L(136,67,125,46)+T(116,36,'CH₃',{s:13})+W(133,85,113,103)+T(104,118,'H',{s:13})+D(139,87,134,109)+T(134,125,'H',{s:13})+curl(i,'M56 70C78 44 108 48 127 68')+curl(i,'M174 82C178 104 200 108 208 90'),'SN2 1');
 const b=svg(250,150,T(16,96,'[',{s:92,w:200})+T(226,96,']',{s:92,w:200})+T(240,38,'−',{s:16,w:700})+T(48,81,'HO',{w:600})+L(62,76,112,76,{d:'5 5'})+T(122,81,'C',{w:600})+L(132,76,178,76,{d:'5 5'})+T(192,81,'Br',{w:600})+L(122,66,122,44)+T(122,37,'CH₃',{s:13})+W(118,86,106,106)+T(100,120,'H',{s:13})+D(127,86,138,106)+T(144,120,'H',{s:13}),'SN2 전이 상태');
 const c=svg(250,150,T(44,81,'HO',{w:600})+L(58,76,96,76)+T(107,81,'C',{w:600})+L(111,67,122,46)+T(131,36,'CH₃',{s:13})+W(114,85,134,103)+T(143,118,'H',{s:13})+D(108,87,113,109)+T(113,125,'H',{s:13})+T(166,81,'+',{s:16})+T(202,81,'Br',{w:600})+T(217,72,'−',{s:14}),'SN2 생성물');
 return fig([[a,'친핵체가 Br의 반대쪽에서 공격'],[b,'전이 상태: 부분 결합 2개, 전체 전하 1−'],[c,'세 기가 반대쪽으로 뒤집힌다(반전)'],[prof(false),'봉우리 1개: 한 단계']])};
V.mSN1=()=>{const [i,d]=defs();const a=svg(250,150,d+T(110,81,'C',{w:600})+L(120,76,166,76)+T(178,81,'Br',{w:600})+L(110,66,110,42)+T(110,34,'CH₃',{s:13})+L(100,76,66,76)+T(48,81,'H₃C',{s:13})+L(110,87,110,110)+T(110,125,'CH₃',{s:13})+curl(i,'M144 70C148 48 172 46 178 64'),'SN1 1단계');
 const b=svg(250,150,d+T(110,81,'C',{w:600})+T(97,70,'+',{s:16,w:700,f:'var(--no)'})+L(110,66,110,42)+T(110,34,'CH₃',{s:13})+L(101,83,74,102)+T(58,114,'H₃C',{s:13})+L(119,83,146,102)+T(162,114,'CH₃',{s:13})+T(204,58,'OH',{w:600})+T(221,48,'−',{s:14})+'<circle cx="190" cy="50" r="1.9" fill="var(--ink)"/><circle cx="190" cy="57" r="1.9" fill="var(--ink)"/>'+curl(i,'M185 53C166 42 140 48 123 70'),'SN1 2단계');
 const c=svg(250,150,T(110,81,'C',{w:600})+L(120,76,160,76)+T(175,81,'OH',{w:600})+L(110,66,110,42)+T(110,34,'CH₃',{s:13})+L(100,76,66,76)+T(48,81,'H₃C',{s:13})+L(110,87,110,110)+T(110,125,'CH₃',{s:13}),'SN1 생성물');
 return fig([[a,'1단계(느림): C–Br의 전자쌍이 Br로'],[b,'2단계(빠름): 평면 양이온을 공격'],[c,'삼차 알코올 (+ Br⁻)'],[prof(true),'봉우리 2개, 첫 봉우리가 더 높다']])};
V.mAdd=()=>{const [i,d]=defs();const a=svg(250,150,d+T(40,112,'CH₃',{s:14})+L(58,107,84,107)+T(98,112,'CH')+L(112,103,152,103)+L(112,110,152,110)+T(170,112,'CH₂')+T(132,46,'H',{w:600})+T(118,38,'δ+',{s:11,f:'var(--soft)'})+L(141,41,180,41)+T(192,46,'Br',{w:600})+T(208,34,'δ−',{s:11,f:'var(--soft)'})+curl(i,'M132 98C112 88 112 66 126 52')+curl(i,'M161 36C164 16 188 14 192 30'),'첨가 1단계');
 const b=svg(250,150,d+T(50,112,'CH₃')+L(68,107,98,107)+T(112,112,'CH')+T(117,94,'+',{s:16,w:700,f:'var(--no)'})+L(126,107,156,107)+T(174,112,'CH₃')+T(160,48,'Br',{w:600})+T(175,38,'−',{s:14})+'<circle cx="146" cy="40" r="1.9" fill="var(--ink)"/><circle cx="146" cy="47" r="1.9" fill="var(--ink)"/>'+curl(i,'M140 44C114 44 104 66 107 92'),'첨가 2단계');
 const c=svg(250,150,T(50,112,'CH₃')+L(68,107,98,107)+T(112,112,'CH')+L(112,96,112,68)+T(112,60,'Br',{w:600})+L(126,107,156,107)+T(174,112,'CH₃'),'첨가 생성물');
 return fig([[a,'1단계: π 전자쌍이 δ+ H를 공격'],[b,'이차 탄소 양이온을 Br⁻가 공격'],[c,'주생성물 2-bromopropane']])};
V.mBenz=()=>{const [i,d]=defs();const hex=(cx,cy,r)=>`<polygon points="${[0,1,2,3,4,5].map(k=>{const t=Math.PI/3*k-Math.PI/2;return (cx+r*Math.cos(t)).toFixed(1)+','+(cy+r*Math.sin(t)).toFixed(1)}).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
 const a=svg(220,160,d+hex(100,100,40)+'<circle cx="100" cy="100" r="24" fill="none" stroke="var(--ink)" stroke-width="1.6"/>'+T(168,40,'NO₂',{w:600})+T(188,30,'+',{s:14,w:700})+curl(i,'M112 79C118 58 132 44 150 38'),'나이트로화 1');
 const b=svg(220,160,d+hex(100,104,38)+'<path d="M88 88A 20 20 0 1 0 112 88" fill="none" stroke="var(--ink)" stroke-width="1.6"/>'+T(100,112,'+',{s:18,w:700,f:'var(--no)'})+L(100,66,78,42)+T(70,36,'H',{w:600})+L(100,66,124,42)+T(144,36,'NO₂',{w:600})+curl(i,'M86 54C62 62 74 82 89 84'),'나이트로화 2');
 const c=svg(220,160,hex(92,104,38)+'<circle cx="92" cy="104" r="23" fill="none" stroke="var(--ink)" stroke-width="1.6"/>'+L(92,66,92,46)+T(92,38,'NO₂',{w:600})+T(168,108,'+  H⁺'),'나이트로벤젠');
 return fig([[a,'고리의 π 전자쌍이 NO₂⁺를 공격'],[b,'C–H 전자쌍이 고리로 돌아간다'],[c,'비편재화 회복']])};
window.VIS=V;
})();
