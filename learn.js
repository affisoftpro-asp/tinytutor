(function(){
const SUB=[['english','English'],['hindi','हिंदी'],['maths','Maths'],['evs','EVS'],['science','Science'],['sst','Social Science'],['gk','GK'],['physics','Physics'],['chemistry','Chemistry'],['biology','Biology'],['accounts','Accountancy'],['business','Business Studies'],['economics','Economics'],['history','History'],['polsci','Political Science'],['geography','Geography'],['psychology','Psychology'],['sociology','Sociology'],['computer','Computer'],['sanskrit','Sanskrit'],['other','Other Activities']],SN=Object.fromEntries(SUB);
const OFFER=k=>k<=5?['english','hindi','maths','evs','computer','gk','other']:k<=10?['english','hindi','maths','science','sst','sanskrit','computer','gk','other']:['english','maths','physics','chemistry','biology','accounts','business','economics','history','polsci','geography','psychology','sociology','computer','gk','other'];
const SY=(c,x)=>(window.SYL||[]).filter(r=>r[0]===c&&r[1]===x).flatMap(r=>r[3]).filter((v,i,a)=>a.indexOf(v)===i);
const norm=t=>t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').split(/\s+/).filter(w=>w&&!['and','of','the','in'].includes(w));
const find=(top,c,x)=>CUR.slice().sort((p,q)=>!!q.rich-!!p.rich).find(y=>y.s===x&&y.c.includes(c)&&((y.k||[]).includes(top)||(()=>{const a=norm(top),b=norm(y.t);return a.length&&b.length&&(a.every(w=>b.includes(w))||b.every(w=>a.includes(w)))})()));
const st=(c,x)=>{const t=SY(c,x);return [t.filter(z=>find(z,c,x)).length,t.length]};
const tp=(t,c,x)=>t.map(z=>{const h=find(z,c,x);return h?`<a class="tp ok" href="#${h.id}">✅ ${z}</a>`:`<span class="tp">⏳ ${z}</span>`}).join('');
function topicsPanel(){if(!cl)return '';const t=SY(cl,sb);if(!t.length)return '<p class="sub">Syllabus topics for this subject and class are not added yet.</p>';const [r,n]=st(cl,sb);return `<div class="panel" style="margin-bottom:24px"><h3>Syllabus: Class ${cl} ${SN[sb]} (${r} of ${n} topics ready)</h3><p class="topics">${tp(t,cl,sb)}</p></div>`}
function syllabus(){$('filters').hidden=true;document.title='Syllabus | TinyTutor';
 if(!cl){app.innerHTML='<p>Choose a class first.</p><a class="btn" href="#">Back</a>';return}
 let tot=0,rd=0,h='';OFFER(cl).forEach(x=>{const t=SY(cl,x);if(!t.length)return;const [r,n]=st(cl,x);tot+=n;rd+=r;h+=`<div class="sec"><h2>${SN[x]} <small>(${r}/${n} ready)</small></h2><p class="topics">${tp(t,cl,x)}</p></div>`});
 app.innerHTML=`<p class="noprint"><a href="classes.html" class="btn sm alt">◀ All classes</a> <a href="#" class="btn sm alt">Chapters</a> <button class="btn sm" onclick="print()">⬇ Download syllabus (PDF)</button></p><h2>Class ${cl} syllabus</h2><p><strong>${rd} of ${tot} topics ready.</strong> ✅ opens the lesson, ⏳ is still being written.</p>${cl===9?'<p class="call">Class 9: CBSE introduced a new NCF-2023-aligned scheme for 2026–27. Check the new official curriculum before relying on this list.</p>':''}`+h}
const $=id=>document.getElementById(id),app=$('app');let sb='english',cl=+(new URLSearchParams(location.search).get('class'))||0,lv='All';
const chips=(el,items,cur,fn)=>{el.innerHTML='';items.forEach(([v,t])=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.setAttribute('aria-pressed',String(v===cur));b.onclick=()=>fn(v);el.appendChild(b)})};
const cr=c=>c.c.length>1?`Class ${c.c[0]}–${c.c[c.c.length-1]}`:`Class ${c.c[0]}`;
const blocks=a=>'<div class="blocks2">'+a.map(([w,l],i)=>`<div class="wb c${i%6}"><b>${w}</b><small>${l}</small></div>`).join('')+'</div>';
const cards=d=>'<div class="cardgrid">'+d.cards.map(([t,l,sy],i)=>`<button class="wb c${i%6} tcard" data-say="${sy||l}" data-lang="${d.lang||'en-IN'}"><b>${t}</b><small>${l}</small></button>`).join('')+'</div>';
const say=(t,l)=>{if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=l||'en-IN';u.rate=.8;const v=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().replace('_','-').startsWith(u.lang.slice(0,2).toLowerCase()));if(v)u.voice=v;speechSynthesis.speak(u)};
const timeline=a=>`<svg viewBox="0 0 600 120" role="img" aria-label="Timeline"><line x1="30" y1="55" x2="570" y2="55" stroke="#1F2A5A" stroke-width="4"/>${[100,300,500].map((x,i)=>`<circle cx="${x}" cy="55" r="16" fill="${['#FF9331','#2FB872','#7C5CFA'][i]}" stroke="#1F2A5A" stroke-width="3"/><text x="${x}" y="105" text-anchor="middle" font-size="22" font-weight="700" fill="#1F2A5A">${a[i]}</text>`).join('')}</svg>`;
const diagram=d=>Array.isArray(d)?d.map(x=>`<figure>${diagram(x)}${x.cap?`<figcaption>${x.cap}</figcaption>`:''}</figure>`).join(''):d.cards?cards(d):d.blocks?blocks(d.blocks):d.tl?timeline(d.tl):d.img?`<img class="dimg" src="${d.img}" alt="${d.alt||''}" onerror="this.outerHTML='<p class=sub>Add the picture at ${d.img} to show it here.</p>'">`:d.svg||'';
const mcq=l=>l.map(([q,o,a],i)=>`<div class="mq" data-a="${a}"><p><strong>${i+1}. ${q}</strong></p><div class="opts">${o.map((x,k)=>`<button class="opt" data-k="${k}">${x}</button>`).join('')}</div><p class="fb" role="status"></p></div>`).join('')+`<p><strong>Score: <span id="ms">0</span>/${l.length}</strong></p>`;
function matrix(){let t='<div class="sec noprint"><h2>Chapters ready (class by class)</h2><p class="sub">A number like 2/7 means 2 of the 7 syllabus topics from your CBSE outline are ready as full lessons. A blank means that subject is not in that class.</p><div style="overflow-x:auto"><table class="mat"><tr><th>Class</th>'+SUB.map(s=>`<th>${s[1]}</th>`).join('')+'</tr>';
for(let k=1;k<=12;k++){const of=OFFER(k);t+=`<tr><th>${k}</th>`+SUB.map(([s])=>{if(!of.includes(s))return '<td class="na"></td>';const n=CUR.filter(c=>c.s===s&&c.c.includes(k)).length,[rd,tt]=st(k,s);return `<td><button class="mc2" data-s="${s}" data-c="${k}">${tt?rd+'/'+tt:(n||'–')}</button></td>`}).join('')+'</tr>'}
return t+'</table></div></div>'}
function home(){
 $('filters').hidden=false;document.title='Class-wise Learning | TinyTutor';
 chips($('st'),SUB,sb,v=>{sb=v;home()});
 chips($('ct'),[[0,'All classes'],...[...Array(12)].map((_,i)=>[i+1,'Class '+(i+1)])],cl,v=>{cl=v;home()});
 chips($('lt'),['All','Basic','Intermediate','Advanced'].map(x=>[x,x]),lv,v=>{lv=v;home()});
 const items=CUR.filter(c=>c.s===sb&&(!cl||c.c.includes(cl))&&(lv==='All'||c.l===lv));
 let h='';
 if(sb==='hindi')h+='<p><a class="btn sm" href="hindi.html">वर्णमाला सीखो ▶</a> <a class="btn sm alt" href="matra.html">मात्रा सीखो ▶</a></p>';
 if(sb==='gk')h+='<div class="panel" style="margin-bottom:24px"><h3>Trending &amp; New</h3>'+(NEWS.length?NEWS.map(n=>`<p><strong>${n.t}</strong> <small>(${n.date})</small><br>${n.s}</p>`).join(''):'<p>No current-affairs items added yet. Add this month’s items to NEWS in curriculum.js.</p>')+'</div>';
 if(cl)h+='<p><a class="btn alt sm" href="#syllabus">📚 Full syllabus of Class '+cl+'</a></p>';h+=topicsPanel();h+=items.length?`<p><a class="btn coral sm" href="#test">📝 Take a timed test on these chapters</a></p><div class="grid">${items.map(c=>`<a class="chcard" href="#${c.id}"><span class="lv ${c.l}">${c.l}</span><h3>${c.t}</h3><p>${cr(c)}</p></a>`).join('')}</div>`:'<div class="panel"><h3>Coming soon</h3><p>No chapters here yet. More are being added class by class.</p></div>';
 app.innerHTML=h+matrix();
}
function chap(c){if(c.rich)return chapRich(c);
 $('filters').hidden=true;document.title=c.t+' | TinyTutor';
 const L=a=>a.map(x=>`<li>${x}</li>`).join('');
 app.innerHTML=`<p class="noprint"><a href="#" class="btn sm alt">◀ All chapters</a> <button class="btn sm" id="pdf">⬇ Download notes (PDF)</button></p><article class="chap"><p class="crumb">${SN[c.s]} · ${cr(c)} · ${c.l}</p><h2>${c.t}</h2>
 <div class="sec"><h3>Explanation</h3>${c.e.map(p=>`<p>${p}</p>`).join('')}</div>${c.d?`<div class="sec"><h3>Diagram</h3>${diagram(c.d)}</div>`:''}
 <div class="sec"><h3>Examples</h3><ul class="ex">${L(c.x)}</ul></div><div class="sec"><h3>Key notes</h3><ul>${L(c.n)}</ul></div>
 <div class="sec"><h3>Practice</h3>${c.p.map(([q,a],i)=>`<details><summary>${i+1}. ${q}</summary><p><strong>Answer:</strong> ${a}</p></details>`).join('')}</div>
 <div class="sec noprint"><h3>MCQ quiz</h3>${mcq(c.m)}</div><div class="sec"><h3>FAQ</h3>${c.f.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></article>`;
 extras(c);$('pdf').onclick=()=>doPrint('notes');scrollTo(0,0)}
function extras(c){const A=app.querySelector('.chap'),box=(t,x)=>`<div class="call"><strong>${t}</strong> ${x}</div>`,L=a=>a.map(x=>`<li>${x}</li>`).join('');
 let top=c.o?`<div class="call"><strong>Learning objectives</strong><ul>${L(c.o)}</ul></div>`:'';if(c.w)top+=box('Warm-up:',c.w);A.querySelector('h2').insertAdjacentHTML('afterend',top);
 let mid='';if(c.tip)mid+=box('💡 Quick tip:',c.tip);if(c.fact)mid+=box('🔎 Fact to know:',c.fact);if(c.th)mid+=box('🤔 Think wisely:',c.th);
 if(c.mm)mid+=`<div class="sec"><h3>Mental maths</h3>${c.mm.map(([q,a],i)=>`<details><summary>${i+1}. ${q}</summary><p><strong>Answer:</strong> ${a}</p></details>`).join('')}</div>`;
 if(c.act)mid+=`<div class="sec"><h3>Activity</h3><p>${c.act}</p></div>`;if(c.pn)mid+=box('👩‍🏫 Teacher / parent note:',c.pn);
 const sc=A.querySelectorAll('.sec');sc[sc.length-1].insertAdjacentHTML('beforebegin',mid)}
app.addEventListener('click',e=>{const sy=e.target.closest('[data-say]');if(sy){say(sy.dataset.say,sy.dataset.lang);return}const o=e.target.closest('.mq .opt');
 if(o){const q=o.closest('.mq');if(q.dataset.done)return;q.dataset.done=1;const a=+q.dataset.a,ok=+o.dataset.k===a;o.classList.add(ok?'ok':'no');q.querySelectorAll('.opt')[a].classList.add('ok');q.querySelector('.fb').textContent=ok?'Correct! ⭐':'Not quite. The right answer is highlighted.';if(ok){const s=$('ms');s.textContent=+s.textContent+1}return}
 const m=e.target.closest('.mc2');if(m){sb=m.dataset.s;cl=+m.dataset.c;lv='All';home();scrollTo(0,0)}});
addEventListener('beforeprint',()=>document.querySelectorAll('details').forEach(d=>d.open=true));
function test(){$('filters').hidden=true;document.title='Test | TinyTutor';
 let q=[];CUR.filter(c=>c.s===sb&&(!cl||c.c.includes(cl))&&(lv==='All'||c.l===lv)).forEach(c=>c.m.forEach(m=>q.push([...m,c.t])));
 q=q.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,20);
 if(!q.length){app.innerHTML='<p>No questions yet for this choice.</p><a class="btn" href="#">Back</a>';return}
 let t=q.length*60;
 app.innerHTML=`<p class="noprint"><a href="#" class="btn sm alt">◀ Cancel</a></p><h2>Test: ${SN[sb]}${cl?' · Class '+cl:''}</h2><p><strong>${q.length} questions</strong> · Time left: <strong id="tm"></strong></p>`+q.map(([qq,o,a,ch],i)=>`<div class="tq panel" data-i="${i}"><p><strong>${i+1}. ${qq}</strong> <small>(${ch})</small></p>`+o.map((x,k)=>`<label class="tl"><input type="radio" name="q${i}" value="${k}"> ${x}</label>`).join('')+'</div>').join('')+'<button class="btn" id="sub">Submit test</button><div id="res"></div>';
 const fmt=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0'),tm=$('tm');
 const fin=()=>{clearInterval(window.__t);let sc=0;q.forEach(([qq,o,a],i)=>{const r=document.querySelector(`input[name=q${i}]:checked`),box=document.querySelector(`.tq[data-i="${i}"]`),ok=r&&+r.value===a;if(ok)sc++;box.insertAdjacentHTML('beforeend',`<p class="fb">${ok?'✅ Correct':'❌ Correct answer: '+o[a]}</p>`);box.querySelectorAll('input').forEach(x=>x.disabled=true)});
  $('res').innerHTML=`<div class="panel"><h3>Score: ${sc} / ${q.length} (${Math.round(sc*100/q.length)}%)</h3><p>${sc===q.length?'Perfect! 🎉':sc>=q.length*.6?'Good work! 👏':'Keep practising. Read the notes and try again.'}</p></div>`;$('sub').disabled=true;$('res').scrollIntoView()};
 const tick=()=>{tm.textContent=fmt(t);if(t--<=0)fin()};tick();window.__t=setInterval(tick,1000);$('sub').onclick=fin}
function route(){clearInterval(window.__t);const h=location.hash.slice(1);if(h==='test')return test();if(h==='syllabus')return syllabus();const c=CUR.find(x=>x.id===h);c?chap(c):home()}
addEventListener('hashchange',route);route();

function rowsHtml(c,x){return (window.SYL||[]).filter(r=>r[0]===c&&r[1]===x).map(r=>(r[2]?`<h4 class="sh">${r[2]}</h4>`:'')+`<p class="topics">${tp(r[3],c,x)}</p>`).join('')}
function topicsPanel(){if(!cl)return '';const t=SY(cl,sb);if(!t.length)return '<p class="sub">Syllabus topics for this subject and class are not added yet.</p>';const [r,n]=st(cl,sb);return `<div class="panel" style="margin-bottom:24px"><h3>Syllabus: Class ${cl} ${SN[sb]} (${r} of ${n} topics ready)</h3>${rowsHtml(cl,sb)}</div>`}
function syllabus(){$('filters').hidden=true;document.title='Syllabus | TinyTutor';
 if(!cl){app.innerHTML='<p>Choose a class first.</p><a class="btn" href="classes.html">All classes</a>';return}
 let tot=0,rd=0,h='';OFFER(cl).forEach(x=>{const t=SY(cl,x);if(!t.length)return;const [r,n]=st(cl,x);tot+=n;rd+=r;h+=`<div class="sec"><h2>${SN[x]} <small>(${r}/${n} ready)</small></h2>${rowsHtml(cl,x)}</div>`});
 const nt=(window.SYLNOTE||{})[cl];
 app.innerHTML=`<p class="noprint"><a href="classes.html" class="btn sm alt">◀ All classes</a> <a href="#" class="btn sm alt">Chapters</a> <button class="btn sm" onclick="print()">⬇ Download syllabus (PDF)</button></p><h2>Class ${cl} syllabus</h2><p><strong>${rd} of ${tot} topics ready.</strong> ✅ opens the lesson, ⏳ is still being written.</p>${nt?`<p class="call">${nt}</p>`:''}`+h}

function doPrint(m){document.body.dataset.print=m;print();setTimeout(()=>{delete document.body.dataset.print},800)}
function runTimed(box,q,secs){let t=secs;clearInterval(window.__t);q=q.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 box.innerHTML=`<p><strong>${q.length} questions</strong> · Time left: <strong id="tm2"></strong></p>`+q.map(([qq,o],i)=>`<div class="tq panel" data-i="${i}"><p><strong>${i+1}. ${qq}</strong></p>`+o.map((x,k)=>`<label class="tl"><input type="radio" name="tq${i}" value="${k}"> ${x}</label>`).join('')+'</div>').join('')+'<button class="btn" id="tsub">Submit test</button><div id="tres"></div>';
 const tm=$('tm2'),fmt=v=>Math.floor(v/60)+':'+String(v%60).padStart(2,'0');
 const fin=()=>{clearInterval(window.__t);let sc=0;q.forEach(([qq,o,a],i)=>{const r=box.querySelector(`input[name=tq${i}]:checked`),b=box.querySelector(`.tq[data-i="${i}"]`),ok=r&&+r.value===a;if(ok)sc++;b.insertAdjacentHTML('beforeend',`<p class="fb">${ok?'✅ Correct':'❌ Correct answer: '+o[a]}</p>`);b.querySelectorAll('input').forEach(x=>x.disabled=true)});
  $('tres').innerHTML=`<div class="panel"><h3>Score: ${sc} / ${q.length} (${Math.round(sc*100/q.length)}%)</h3><p>${sc===q.length?'Perfect! 🎉':sc>=q.length*.6?'Good work! 👏':'Read the notes again and try once more.'}</p></div>`;$('tsub').disabled=true};
 const tick=()=>{tm.textContent=fmt(t);if(t--<=0)fin()};tick();window.__t=setInterval(tick,1000);$('tsub').onclick=fin}
function extras(c){const A=app.querySelector('.chap'),box=(t,x)=>`<div class="call"><strong>${t}</strong> ${x}</div>`,L=a=>a.map(x=>`<li>${x}</li>`).join('');
 let top=c.o?`<div class="call"><strong>Learning objectives</strong><ul>${L(c.o)}</ul></div>`:'';if(c.w)top+=box('Warm-up:',c.w);A.querySelector('h2').insertAdjacentHTML('afterend',top);
 if(c.det)A.querySelector('.sec').innerHTML='<h3>Detailed explanation</h3>'+c.e.map(p=>`<p>${p}</p>`).join('')+c.det.map(d=>`<h4 class="sh2">${d.h}</h4>${(d.p||[]).map(p=>`<p>${p}</p>`).join('')}${d.li?`<ul>${L(d.li)}</ul>`:''}`).join('');
 let mid='';if(c.tip)mid+=box('💡 Quick tip:',c.tip);if(c.fact)mid+=box('🔎 Fact to know:',c.fact);if(c.th)mid+=box('🤔 Think wisely:',c.th);
 if(c.mm)mid+=`<div class="sec"><h3>Mental maths</h3>${c.mm.map(([q,a],i)=>`<details><summary>${i+1}. ${q}</summary><p><strong>Answer:</strong> ${a}</p></details>`).join('')}</div>`;
 if(c.act)mid+=`<div class="sec"><h3>Activity</h3><p>${c.act}</p></div>`;if(c.pn)mid+=box('👩‍🏫 Teacher / parent note:',c.pn);
 if(c.qa)mid+=`<div class="sec"><h3>Questions and answers</h3>${c.qa.map(([q,a],i)=>`<details><summary>${i+1}. ${q}</summary><p>${a}</p></details>`).join('')}</div>`;
 if(c.tm)mid+=`<div class="sec noprint" data-k="test"><h3>⏱ Timed MCQ test</h3><p>${c.m.length} questions in ${c.tm} minutes. The timer starts when you press Start. The test submits itself when time is over.</p><button class="btn coral sm" id="tstart">Start timed test</button><div id="tbox"></div></div>`;
 if(c.pp){let n=0;mid+=`<div class="sec paper" data-k="paper"><h3>📄 Practice paper</h3><div class="pbox"><p><strong>${c.pp.title}</strong></p><p>Time: ${c.pp.time} · Maximum marks: ${c.pp.marks}</p><p>Name: ____________________ Class: ______ Date: __________</p>${c.pp.secs.map(s=>{const st=n+1;n+=s.qs.length;return `<h4 class="sh2">${s.h}</h4><ol start="${st}">${s.qs.map(q=>`<li>${q}</li>`).join('')}</ol>`}).join('')}</div><details class="key"><summary>Show answer key</summary><ul>${L(c.pp.key)}</ul></details></div>`}
 if(c.trace){const cap='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),sm=cap.map(x=>x.toLowerCase()),row=a=>`<div class="trl">${a.map(x=>`<span>${x}</span>`).join('')}</div><div class="ruled"></div>`;mid+=`<div class="sec" data-k="trace"><h3>✍️ Tracing sheet</h3><p>Trace each letter with a pencil, then write it yourself on the line below.</p>${row(cap.slice(0,9))}${row(cap.slice(9,18))}${row(cap.slice(18))}${row(sm.slice(0,9))}${row(sm.slice(9,18))}${row(sm.slice(18))}</div>`}
 const sc=A.querySelectorAll('.sec');sc[sc.length-1].insertAdjacentHTML('beforebegin',mid);
 const bar=app.querySelector('p.noprint'),btn=(id,t)=>`<button class="btn sm" id="${id}">${t}</button> `;
 if(c.pp)bar.insertAdjacentHTML('beforeend',btn('pp1','⬇ Practice paper (PDF)')+btn('pp2','⬇ Paper with answers (PDF)'));if(c.trace)bar.insertAdjacentHTML('beforeend',btn('trp','⬇ Tracing sheet (PDF)'));
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};on('pp1',()=>doPrint('paper'));on('pp2',()=>doPrint('key'));on('trp',()=>doPrint('trace'));on('tstart',()=>runTimed($('tbox'),c.m,c.tm*60))}

function chapRich(c){$('filters').hidden=true;document.title=c.t+' | TinyTutor';
 if(!c._sh){c.m=c.m.map(([q,o,k])=>{const t=o[k],z=o.map(x=>[Math.random(),x]).sort((u,v)=>u[0]-v[0]).map(x=>x[1]);return [q,z,z.indexOf(t)]});c._sh=1}
 const L=a=>a.map(x=>`<li>${x}</li>`).join(''),P=a=>a.map(p=>`<p>${p}</p>`).join(''),Q=(q,a,i)=>`<details><summary>${i+1}. ${q}</summary><p><strong>Answer:</strong> ${a}</p></details>`,box=(t,x)=>`<div class="call"><strong>${t}</strong> ${x}</div>`;
 const b=(id,t)=>` <button class="btn sm" id="${id}">${t}</button>`;
 let h=`<p class="noprint"><a href="#" class="btn sm alt">◀ All chapters</a>${b('pdf','⬇ Full lesson (PDF)')}${b('revp','⬇ Printable notes (PDF)')}${c.pp?b('pp1','⬇ Practice paper (PDF)')+b('pp2','⬇ Paper with answers (PDF)'):''}${c.trace?b('trp','⬇ Tracing sheet (PDF)'):''}</p>`;
 h+=`<article class="chap rich"><p class="crumb">${SN[c.s]} · ${cr(c)} · ${c.l}</p><h2>${c.t}</h2>`;
 h+=`<div class="sec"><h3>1. Topic introduction</h3>${P(c.e)}</div>`;
 h+=`<div class="sec"><h3>2. Learning objectives</h3><ul>${L(c.o)}</ul>${c.w?box('Warm-up:',c.w):''}</div>`;
 h+=`<div class="sec"><h3>3. Detailed explanation</h3>${c.det.map(d=>`<h4 class="sh2">${d.h}</h4>${P(d.p||[])}${d.li?`<ul>${L(d.li)}</ul>`:''}`).join('')}</div>`;
 h+=`<div class="sec"><h3>4. Examples from daily life</h3><ul class="ex">${L(c.x)}</ul></div>`;
 h+=`<div class="sec"><h3>5. Diagrams and visual learning</h3>${c.d?diagram(c.d):''}</div>`;
 h+=`<div class="sec"><h3>6. Important notes</h3><ul>${L(c.n)}</ul>${c.tip?box('💡 Quick tip:',c.tip):''}${c.fact?box('🔎 Fact to know:',c.fact):''}${c.pn?box('👩‍🏫 Teacher / parent note:',c.pn):''}</div>`;
 h+=`<div class="sec"><h3>7. Practice questions with answers</h3>${c.p.map(([q,a],i)=>Q(q,a,i)).join('')}${c.qa?'<h4 class="sh2">More questions</h4>'+c.qa.map(([q,a],i)=>Q(q,a,i)).join(''):''}${c.act?box('Activity:',c.act):''}</div>`;
 h+=`<div class="sec noprint"><h3>8. MCQ quiz (${c.m.length} questions)</h3>${mcq(c.m)}<p><button class="btn coral sm" id="tstart">⏱ Take it as a timed test (${c.tm||8} minutes)</button></p><div id="tbox"></div></div>`;
 h+=`<div class="sec"><h3>9. FAQ</h3>${c.f.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
 h+=`<div class="sec" data-k="rev"><h3>10. Printable notes (revision sheet)</h3><div class="pbox"><p><strong>${c.t}</strong> · ${SN[c.s]} · ${cr(c)}</p><h4 class="sh2">What to remember</h4><ul>${L(c.n)}</ul><h4 class="sh2">Examples</h4><ul class="ex">${L(c.x.slice(0,6))}</ul><h4 class="sh2">Quick check (write the answers)</h4><ol>${c.p.slice(0,5).map(([q])=>`<li>${q}</li>`).join('')}</ol></div><p class="noprint"><button class="btn sm" id="revp2">⬇ Download this sheet (PDF)</button></p></div>`;
 if(c.pp){let n=0;h+=`<div class="sec paper" data-k="paper"><h3>📄 Extra: practice paper</h3><div class="pbox"><p><strong>${c.pp.title}</strong></p><p>Time: ${c.pp.time} · Maximum marks: ${c.pp.marks}</p><p>Name: ____________________ Class: ______ Date: __________</p>${c.pp.secs.map(s=>{const st=n+1;n+=s.qs.length;return `<h4 class="sh2">${s.h}</h4><ol start="${st}">${s.qs.map(q=>`<li>${q}</li>`).join('')}</ol>`}).join('')}</div><details class="key"><summary>Show answer key</summary><ul>${L(c.pp.key)}</ul></details></div>`}
 if(c.trace){const cap='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''),sm=cap.map(x=>x.toLowerCase()),row=a=>`<div class="trl">${a.map(x=>`<span>${x}</span>`).join('')}</div><div class="ruled"></div>`;h+=`<div class="sec" data-k="trace"><h3>✍️ Extra: tracing sheet</h3><p>Trace each letter with a pencil, then write it yourself on the line below.</p>${row(cap.slice(0,9))}${row(cap.slice(9,18))}${row(cap.slice(18))}${row(sm.slice(0,9))}${row(sm.slice(9,18))}${row(sm.slice(18))}</div>`}
 app.innerHTML=h+'</article>';
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};on('pdf',()=>doPrint('notes'));on('revp',()=>doPrint('rev'));on('revp2',()=>doPrint('rev'));on('pp1',()=>doPrint('paper'));on('pp2',()=>doPrint('key'));on('trp',()=>doPrint('trace'));on('tstart',()=>runTimed($('tbox'),c.m,(c.tm||8)*60));scrollTo(0,0)}
})();
