(function(){
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const KEY='chem-note-v1';
const blank=()=>({lv:'SL',theme:'auto',read:{},mcq:{},frq:{},ans:{},exams:[],hide:false,last:'',f:{u:'all',t:'1A',s:'all'}});
let S;try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=blank()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
{const n={};CARDS.forEach(c=>{n[c.u]=n[c.u]||0;c.id=c.u+'-'+n[c.u]++})} /* 번호는 추가한 순서로 고정, 화면은 항목 번호순 */
const nums=s=>{const t=s.split('.').slice(2).join('.'),o=[];t.split(/,\s*/).forEach(p=>{const [a,b]=p.split('–').map(Number);for(let i=a;i<=(b||a);i++)o.push(i)});return o};
{const k=UNITS.map(u=>u.id);CARDS.sort((a,b)=>k.indexOf(a.u)-k.indexOf(b.u)||nums(a.s)[0]-nums(b.s)[0])}
if(!S.v22){delete S.xu;S.v22=1}
/* 글 서식 */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const neg=s=>s.replace(/-/g,'−');
const chem=s=>s=='RF'?'R<sub>F</sub>':s.replace(/\^(\d*[+\-−]?)|_([0-9n+\-−]+|[A-Za-z])|([A-Za-z)\]])(\d+)/g,(m,a,b,c,d)=>a!==undefined?`<sup>${neg(a)}</sup>`:b!==undefined?`<sub>${neg(b)}</sub>`:`${c}<sub>${d}</sub>`);
const inl=s=>esc(s).replace(/~([^~]+)~/g,(m,x)=>chem(x)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\^\(([^)]+)\)/g,'<sup>$1</sup>').replace(/⦵(cell)?/g,(m,c)=>'<sup>⦵</sup>'+(c?'<sub>cell</sub>':'')).replace(/(^|[^A-Za-z])(p?K)([abw])(?![A-Za-z])/g,'$1$2<sub>$3</sub>').replace(/(^|[^A-Za-z])Ea(?![A-Za-z])/g,'$1E<sub>a</sub>').replace(/SN([12])/g,'S<sub>N</sub>$1').replace(/(\d)-(?=[A-Za-z가-힣])/g,'$1\u2011').replace(/([a-z])-(?=\d)/g,'$1\u2011');
function block(t){let h='',ul=[],tb=[];const fu=()=>{if(ul.length)h+='<ul>'+ul.map(x=>/^\d\. /.test(x)?`<li class="no"><i>${x[0]}.</i><span>${inl(x.slice(3))}</span></li>`:`<li>${inl(x)}</li>`).join('')+'</ul>';ul=[]},ft=()=>{if(tb.length)h+=table(tb);tb=[]};
 t.trim().split('\n').forEach(l=>{if(l[0]=='|'){fu();tb.push(l.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim()))}else{ft();ul.push(l.replace(/^- /,''))}});fu();ft();return h}
const table=r=>`<div class="tw"><table${r[0].length>4?' class="nw"':''}><thead><tr>${r[0].map(x=>`<th scope="col">${inl(x)}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(q=>`<tr>${q.map(x=>`<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
/* 하이라이트: data/hl.js의 문구를 찾아 표시를 끼운다. 표 문구는 칸마다 나눠 감싼다. */
const HM={f:'\uE001',k:'\uE002',m:'\uE003'},HL=window.HL||{};
const lit=(c,f)=>{let t=c[f];(HL[c.id]||[]).forEach(([k,s])=>{if(!t.includes(s)||(f=='k'&&c.b.includes(s)))return;t=t.replace(s,()=>s.split(' | ').map(p=>HM[k]+p+'\uE000').join(' | '))});return t};
const paint=h=>h.replace(/\uE001/g,'<mark class="f">').replace(/\uE002/g,'<mark class="k">').replace(/\uE003/g,'<mark class="m">').replace(/\uE000/g,'</mark>');
const kpp=c=>[...new Set((HL[c.id]||[]).flatMap(h=>h[2]||[]))].sort((a,b)=>a-b).join(', ');
window.INL=inl;const D3=window.V3D&&V3D.ok()?V3D:null;
/* 범위 */
const ok=x=>S.lv=='HL'||x.lv=='SL';
const cards=u=>CARDS.filter(c=>c.u==u&&ok(c));
const mark=f=>f.parts.reduce((a,p)=>a+p.ms.length,0);
const got=f=>{const r=S.frq[f.id];return r?Object.values(r).reduce((a,p)=>a+p.filter(Boolean).length,0):null};
const open=f=>S.frq[f.id]&&Object.keys(S.frq[f.id]).length==f.parts.length;
const tag=x=>`<span class="tag ${x.lv=='HL'?'H':''}">${x.lv}</span>`;
const hash=(s)=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
/* 선택지 순서: 문항마다 고정된 순서로 섞는다. 숫자형 선택지는 그대로 둔다. */
function order(m){if(m._o)return m._o;let o=[0,1,2,3];if(!m.o.every(x=>/^\d|^−/.test(x))&&!/모두 고른/.test(m.q)){let h=hash(m.id+m.q);for(let i=3;i>0;i--){h=(h*1103515245+12345)>>>0;const j=(h>>>8)%(i+1);[o[i],o[j]]=[o[j],o[i]]}}return m._o=o}

/* 확인 창 */
const ask=(m,y)=>new Promise(res=>{const d=document.createElement('dialog');d.innerHTML=`<p>${esc(m)}</p><div class="next"><button class="btn" value="y">${y}</button><button class="btn g" value="n">취소</button></div>`;document.body.append(d);const end=v=>{d.remove();res(v)};d.addEventListener('cancel',e=>{e.preventDefault();end(false)});$$('button',d).forEach(b=>b.onclick=()=>end(b.value=='y'));d.showModal?d.showModal():d.setAttribute('open','')});
/* 화면 */
const main=$('#main'),side=$('#side'),shell=$('.shell');
const TABS=[['','홈'],['c','개념'],['q','실전 문제'],['x','모의시험'],['w','오답']];
let ex=S.ex||null,timer=null,cur=location.hash;const keep=()=>{S.ex=ex;save()};
function chrome(r){$('.tabs').innerHTML=TABS.map(([k,n])=>`<a href="#/${k=='c'?'c/'+(S.last||'S1.1'):k}" ${r==k?'aria-current="page"':''}>${n}</a>`).join('');
 $$('.lv button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lv==S.lv));$('#theme').textContent={auto:'자동',light:'라이트',dark:'다크'}[S.theme];$('#theme').setAttribute('aria-label','화면 모드: '+$('#theme').textContent+'. 눌러서 바꾸기');
 if(S.theme=='auto')delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=S.theme}
function sideNav(u){shell.classList.toggle('wide',!u);if(!u){side.innerHTML='';return}
 side.innerHTML=UNITS.map((x,i)=>`${!i||UNITS[i-1].id.slice(0,2)!=x.id.slice(0,2)?`<h2>${TOPICS.find(t=>t[0]==x.id.slice(0,2))[1]}</h2>`:''}<a href="#/c/${x.id}" ${x.id==u?'aria-current="page"':''}><b>${x.id}</b><span>${x.n}</span></a>${x.id==u?`<ol>${cards(u).map(c=>`<li><a href="#/c/${u}/${c.id}" class="${c.lv=='HL'?'h':''} ${S.read[c.id]?'done':''}"><span>${inl(c.t)}</span></a></li>`).join('')}</ol>`:''}`).join('');
 const a=$('[aria-current]',side);if(a){if(innerWidth<=900)side.scrollLeft=a.offsetLeft-60;else if(side.dataset.u!=u)side.scrollTop=a.offsetTop-side.offsetTop-70;side.dataset.u=u}}

function home(){const tile=u=>{const all=CARDS.filter(c=>c.u==u.id),sl=all.filter(c=>c.lv=='SL').length,vis=cards(u.id),rd=vis.filter(c=>S.read[c.id]).length,qs=MCQ.filter(m=>m.u==u.id&&ok(m)),dn=qs.filter(m=>S.mcq[m.id]).length;
  return `<a class="tile" href="#/c/${u.id}"><span class="bar" style="--p:${S.lv=='SL'?100:sl/all.length*100}%"></span><span class="code">${u.id}</span><span class="nm">${u.n}</span><span class="en">${u.en}</span><span class="pr">${vis.length?`개념 ${rd}/${vis.length}<br>객관식 ${dn}/${qs.length}`:'HL 전용 단원'}</span></a>`};
 const cs=CARDS.filter(ok),nx=cs.find(c=>!S.read[c.id]);
 main.innerHTML=`<h1>단원을 고르세요</h1><p class="lead">IB 화학 22개 단원의 개념 ${cs.length}개와 실전 문제 ${MCQ.filter(ok).length+FRQ.filter(ok).length}개입니다. 지금은 ${S.lv=='SL'?'SL 내용만':'SL과 HL 내용을 모두'} 보여 줍니다.</p>
 <div class="next">${nx?`<a class="btn" href="#/c/${nx.u}/${nx.id}">다음 개념: ${inl(nx.t)}</a>`:''}<a class="btn g" href="#/x">모의시험 만들기</a>${D3?`<a class="btn g" href="#/v">3D 모형 ${list3().length}개 보기</a>`:''}</div>
 ${TOPICS.map(([k,n,e])=>`<section class="strand"><h2>${k[0]=='S'?'구조':'반응'} ${k[1]}. ${n} <span>${e}</span></h2><div class="tiles">${UNITS.filter(u=>u.id.startsWith(k)).map(tile).join('')}</div></section>`).join('')}
 ${S.lv=='HL'?`<p class="key"><span><i style="background:var(--sl)"></i>SL과 HL 공통</span><span><i style="background:var(--hl)"></i>HL 전용</span></p>`:''}
 <p class="foot">초록색 하이라이트는 교과서의 KEY POINT 상자를 따른 것이며 IB의 출제 빈도를 뜻하지 않습니다. 개념은 IB Chemistry guide(2025년 첫 평가)의 항목 번호를 따르고, 쪽수는 Chemistry for the IB Diploma Coursebook(Cambridge)을 가리킵니다. 문제와 채점 기준은 직접 만든 것이며 IB 기출이나 공식 채점 기준이 아닙니다. 기록은 이 기기의 브라우저에만 저장됩니다. <button class="btn g s" id="reset" style="margin-top:12px">기록 모두 지우기</button></p>`;
 $('#reset').onclick=async()=>{if(await ask('읽은 개념, 푼 문제, 작성한 답안을 모두 지울까요? 되돌릴 수 없습니다.','모두 지우기')){const k={lv:S.lv,theme:S.theme,v22:1};S=Object.assign(blank(),k);ex=null;save();route()}}}

/* 3D 모형 모음 */
const list3=()=>CARDS.filter(c=>ok(c)&&D3&&D3.at[c.id]).map(c=>({c,k:D3.at[c.id]})).filter((x,i,a)=>a.findIndex(y=>y.k==x.k)==i);
function gallery(){sideNav('');const L=list3();main.innerHTML=`<h1>3D 모형</h1><p class="lead">모형을 고르면 그 개념 설명과 함께 열립니다.${S.lv=='SL'?' HL로 바꾸면 HL 전용 모형도 보입니다.':''}</p>${TOPICS.map(([k,n])=>{const g=L.filter(x=>x.c.u.startsWith(k));return g.length?`<section class="strand"><h2>${k} ${n}</h2><ul class="l3">${g.map(({c,k})=>`<li><a href="#/c/${c.u}/${c.id}"><b class="${c.lv=='HL'?'h':''}">${c.u}</b><span>${inl(D3.S[k].n)}</span></a></li>`).join('')}</ul></section>`:''}).join('')}`}
function conHTML(c){return `<section class="con ${c.lv=='HL'?'hl':''} ${S.hide?'hid':''}" id="${c.id}"><h2>${inl(c.t)}</h2><div class="ref"><b>${c.s} ${c.lv=='HL'?'HL 전용':'SL·HL'}</b><span>교과서 ${c.p}쪽</span>${kpp(c)?`<span>KEY POINT ${kpp(c)}쪽</span>`:''}</div><button class="btn g s reveal">내용 펼치기</button><div class="body">${paint(block(lit(c,'b')))}</div>${D3&&D3.at[c.id]?`<div class="slot3" data-3="${D3.at[c.id]}" data-c="${c.id}"></div>`:''}${c.v&&!(D3&&D3.at[c.id]&&D3.rep(D3.at[c.id]))?`<div class="vslot" data-v="${c.v}" data-h="${c.lv=='HL'?1:''}"></div>`:''}<div class="say"><strong>${c.tip?'핵심 요령':'답안 문장'}</strong>${paint(inl(lit(c,'k')))}</div><div class="trap"><strong>틀리기 쉬운 점</strong>${inl(c.x)}</div><div class="done"><button class="btn g s" data-r="${c.id}" aria-pressed="${!!S.read[c.id]}">${S.read[c.id]?'이해함 ✓':'이해함으로 표시'}</button></div></section>`}
function wireCon(){$$('.slot3').forEach(e=>{e.classList.add('wait');const go=()=>{if(e.classList.contains('wait')){e.classList.remove('wait');D3.mount(e,e.dataset[3],e.dataset.c)}};if(!('IntersectionObserver' in window))return go();const o=new IntersectionObserver(x=>{if(x.some(y=>y.isIntersecting)){o.disconnect();go()}},{rootMargin:'600px'});o.observe(e)});
 $$('.vslot').forEach(e=>{const v=VIS[e.dataset.v](!!e.dataset.h);if(typeof v=='string')e.innerHTML=v;else{e.innerHTML=v.html;v.init(e)}});
 $$('.reveal').forEach(b=>b.onclick=()=>b.closest('.con').classList.remove('hid'));
 $$('[data-r]').forEach(b=>b.onclick=()=>{const i=b.dataset.r;if(S.read[i])delete S.read[i];else S.read[i]=1;save();b.setAttribute('aria-pressed',!!S.read[i]);b.textContent=S.read[i]?'이해함 ✓':'이해함으로 표시';sideNav(S.last)})}
function concept(u,id){const U=UNITS.find(x=>x.id==u)||UNITS[0];S.last=U.id;save();sideNav(U.id);const cs=cards(U.id),i=UNITS.indexOf(U),n=UNITS[i+1];
 const hl=CARDS.filter(c=>c.u==U.id&&c.lv=='HL').length;
 main.innerHTML=`<div class="uh"><h1><span class="c">${U.id}</span> ${U.n}</h1><button class="btn g s" id="hide" aria-pressed="${S.hide}">${S.hide?'모두 펼치기':'가리고 떠올리기'}</button></div>
 <p class="meta">${U.en}, 교과서 ${U.ch}장 ${U.pg}쪽. ${S.lv=='SL'?(!cs.length?'단원 전체가 HL 전용입니다.':hl?`HL 전용 ${hl}개는 숨겨져 있습니다.`:'이 단원에는 HL 전용 내용이 없습니다.'):(hl?'양옆에 보라색 선이 있는 부분이 HL 전용입니다.':'이 단원에는 HL 전용 내용이 없습니다.')}</p>
 <div class="lg"><span><mark class="f">공식</mark></span><span><mark class="k">교과서 KEY POINT</mark></span><span><mark class="m">상자는 없지만 따로 고른 핵심</mark></span><button class="btn g s" id="hlt" aria-pressed="${!S.nohl}">${S.nohl?'하이라이트 켜기':'하이라이트 끄기'}</button></div><input class="find" type="search" placeholder="전체 단원에서 개념 찾기" aria-label="개념 찾기"><div id="list">${cs.map(conHTML).join('')||'<p class="empty">SL에서는 배우지 않는 단원입니다. 위에서 HL로 바꾸면 내용이 보입니다.</p>'}</div>
 <div class="next">${cs.length?`<a class="btn" href="#/q" data-go="${U.id}">${U.id} 문제 풀기</a>`:''}${n?`<a class="btn g" href="#/c/${n.id}">다음 단원 ${n.id}</a>`:''}</div>`;
 main.classList.toggle('nohl',!!S.nohl);$('#hlt').onclick=()=>{S.nohl=!S.nohl;save();main.classList.toggle('nohl',S.nohl);$('#hlt').textContent=S.nohl?'하이라이트 켜기':'하이라이트 끄기';$('#hlt').setAttribute('aria-pressed',!S.nohl)};wireCon();$('#hide').onclick=()=>{S.hide=!S.hide;save();concept(U.id)};if($('[data-go]'))$('[data-go]').onclick=()=>{S.f={u:U.id,t:'1A',s:'all'};S.qi=0;save()};
 $('.find').oninput=e=>{const q=e.target.value.trim().toLowerCase().replace(/[~^_*]/g,'');const l=q?CARDS.filter(c=>ok(c)&&(c.t+c.b+c.k+c.x+c.s).toLowerCase().replace(/[~^_*]/g,'').includes(q)):cards(U.id);$('#list').innerHTML=l.length?l.map(conHTML).join(''):`<p class="empty">"${esc(q)}"가 들어간 개념이 없습니다. ${S.lv=='SL'?'HL 내용일 수 있으니 위에서 HL로 바꿔 보세요.':'다른 낱말로 찾아보세요.'}</p>`;wireCon()};
 if(id){const e=document.getElementById(id);if(e)e.scrollIntoView()}else scrollTo(0,0)}

/* 문항 */
const LT=['A','B','C','D'];
function mcqHTML(m,sel,show){const o=order(m);return `<article class="q ${m.lv=='HL'?'hl':''}" data-m="${m.id}"><div class="qh">${tag(m)}<span>${m.s}</span><span>Paper 1A 유형, 1점</span></div><div class="qt">${inl(m.q)}</div><div class="ops">${o.map((k,i)=>`<button class="op ${show?(k==m.a?'y':k==sel?'n':''):(k==sel?'sel':'')}" data-k="${k}" ${show?'disabled':''}><b>${LT[i]}</b><span>${inl(m.o[k])}</span></button>`).join('')}</div>${show?`<div class="why ${sel==m.a?'ok':'no'}" role="status"><b>${sel==m.a?'정답입니다':sel==null?`답하지 않았습니다. 정답은 ${LT[o.indexOf(m.a)]}입니다`:`오답입니다. 정답은 ${LT[o.indexOf(m.a)]}입니다`}</b>${inl(m.w)}</div>`:''}</article>`}
function frqHTML(f,mode){const r=S.frq[f.id]||{};return `<article class="q ${f.lv=='HL'?'hl':''}" data-f="${f.id}"><div class="qh">${tag(f)}<span>${f.u}</span><span>Paper ${f.pt} 유형, ${mark(f)}점</span></div><h2>${inl(f.t)}</h2><p class="stem">${inl(f.stem)}</p>${f.table?table(f.table):''}${f.chart?lineChart(f.chart):''}${f.parts.map((p,i)=>{const k=f.id+'.'+i,o=mode!='take'&&r[i];return `<div class="pt" data-i="${i}"><p><b>(${'abcdefgh'[i]})</b> ${inl(p.q)} <span class="mk">[${p.ms.length}점]</span></p><textarea aria-label="(${'abcdefgh'[i]}) 답안" placeholder="답을 쓰거나 종이에 그린 뒤 채점하세요">${esc(S.ans[k]||'')}</textarea>${mode=='take'?'':o?`<div class="ms"><strong>채점 기준: 내 답에 있는 요소에 표시하세요</strong>${p.ms.map((x,j)=>`<label><input type="checkbox" data-j="${j}" ${o[j]?'checked':''}><span>${inl(x)}</span></label>`).join('')}${p.n?`<div class="nt">${inl(p.n)}</div>`:''}</div>`:`<div class="done"><button class="btn g s" data-open>채점 기준 보기</button></div>`}</div>`}).join('')}<p class="sum" data-sum></p></article>`}
function wireFrq(root,re){$$('[data-f]',root).forEach(a=>{const f=FRQ.find(x=>x.id==a.dataset.f);const sum=()=>{const g=got(f);$('[data-sum]',a).textContent=g==null?'':`${mark(f)}점 중 ${g}점`};sum();
 $$('.pt',a).forEach(p=>{const i=p.dataset.i;$('textarea',p).oninput=e=>{S.ans[f.id+'.'+i]=e.target.value;save()};const b=$('[data-open]',p);if(b)b.onclick=()=>{(S.frq[f.id]=S.frq[f.id]||{})[i]=f.parts[i].ms.map(()=>0);save();const y=scrollY;re();scrollTo(0,y)};
 $$('[data-j]',p).forEach(c=>c.onchange=()=>{S.frq[f.id][i][c.dataset.j]=c.checked?1:0;save();sum();if(ex&&ex.done)exSum()})})})}
function practice(){const f=S.f;const st=x=>f.t=='1A'?S.mcq[x.id]:S.frq[x.id];const bad=x=>f.t=='1A'?(S.mcq[x.id]&&!S.mcq[x.id].c):(open(x)&&got(x)<mark(x));
 let pool=(f.t=='1A'?MCQ:FRQ.filter(x=>x.pt==f.t)).filter(x=>ok(x)&&(f.u=='all'||x.u.startsWith(f.u)));const cnt={all:pool.length,new:pool.filter(x=>!st(x)).length,bad:pool.filter(bad).length};
 if(!S.keep){S.set=pool.filter(x=>f.s=='all'||(f.s=='new'?!st(x):bad(x))).map(x=>x.id)}S.keep=0;const set=S.set.map(i=>(f.t=='1A'?MCQ:FRQ).find(x=>x.id==i)).filter(Boolean);
 S.qi=Math.min(S.qi||0,Math.max(0,set.length-1));const x=set[S.qi];const chip=(g,v,n)=>`<button data-g="${g}" data-v="${v}" aria-pressed="${f[g]==v}">${n}</button>`;
 main.innerHTML=`<h1>실전 문제</h1><div class="flt"><div class="chips" role="group" aria-label="유형">${chip('t','1A','객관식 1A')}${chip('t','1B','자료 해석 1B')}${chip('t','2','서술형 2')}</div><label class="pick"><span>단원</span><select id="un"><option value="all">전체 단원</option>${TOPICS.map(([k,n])=>`<optgroup label="${k} ${n}"><option value="${k}" ${f.u==k?'selected':''}>${k} 전체</option>${UNITS.filter(u=>u.id.startsWith(k)).map(u=>`<option value="${u.id}" ${f.u==u.id?'selected':''}>${u.id} ${u.n}</option>`).join('')}</optgroup>`).join('')}</select></label><div class="chips" role="group" aria-label="상태">${chip('s','all','모든 문제 '+cnt.all)}${chip('s','new','안 푼 문제 '+cnt.new)}${chip('s','bad','틀린 문제 '+cnt.bad)}</div></div><div id="qq">${x?(f.t=='1A'?mcqHTML(x,S.mcq[x.id]&&S.show==x.id?S.mcq[x.id].k:null,S.show==x.id):frqHTML(x)):`<p class="empty">${f.s=='bad'?'틀린 문제가 없습니다. 안 푼 문제를 골라 보세요.':f.s=='new'?'이 범위의 문제를 모두 풀었습니다.':'이 범위에는 해당 유형의 문제가 없습니다. 다른 단원이나 유형을 골라 보세요.'+(S.lv=='SL'?' HL로 바꾸면 더 나올 수 있습니다.':'')}</p>`}</div>${x?`<div class="pg"><button class="btn g" data-d="-1" ${S.qi?'':'disabled'}>이전</button><span class="ct">${S.qi+1} / ${set.length}</span><button class="btn" data-d="1" ${S.qi<set.length-1?'':'disabled'}>다음</button></div>`:''}`;
 $('#un').onchange=e=>{S.f.u=e.target.value;S.qi=0;S.show=0;save();practice()};
 $$('[data-g]').forEach(b=>b.onclick=()=>{S.f[b.dataset.g]=b.dataset.v;S.qi=0;S.show=0;save();practice()});
 $$('[data-d]').forEach(b=>b.onclick=()=>{S.qi+=+b.dataset.d;S.show=0;S.keep=1;save();practice();$('#qq').scrollIntoView({block:'start'})});
 if(x&&f.t=='1A')$$('.op').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;S.mcq[x.id]={k,c:k==x.a?1:0,n:(S.mcq[x.id]?S.mcq[x.id].n:0)+1};S.show=x.id;S.keep=1;save();const y=scrollY;practice();scrollTo(0,y)});
 else if(x)wireFrq(main,()=>{S.keep=1;practice()})}

/* 모의시험 */
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function pick(pool,n){if(S.lv=='SL')return shuf(pool).slice(0,n);const h=shuf(pool.filter(x=>x.lv=='HL')),s=shuf(pool.filter(x=>x.lv=='SL'));const nh=Math.min(h.length,Math.ceil(n/2));return shuf(h.slice(0,nh).concat(s).slice(0,n))}
const SZ={s:['짧게',10,1,1],m:['보통',15,1,3],l:['길게',30,3,4]};
function exam(){if(ex)return exRun();const mk=k=>SZ[k];const AU=UNITS.filter(x=>CARDS.some(c=>c.u==x.id&&ok(c))).map(x=>x.id);let u=(S.xu||AU).filter(i=>AU.includes(i)),z=S.xz||'m';const setU=v=>{S.xu=AU.filter(i=>v.includes(i));save();const y=scrollY;exam();scrollTo(0,y)};
 main.innerHTML=`<h1>모의시험</h1><p class="lead">${S.lv=='SL'?'SL 문제만':'SL과 HL 문제를 섞어'} 무작위로 한 회를 만듭니다. 제출할 때까지 정답은 보이지 않습니다.</p><div class="opts"><section><h2>범위: ${u.length}개 단원</h2><div class="scope">${TOPICS.map(([k,n])=>{const g=AU.filter(i=>i.startsWith(k)),on=g.every(i=>u.includes(i));return `<div><button class="tp" data-tp="${k}" aria-pressed="${on}">${k} ${n}</button><div class="chips">${g.map(i=>`<button data-u="${i}" aria-pressed="${u.includes(i)}" title="${UNITS.find(x=>x.id==i).n}">${i}</button>`).join('')}</div></div>`}).join('')}</div><div class="next"><button class="btn g s" id="all">모두 고르기</button><button class="btn g s" id="none">모두 빼기</button></div></section><section><h2>길이</h2><div class="chips">${Object.keys(SZ).map(k=>`<button data-z="${k}" aria-pressed="${k==z}">${SZ[k][0]}: 객관식 ${SZ[k][1]}, 자료 ${SZ[k][2]}, 서술 ${SZ[k][3]}</button>`).join('')}</div></section><button class="btn" id="go" ${u.length?'':'disabled'}>${u.length?'시험 시작':'단원을 하나 이상 고르세요'}</button></div>${S.exams.length?`<h2>지난 결과</h2>${S.exams.slice(-8).reverse().map(e=>`<div class="row"><span>${e.d}, ${e.lv}, ${e.min}분</span><b>${e.g}/${e.t}점 (${Math.round(e.g/e.t*100)}%)</b></div>`).join('')}`:''}`;
 $$('[data-u]').forEach(b=>b.onclick=()=>{const i=b.dataset.u;setU(u.includes(i)?u.filter(x=>x!=i):u.concat(i))});$$('[data-tp]').forEach(b=>b.onclick=()=>{const g=AU.filter(i=>i.startsWith(b.dataset.tp));setU(g.every(i=>u.includes(i))?u.filter(i=>!g.includes(i)):u.concat(g))});$('#all').onclick=()=>setU(AU);$('#none').onclick=()=>setU([]);$$('[data-z]').forEach(b=>b.onclick=()=>{S.xz=b.dataset.z;save();exam()});
 $('#go').onclick=()=>{const p=mk(S.xz||'m'),i=x=>ok(x)&&u.includes(x.u);ex={m:pick(MCQ.filter(i),p[1]).map(x=>x.id),f:pick(FRQ.filter(x=>i(x)&&x.pt=='1B'),p[2]).concat(pick(FRQ.filter(x=>i(x)&&x.pt=='2'),p[3])).map(x=>x.id),a:{},t0:Date.now(),done:0,lv:S.lv};ex.f.forEach(id=>{delete S.frq[id];FRQ.find(x=>x.id==id).parts.forEach((_,j)=>delete S.ans[id+'.'+j])});keep();exRun();scrollTo(0,0)}}
const exT=()=>ex.m.length+ex.f.reduce((a,i)=>a+mark(FRQ.find(x=>x.id==i)),0);
const exG=()=>ex.m.filter(i=>ex.a[i]===MCQ.find(x=>x.id==i).a).length+ex.f.reduce((a,i)=>a+(got(FRQ.find(x=>x.id==i))||0),0);
function exSum(){const e=$('#xs');if(e)e.textContent=`${exT()}점 중 ${exG()}점 (${Math.round(exG()/exT()*100)}%)`;const r=S.exams[S.exams.length-1];if(r&&r.id==ex.t0){r.g=exG();save()}}
function exRun(){const T=exT(),ms=ex.m.map(i=>MCQ.find(x=>x.id==i)),fs=ex.f.map(i=>FRQ.find(x=>x.id==i));
 main.innerHTML=`<h1>모의시험${ex.done?' 결과':''}</h1><div class="stick">${ex.done?`<b id="xs"></b><button class="btn s" id="end">새 시험 만들기</button>`:`<span>${T}점, 권장 ${Math.round(T*1.7)}분</span><b id="clk"></b><button class="btn s" id="sub">제출</button>`}</div>${ex.done?`<p class="lead">객관식은 자동으로 채점했습니다. 서술형은 채점 기준을 보고 내 답에 있는 요소에 표시하면 점수에 더해집니다.</p>`:''}<div style="display:grid;gap:18px;margin-top:12px">${ms.map(m=>mcqHTML(m,ex.a[m.id]===undefined?null:ex.a[m.id],ex.done)).join('')}${fs.map(f=>frqHTML(f,ex.done?'':'take')).join('')}</div>${ex.done?'':`<div class="next"><button class="btn" id="sub2">제출</button><button class="btn g" id="quit">그만두기</button></div>`}`;
 clearInterval(timer);wireFrq(main,exRun);
 if(ex.done){exSum();$('#end').onclick=()=>{ex=null;keep();exam();scrollTo(0,0)};return}
 $$('[data-m]').forEach(a=>$$('.op',a).forEach(b=>b.onclick=()=>{ex.a[a.dataset.m]=+b.dataset.k;keep();$$('.op',a).forEach(o=>o.classList.toggle('sel',o==b))}));
 const tick=()=>{const e=$('#clk');if(!e)return clearInterval(timer);const s=Math.floor((Date.now()-ex.t0)/1e3);e.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};tick();timer=setInterval(tick,1000);
 const sub=async()=>{const n=ms.filter(m=>ex.a[m.id]===undefined).length;if(n&&!await ask(`답하지 않은 객관식이 ${n}개 있습니다. 그대로 제출할까요?`,'제출'))return;ex.done=1;S.ex=ex;clearInterval(timer);ms.forEach(m=>{const k=ex.a[m.id];S.mcq[m.id]={k:k===undefined?null:k,c:k===m.a?1:0,n:(S.mcq[m.id]?S.mcq[m.id].n:0)+1}});fs.forEach(f=>{S.frq[f.id]={};f.parts.forEach((p,i)=>S.frq[f.id][i]=p.ms.map(()=>0))});const d=new Date();S.exams.push({id:ex.t0,d:`${d.getMonth()+1}월 ${d.getDate()}일`,lv:ex.lv,g:0,t:T,min:Math.max(1,Math.round((Date.now()-ex.t0)/6e4))});save();exRun();scrollTo(0,0)};
 $('#sub').onclick=$('#sub2').onclick=sub;$('#quit').onclick=async()=>{if(await ask('이 시험을 저장하지 않고 끝낼까요?','시험 끝내기')){ex=null;keep();exam();scrollTo(0,0)}}}

function wrong(){const m=MCQ.filter(x=>ok(x)&&S.mcq[x.id]&&!S.mcq[x.id].c),f=FRQ.filter(x=>ok(x)&&open(x)&&got(x)<mark(x));const by={};m.forEach(x=>by[x.s]=(by[x.s]||0)+1);f.forEach(x=>x.parts.forEach((p,i)=>{const l=p.ms.length-S.frq[x.id][i].filter(Boolean).length;if(l)by[p.s]=(by[p.s]||0)+l}));const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,5);const card=s=>CARDS.find(c=>c.u==s.slice(0,4)&&ok(c)&&nums(c.s).includes(nums(s)[0]));
 main.innerHTML=`<h1>오답</h1>${m.length+f.length?`<p class="lead">다시 풀어 맞히면 목록에서 사라집니다.</p>${top.length?`<h2 style="margin-top:26px;font-size:19px">점수를 많이 잃은 개념</h2>${top.map(([s,n])=>{const c=card(s);return `<div class="row"><a href="#/c/${c?c.u+'/'+c.id:s.slice(0,4)}">${s} ${c?inl(c.t):''}</a><span>${n}점</span></div>`}).join('')}`:''}<h2 style="margin-top:30px;font-size:19px">틀린 문제</h2>${m.map(x=>`<div class="row"><a href="#/q" data-w="${x.id}" data-t="1A">${inl(x.q.split('\n')[0])}</a><span>${x.u}, 1A</span></div>`).join('')}${f.map(x=>`<div class="row"><a href="#/q" data-w="${x.id}" data-t="${x.pt}">${inl(x.t)}</a><span>${x.u}, ${got(x)}/${mark(x)}점</span></div>`).join('')}`:`<p class="empty">틀린 문제가 여기에 모입니다. <a href="#/q">실전 문제</a>를 풀어 보세요.</p>`}`;
 $$('[data-w]').forEach(a=>a.onclick=()=>{S.f={u:'all',t:a.dataset.t,s:'all'};S.set=[a.dataset.w];S.qi=0;S.show=0;S.keep=1;if(a.dataset.t!='1A')delete S.frq[a.dataset.w];save()})}

function route(){const [,r='',a,b]=cur.split('/');chrome(r);if(r!='x')clearInterval(timer);if(r=='c')return concept(a,b);if(r=='v'&&D3){scrollTo(0,0);return gallery()}sideNav(null);
 if(r=='q')practice();else if(r=='x')exam();else if(r=='w')wrong();else home();scrollTo(0,0)}
addEventListener('hashchange',()=>{cur=location.hash;route()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();cur=a.getAttribute('href');try{if(location.hash!=cur)history.pushState(null,'',cur)}catch(_){}route()});
$$('.lv button').forEach(b=>b.onclick=async()=>{if(b.dataset.lv==S.lv)return;if(ex&&!ex.done&&!await ask('과정을 바꾸면 지금 보는 시험이 끝납니다. 바꿀까요?','바꾸기'))return;ex=null;S.ex=null;S.lv=b.dataset.lv;S.qi=0;S.show=0;save();const h=cur.split('/');if(h[1]=='c'&&h[3]){cur='#/c/'+h[2];try{history.replaceState(null,'',cur)}catch(_){}}route()});
$('#theme').onclick=()=>{S.theme={auto:'light',light:'dark',dark:'auto'}[S.theme];save();chrome(cur.split('/')[1]||'');if(D3)D3.theme()};
window.__app={inl,block,order,ok,get S(){return S}};
route();
if('serviceWorker' in navigator&&document.querySelector('link[rel=manifest]')&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
