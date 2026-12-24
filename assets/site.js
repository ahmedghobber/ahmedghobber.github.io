/* ahmedghobber.com: menu, lesson links, quick check, copy buttons, contact form */
{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// a small movement, once: on scroll or tap where there is no mouse
const play=x=>{x.classList.remove('play');requestAnimationFrame(()=>{x.classList.add('play');clearTimeout(x.pt);x.pt=setTimeout(()=>x.classList.remove('play'),900)})};
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;const x=e.target.closest('.acts a,.acts button,.px,.pill,.btn,.lift,.reads a,.terms>div,.pack li,.menu-btn,summary,.online a,.path3 li');if(x)play(x)});
// phone menu
const h=$('header.site'),mb=$('.menu-btn');
if(mb){const set=o=>{h.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>set(!h.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&h.classList.contains('open')){set(false);mb.focus()}});
addEventListener('click',e=>{if(!h.contains(e.target))set(false)});
matchMedia('(min-width:900px)').addEventListener('change',()=>set(false))}
// old links to one lesson or part: open the list and show it
const all=$('.all');
if(all){const cs=$$('.cats details'),m=matchMedia('(max-width:760px)'),f=()=>cs.forEach((d,i)=>d.open=!m.matches||!i);f();m.addEventListener('change',f);
cs.forEach(d=>{const s=$('summary',d);s.addEventListener('click',e=>{if(!m.matches)e.preventDefault();else if(!d.open)cs.forEach(x=>x!==d&&(x.open=false))})});const tab=()=>cs.forEach(d=>$('summary',d).tabIndex=m.matches?0:-1);tab();m.addEventListener('change',tab);
// drawings move once when the list opens, or when a subject opens on a phone
const go=e=>play(e.closest('details'));
if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{o.unobserve(e.target);setTimeout(()=>go(e.target),200+i*160)}),{threshold:1}),ds=$$('.cats .draw');all.addEventListener('toggle',()=>ds.forEach(d=>all.open?o.observe(d):o.unobserve(d)));cs.forEach(d=>$('summary',d).addEventListener('click',()=>m.matches&&!d.open&&go($('.draw',d))))}
// preview: pictures of the files in the lesson, loaded only after a press
const pk=$('.peek');if(pk&&pk.showModal){const ps=$('.ps',pk),pt=$('.pt',pk),dl=$('.pf a',pk),rtl=document.dir==='rtl';let k,C,n,name;
const show=i=>{n=(i+C.length)%C.length;const g=new Image(1200,1200);g.alt=C[n]+': '+name;g.src=pk.dataset.base+k+'/'+(n+1)+'.webp';ps.replaceChildren(g);$('.pn b',pk).textContent=C[n];$('.pn span',pk).textContent=(n+1)+' / '+C.length;[...pt.children].forEach((b,x)=>x===n?b.setAttribute('aria-current',true):b.removeAttribute('aria-current'))};
$$('[data-look]').forEach(b=>{b.hidden=false;b.onclick=()=>{const li=b.closest('li'),a=$('a',li);k=b.dataset.look;name=$('.lt',li).textContent;C=JSON.parse(pk.dataset.cap).filter((c,x)=>x!==5||k.startsWith('voc'));$('h2',pk).textContent=name;dl.href=a.href;if(a.download)dl.download=a.download;dl.setAttribute('aria-label',a.getAttribute('aria-label'));
pt.replaceChildren(...C.map((c,x)=>{const t=document.createElement('button');t.type='button';t.setAttribute('aria-label',c);t.title=c;t.style.background=`url(${pk.dataset.base}${k}/t.webp) ${x*100/(C.length-1)}% 0/${C.length*100}% 100%`;t.onclick=()=>show(x);return t}));show(0);pk.showModal()}});
$('.ph .px',pk).onclick=()=>pk.close();$('.pp',pk).onclick=()=>show(n-1);$('.pq',pk).onclick=()=>show(n+1);let x0;ps.addEventListener('touchstart',e=>x0=e.touches.length>1?null:e.touches[0].clientX,{passive:true});ps.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40&&(!window.visualViewport||visualViewport.scale<1.05))show(n+(d<0!==rtl?1:-1));x0=null});
pk.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();show(n+(rtl?-d:d))}});pk.addEventListener('click',e=>{if(e.target===pk)pk.close()})}
const jump=()=>{const c=location.hash.length>1&&document.getElementById(location.hash.slice(1));if(!c||!all.contains(c))return;for(let p=c;p&&p!==document;p=p.parentNode)if(p.localName==='details')p.open=true;const li=c.localName==='li';c.scrollIntoView({block:li?'center':'start'});if(li){c.classList.add('hit');setTimeout(()=>c.classList.remove('hit'),2500)}};
jump();addEventListener('hashchange',jump)}
// match the words: tap one, tap its match, a line joins them
const mt=$('.match');
if(mt){const P=$('#play');P.hidden=false;const D=mt.dataset,R=JSON.parse(D.rounds),Q=JSON.parse(D.tasks),C=$$('div',mt),V=$('svg',mt),K=$('.task',P),S=$('.say2',P),N=$('.link',P);let r=0,pick,ties=[];
const mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const draw=()=>ties.forEach(([a,b,l])=>{const o=mt.getBoundingClientRect(),x=a.getBoundingClientRect(),y=b.getBoundingClientRect();[['x1',x.right-o.left-1],['y1',x.top+x.height/2-o.top],['x2',y.left-o.left+1],['y2',y.top+y.height/2-o.top]].forEach(([k,v])=>l.setAttribute(k,v))});
const start=i=>{r=i;pick=null;ties=[];V.replaceChildren();N.hidden=true;K.textContent=Q[i];S.textContent=D.how;let o;do o=mix([0,1,2]);while(o.some((v,x)=>v===x&&x===1)||o.every((v,x)=>v===x));
C.forEach((c,s)=>c.replaceChildren(...(s?o:[0,1,2]).map(x=>{const b=document.createElement('button'),t=document.createElement('span');b.type='button';t.textContent=R[i][x][s];b.append(t);b.dataset.p=x;b.dataset.s=s;b.setAttribute('aria-pressed',false);b.onclick=()=>tap(b);return b})))};
const tap=b=>{if(b.classList.contains('ok'))return;const a=pick;if(a)a.setAttribute('aria-pressed',false);if(!a||a.dataset.s===b.dataset.s){pick=a===b?null:b;b.setAttribute('aria-pressed',!!pick);return}
pick=null;if(a.dataset.p!==b.dataset.p){S.textContent=D.no;return}
[a,b].forEach(x=>{x.classList.add('ok');x.setAttribute('aria-disabled',true)});const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('pathLength',1);V.append(l);ties.push(a.dataset.s==='0'?[a,b,l]:[b,a,l]);draw();S.textContent=ties.length<3?D.how:D.done;if(ties.length===3){N.textContent=r<2?D.next:D.again;N.hidden=false}};
N.onclick=()=>{start((r+1)%3);$('button',mt).focus({preventScroll:true})};addEventListener('resize',draw);start(0)}
// quick check
$$('.quiz fieldset').forEach(f=>$$('button',f).forEach(b=>b.onclick=()=>{const ok='ok' in b.dataset,p=$('.fb',f),q=f.closest('.quiz').dataset;$$('button',f).forEach(x=>x.classList.remove('bad','good'));b.classList.add(ok?'good':'bad');p.className='fb '+(ok?'g':'n');p.textContent=ok?q.ok:q.no}));
// copy buttons
$$('[data-copy]').forEach(b=>{b.hidden=!navigator.clipboard;b.onclick=()=>{const s=$('span',b),t=s.textContent,v=b.dataset.copy;navigator.clipboard.writeText(v==='url'?$('link[rel=canonical]').href:$(v).textContent.trim()).then(()=>{s.textContent=b.dataset.done;setTimeout(()=>s.textContent=t,2000)}).catch(()=>{})}});
// key findings: the line draws once. phones: small drawings move once as they come into view
if('IntersectionObserver' in window){const T=matchMedia('(hover:none)').matches,o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const x=e.target;o.unobserve(x);setTimeout(()=>play(x),200)}),{threshold:1,rootMargin:'0px 0px -12% 0px'}),v=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');v.disconnect()}}),{threshold:.3});const p=$('.path3');if(p){p.classList.add('wait');v.observe(p)}if(T)$$('.reads a,.games a,.acts a,.acts button,.pack li,.terms>div,.path3 li:last-child,.online a,.share .pill,.all>summary').forEach(a=>o.observe(a))}
// contact form
const f=$('form.cform');
if(f){const ok=$('#sent'),bad=$('#sendfail'),b=$('button',f),t=b.textContent;
f.onsubmit=e=>{e.preventDefault();ok.classList.remove('show');bad.classList.remove('show');b.disabled=true;b.textContent=f.dataset.wait;const d=Object.fromEntries(new FormData(f));delete d.redirect;
const say=m=>{m.classList.add('show');m.scrollIntoView({block:'center'})};
fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(r=>r.json().then(j=>{if(!r.ok||String(j.success)!=='true')throw 0})).then(()=>{f.reset();say(ok)}).catch(()=>say(bad)).finally(()=>{b.disabled=false;b.textContent=t})}}
}
