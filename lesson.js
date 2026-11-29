(function(){
const D=window.LD,C=window.LC,n=D.length,L=id=>document.getElementById(id);
document.body.insertAdjacentHTML('beforeend',`<dialog id="lesson" aria-label="Lesson"><button class="x" aria-label="Close">×</button><p id="lcount" style="font-weight:700;color:var(--muted)"></p><div class="big" id="lbig"></div><div id="lpic"></div><h2 id="lline" style="margin:6px 0"></h2><p id="lfact" style="font-size:1.3rem"></p><p id="vnote" role="status" hidden style="margin-top:10px;font-weight:700;color:var(--coral)"></p><div class="lnav"><button class="btn alt sm" id="lprev">${C.prev}</button><button class="btn coral sm" id="lsay">🔊 ${C.listen}</button><button class="btn alt sm" id="lnext">${C.next}</button></div></dialog>`);
const dlg=L('lesson'),has='speechSynthesis' in window,nm=s=>s.toLowerCase().replace('_','-');
const pic=i=>`<span class="pic${D[i][3].length>6?' multi':''}"><img src="images/${C.dir}/${i+1}.png" alt="" onerror="this.remove()"><em>${D[i][3]}</em></span>`;
D.forEach((d,i)=>{const b=document.createElement('button');b.className='lcard';b.setAttribute('aria-label',d[4]);b.innerHTML=`${d[1]?`<b>${d[1]}</b>`:''}${pic(i)}<span>${d[2]}</span>`;b.onclick=()=>{dlg.showModal();show(i)};L(C.grids[d[0]]).appendChild(b)});
let cur=0,tok=0,audio=null;
const note=m=>{const e=L('vnote');e.textContent=m||'';e.hidden=!m};
const stopAll=()=>{if(audio){audio.onerror=audio.onended=audio.onplaying=null;audio.pause();audio=null}if(has)speechSynthesis.cancel();dlg.classList.remove('speaking')};
const findVoice=lg=>{if(!has)return null;const vs=speechSynthesis.getVoices();return vs.find(v=>nm(v.lang)===nm(lg))||vs.find(v=>nm(v.lang).startsWith(nm(lg).slice(0,2)))||null};
function tts(i,t){
  if(!has){note(C.note);return}
  const lg=D[i][7]||C.vlang,voice=findVoice(lg);
  note(!voice&&speechSynthesis.getVoices().length?C.note:'');
  const u=new SpeechSynthesisUtterance(D[i][6]+' '+D[i][5]);
  u.lang=voice?voice.lang:(nm(lg).startsWith('hi')?'hi-IN':'en-US');
  if(voice)u.voice=voice;
  u.rate=.75;u.pitch=1.15;
  u.onstart=()=>{if(t===tok)dlg.classList.add('speaking')};
  u.onend=()=>dlg.classList.remove('speaking');
  u.onerror=e=>{dlg.classList.remove('speaking');if(t===tok&&e.error&&e.error!=='canceled'&&e.error!=='interrupted')note(C.note+' ('+e.error+')')};
  window._u=u; /* keep a reference so the browser does not drop it */
  speechSynthesis.cancel();
  setTimeout(()=>{if(t!==tok)return;speechSynthesis.resume();speechSynthesis.speak(u)},150);
}
function speak(){
  stopAll();const i=cur,t=++tok;
  /* 1) recorded voice: audio/<folder>/<number>.mp3  2) fallback: browser voice */
  const a=new Audio(`audio/${C.dir}/${i+1}.mp3`);audio=a;let fell=false;
  const fb=()=>{if(fell||t!==tok)return;fell=true;tts(i,t)};
  a.onerror=fb;a.onplaying=()=>dlg.classList.add('speaking');a.onended=()=>dlg.classList.remove('speaking');
  const p=a.play();if(p&&p.catch)p.catch(fb);
}
function show(i){cur=i;const d=D[i];L('lpic').innerHTML=pic(i);L('lbig').textContent=d[1];L('lline').textContent=d[4];L('lfact').textContent=d[5];L('lcount').textContent=`${i+1} / ${n}`;note('');speak()}
if(has){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}
L('lsay').onclick=speak;L('lprev').onclick=()=>show((cur-1+n)%n);L('lnext').onclick=()=>show((cur+1)%n);
dlg.querySelector('.x').onclick=()=>dlg.close();
dlg.addEventListener('close',()=>{tok++;stopAll()});
})();
