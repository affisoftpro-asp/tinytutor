
// Dialogs
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('[data-swap]').forEach(b=>b.addEventListener('click',()=>{b.closest('dialog').close();document.getElementById(b.dataset.swap).showModal();}));
// Demo only: after login/signup, show the profile picker (replace with real API calls)
['signupForm','loginForm'].forEach(id=>document.getElementById(id).addEventListener('submit',e=>{
  e.preventDefault();e.target.closest('dialog').close();document.getElementById('profileDlg').showModal();
}));

// Mobile menu
const nav=document.getElementById('nav'),mb=document.getElementById('menuBtn');
mb.addEventListener('click',()=>{const o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

// Language toggle (EN / Hindi) for elements with data-en / data-hi
let hi=false;
document.getElementById('langBtn').addEventListener('click',()=>{
  hi=!hi;document.documentElement.lang=hi?'hi':'en';
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=hi?el.dataset.hi:el.dataset.en);
});

// Age filter
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
  document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===c));
  document.querySelectorAll('#subjGrid .card').forEach(card=>{
    card.hidden=!(c.dataset.age==='all'||card.dataset.ages.split(' ').includes(c.dataset.age));
  });
}));

// Quiz demo
document.querySelectorAll('#opts .opt').forEach(o=>o.addEventListener('click',()=>{
  const ok=o.dataset.v==='7',m=document.getElementById('qmsg');
  document.querySelectorAll('#opts .opt').forEach(x=>x.classList.remove('ok','no'));
  o.classList.add(ok?'ok':'no');
  m.textContent=ok?'Correct! You earned a star ⭐':'Not quite. Try again!';
}));

const say=(t,l)=>{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=l||'en-IN';u.rate=.8;speechSynthesis.speak(u)};
document.querySelectorAll('[data-say]').forEach(b=>b.addEventListener('click',()=>say(b.dataset.say,b.dataset.lang)));
const qz=document.getElementById('qz');
if(qz&&window.QUIZ){let i=0,s=0,lock=false;const show=()=>{if(i>=QUIZ.length){qz.innerHTML=`<h3>Done! Score: ${s}/${QUIZ.length}</h3><p class="stars">${'★'.repeat(s)}${'☆'.repeat(QUIZ.length-s)}</p><button class="btn" onclick="location.reload()">Play again</button>`;return}
const[q,o,a]=QUIZ[i];qz.innerHTML=`<h3>Question ${i+1} of ${QUIZ.length}</h3><p><strong>${q}</strong></p><div class="opts">${o.map((x,k)=>`<button class="opt" data-k="${k}">${x}</button>`).join('')}</div><p id="qm" role="status"></p>`;
const bs=qz.querySelectorAll('.opt');bs.forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const ok=+b.dataset.k===a;if(ok)s++;b.classList.add(ok?'ok':'no');bs[a].classList.add('ok');qz.querySelector('#qm').textContent=ok?'Correct! ⭐':'Good try!';setTimeout(()=>{lock=false;i++;show()},1100)})};show()}
const tb=document.getElementById('tbl'),tn=document.getElementById('tn');
if(tb){const r=()=>{const n=+tn.value;tb.innerHTML=[...Array(10)].map((_,k)=>`<p>${n} × ${k+1} = <strong>${n*(k+1)}</strong></p>`).join('')};tn.onchange=r;r()}
const mem=document.getElementById('mem');
if(mem){const E=['🐶','🐱','🐘','🦁','🐸','🐼','🦋','🐠'],mvEl=document.getElementById('mv'),win=document.getElementById('win');let first=null,lock=false,mv=0,done=0;
const init=()=>{mem.innerHTML='';first=null;lock=false;mv=0;done=0;mvEl.textContent=0;[...E,...E].sort(()=>Math.random()-.5).forEach(e=>{const b=document.createElement('button');b.className='mc';b.setAttribute('aria-label','Card');b.onclick=()=>{if(lock||b.classList.contains('on')||b.classList.contains('done'))return;b.classList.add('on');b.textContent=e;if(!first){first=b;return}mv++;mvEl.textContent=mv;if(first.textContent===e){first.classList.replace('on','done');b.classList.replace('on','done');first=null;if(++done===8)win.textContent='You won in '+mv+' moves! 🎉'}else{lock=true;const f=first;first=null;setTimeout(()=>{[f,b].forEach(x=>{x.classList.remove('on');x.textContent=''});lock=false},800)}};mem.appendChild(b)})};
document.getElementById('again').onclick=()=>{win.textContent='';init()};init()}
const cv=document.getElementById('board');
if(cv){const c=cv.getContext('2d');let col='#E5484D',sz=8,d=false;c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);c.lineCap='round';c.lineJoin='round';
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};
cv.onpointerdown=e=>{d=true;const[x,y]=pos(e);c.beginPath();c.moveTo(x,y);c.strokeStyle=col;c.lineWidth=sz;c.lineTo(x+.1,y);c.stroke();cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!d)return;const[x,y]=pos(e);c.lineTo(x,y);c.stroke()};
cv.onpointerup=cv.onpointercancel=()=>{d=false};
document.querySelectorAll('.sw').forEach(s=>s.onclick=()=>{col=s.dataset.c;document.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed',x===s))});
document.getElementById('sz').oninput=e=>{sz=+e.target.value};
document.getElementById('clr').onclick=()=>{c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height)};
document.getElementById('save').onclick=()=>{const a=document.createElement('a');a.download='my-drawing.png';a.href=cv.toDataURL();a.click()}}
