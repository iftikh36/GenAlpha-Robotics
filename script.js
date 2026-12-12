/* GenAlpha Robotics: shared interactions (nav, reveal, counters, filters, mentor demo, forms) */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
/* Navigation */
const b=$('.burger'),nv=$('.nv');b.onclick=()=>b.setAttribute('aria-expanded',nv.classList.toggle('open'));
$$('.dd>button').forEach(x=>x.onclick=e=>{e.stopPropagation();x.setAttribute('aria-expanded',x.parentElement.classList.toggle('open'))});
document.addEventListener('click',()=>$$('.dd.open').forEach(d=>d.classList.remove('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){nv.classList.remove('open');$$('.dd.open').forEach(d=>d.classList.remove('open'))}});
/* Scroll-triggered reveal, counters and progress bars */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);
 if(t.classList.contains('rv')){t.classList.add('in');setTimeout(()=>t.classList.remove('rv','in'),800)}
 if(t.dataset.count){const n=+t.dataset.count;if(calm){t.textContent=n;return}let i=0;const id=setInterval(()=>{i++;t.textContent=i;if(i>=n)clearInterval(id)},900/n)}
 if(t.dataset.w)t.style.width=t.dataset.w+'%'}),{threshold:.2});
$$('.rv,[data-count],[data-w]').forEach(x=>io.observe(x));
/* Hero tilt */
const v=$('.tilt');if(v&&!calm)v.parentElement.addEventListener('mousemove',e=>{const r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;v.style.transform='perspective(700px) rotateY('+x*14+'deg) rotateX('+-y*14+'deg)'});
/* Expand cards */
$$('[data-tg]').forEach(x=>x.onclick=()=>{const m=x.nextElementSibling,o=m.hidden;m.hidden=!o;x.setAttribute('aria-expanded',o);x.textContent=o?'Hide details':x.dataset.l||(x.dataset.l=x.textContent,x.textContent)});
$$('[data-tg]').forEach(x=>x.dataset.l=x.textContent);
$$('[data-tg]').forEach(x=>x.onclick=()=>{const m=x.nextElementSibling,o=m.hidden;m.hidden=!o;x.setAttribute('aria-expanded',o);x.textContent=o?'Hide':x.dataset.l});
/* Filters (programmes by level, showcase by type) */
$$('.flt').forEach(f=>{const items=$$('[data-c]',f.parentElement);$$('button',f).forEach(bt=>bt.onclick=()=>{$$('button',f).forEach(x=>x.setAttribute('aria-pressed',x===bt));items.forEach(i=>i.hidden=!(bt.dataset.f==='all'||i.dataset.c.toLowerCase()===bt.dataset.f))})});
/* AI mentor demo: replace reply() with a call to your AI API (keep it async) */
const T=[[/motor|wheel/,'Check the motor driver\'s power, join the grounds, confirm the pins in your code, then test one motor at a time. Which driver are you using?'],[/sensor|distance/,'Wire VCC, GND and signal, then print the raw reading before using it. What does it print now?'],[/python|error|code|bug/,'Read the first error line, check spelling and brackets, then share the exact message (no personal details). What were you expecting?'],[/machine learning|\bai\b/,'Machine learning means a computer finds patterns in examples instead of following hand-written rules. Want to try sorting examples yourself?'],[/led|light/,'Check the LED direction, add a resistor and confirm the pin number. Does it stay off or stay on?']];
const reply=async q=>{await new Promise(r=>setTimeout(r,calm?0:700));return(T.find(([r])=>r.test(q.toLowerCase()))||[0,'Break it into small steps: check power and connections, then test one part at a time. What did you expect, and what happened?'])[1]};
$$('.chat').forEach(c=>{const log=$('.log',c),inp=$('input',c),add=(t,k)=>{const p=document.createElement('p');p.className=k;if(t)p.textContent=t;else p.innerHTML='<span class="dots"><span></span><span></span><span></span></span>';log.append(p);log.scrollTop=log.scrollHeight;return p},ask=async q=>{q=q.trim();if(!q)return;add(q,'u');const p=add('','b');p.textContent=await reply(q);log.scrollTop=log.scrollHeight};
 $('form',c).onsubmit=e=>{e.preventDefault();ask(inp.value);inp.value=''};$$('[data-q]',c).forEach(x=>x.onclick=()=>ask(x.dataset.q))});
/* Forms: front-end validation only */
$$('.frm').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
 $$('[required]',f).forEach(i=>{const bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));i.setAttribute('aria-invalid',bad);const m=i.parentElement.querySelector('.er');if(m)m.textContent=bad?'Please enter your '+(i.dataset.n||'details'):'';if(bad)ok=false});
 if(!ok){$('[aria-invalid=true]',f).focus();return}const s=$('.ok',f);f.reset();s.hidden=false;s.focus()}));
})();
