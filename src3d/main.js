import S from './scenes.js';
import * as T from './scenes.js';
import {View,gl,views,wake,calm} from './engine.js';
const play='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>';
const sup=s=>s.replace(/\^\{([^}]*)\}/g,'<sup>$1</sup>').replace(/_([a-z])/g,'<sub>$1</sub>');
const fmt=s=>window.INL?window.INL(s):s;
function mount(host,key,o0){const D=S[key];if(!D)return false;const st={o:o0||D.o||(D.opts&&D.opts[0][0]),t:{},x:0};(D.tg||[]).forEach(t=>st.t[t[0]]=!!t[2]);const SL=D.sls||(D.sl?[{k:'x',...D.sl}]:[]);SL.forEach(q=>st[q.k]=q.v);
 const id='v3'+Math.random().toString(36).slice(2,8);
 host.innerHTML=`<figure class="vis v3" aria-label="3D 모형: ${D.n}"><div class="v3h"><b>3D ${fmt(D.n)}</b><button class="btn g s" data-big>크게 보기</button></div>
 ${D.opts?(D.sel||D.opts.length>7?`<label class="pick"><span>보기</span><select data-o>${D.opts.map(([k,n])=>`<option value="${k}" ${k==st.o?'selected':''}>${n}</option>`).join('')}</select></label>`:`<div class="seg" role="group" aria-label="보기 선택">${D.opts.map(([k,n])=>`<button data-o="${k}">${sup(n)}</button>`).join('')}</div>`):''}
 <div class="v3s"><canvas tabindex="0" role="img" aria-label="${D.n}. 화살표 키로 돌리고 +와 −로 확대한다"></canvas><button class="v3r" data-home aria-label="처음 각도로">처음 각도</button><button class="v3r v3w" data-halt hidden>움직임 멈춤</button></div>
 ${SL.map(q=>`<div class="v3x" data-x="${q.k}">${q.play?`<button class="v3p" data-play aria-label="재생">${play}</button>`:''}<label class="rng" for="${id+q.k}"><span>${q.n}</span></label><input id="${id+q.k}" type="range" min="${q.min}" max="${q.max}" step="${q.st||1}" value="${q.v}"></div>`).join('')}
 ${D.tg?`<div class="ctl">${D.tg.map(([k,n,v])=>`<label class="ck" data-tw="${k}"><input type="checkbox" data-t="${k}" ${v?'checked':''}> ${n}</label>`).join('')}</div>`:''}
 <p class="read" aria-live="polite"></p><figcaption>${D.cap} <span class="v3tip"></span></figcaption></figure>`;
 const f=host.firstElementChild,$=(q)=>f.querySelector(q),$$=q=>[...f.querySelectorAll(q)];if(!gl()){$('.v3s').innerHTML='<p class="empty">이 브라우저에서는 3D(WebGL)를 쓸 수 없습니다.</p>';return false}
 const v=new View(f,D);v.key=key;v.st=st;const tip=()=>{$('.v3tip').textContent=matchMedia('(pointer:coarse)').matches&&!v.big?'옆으로 밀면 돌아간다. 위아래로 돌리거나 확대하려면 "크게 보기"를 누른다.':v.big?'끌어서 돌리고, 두 손가락이나 휠로 확대한다.':'끌어서 돌린다.'};tip();
 let halt=calm();const say=t=>{if(t!=null&&t!==v.said){v.said=t;$('.read').innerHTML=fmt(t)}};let first=true;
 const sync=()=>{$$('button[data-o]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o==st.o));(D.tg||[]).forEach(t=>{if(t[3])$(`[data-tw=${t[0]}]`).style.display=t[3](st.o)?'':'none'});SL.forEach(q=>{if(q.when)$(`[data-x=${q.k}]`).style.display=q.when(st.o)?'':'none'})};
 const build=(keep)=>{const q=v.root.quaternion.clone(),z=v.zoom;v.clear();v.move=null;say(D.build(v,st));if(keep){v.root.quaternion.copy(q);v.zoom=z}v.held=halt?v.anim:null;if(halt)v.anim=null;const h=$('[data-halt]');h.hidden=!(v.anim||v.held);h.textContent=halt?'움직이기':'움직임 멈춤';sync();v.dirty=true;wake()};$('[data-halt]').onclick=()=>{halt=!halt;if(halt){v.held=v.anim;v.anim=null}else{v.anim=v.held;wake()}$('[data-halt]').textContent=halt?'움직이기':'움직임 멈춤'};v.build=()=>build(true);build();
 const stop=()=>{v.play=null;const b=$('[data-play]');if(b){b.innerHTML=play;b.setAttribute('aria-label','재생')}};
 const pick=k=>{stop();st.o=k;if(D.sl&&D.sl.play)st.x=D.sl.when?D.sl.max:D.sl.min;if(D.sl){const i=$('input[type=range]');if(i)i.value=st.x}build(D.keep)};
 $$('button[data-o]').forEach(b=>b.onclick=()=>pick(b.dataset.o));if($('select[data-o]'))$('select[data-o]').onchange=e=>pick(e.target.value);
 $$('[data-t]').forEach(c=>c.onchange=()=>{stop();st.t[c.dataset.t]=c.checked;build(true)});
 SL.forEach(q=>{const i=$('#'+id+q.k);i.oninput=()=>{stop();st[q.k]=+i.value;if(v.move)say(v.move());else build(true);v.dirty=true;wake()};const b=$(`[data-x=${q.k}] [data-play]`);if(b)b.onclick=()=>{if(v.play)return stop();v.spin=false;if(st[q.k]>=q.max)st[q.k]=q.min;let x=st[q.k],lastx=-1;b.innerHTML='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true"><path d="M5 3h4v14H5zM11 3h4v14h-4z" fill="currentColor"/></svg>';b.setAttribute('aria-label','멈춤');const go=dt=>{x=Math.min(q.max,x+dt*(q.max-q.min)/5);const y=Math.round(x/(q.st||1))*(q.st||1);if(y!=lastx||v.move){lastx=y;st[q.k]=v.move?x:y;i.value=y;if(v.move)say(v.move());else{build(true);v.play=go}}if(x>=q.max){st[q.k]=q.max;stop()}};v.play=go;wake()}});
 $('[data-home]').onclick=()=>v.home();
 const big=on=>{v.big=on;f.classList.toggle('big',on);document.documentElement.classList.toggle('v3lock',on);$('[data-big]').textContent=on?'닫기':'크게 보기';tip();v.dirty=true;wake();$('[data-big]').focus({preventScroll:true})};$('[data-big]').onclick=()=>big(!v.big);f.addEventListener('keydown',e=>{if(e.key=='Escape'&&v.big)big(false)});
 return true}
const at={};Object.entries(S).forEach(([k,d])=>d.at.forEach(c=>at[c]=k));
const START={'S2.3-2':'m','S2.4-2':'a'};
window.V3D={S,at,rep:k=>!!S[k].rep,ok:()=>!!gl(),mount:(h,k,c)=>mount(h,k,START[c]),theme(){views.forEach(v=>v.build&&v.build())},views,T};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>setTimeout(()=>V3D.theme(),30));
