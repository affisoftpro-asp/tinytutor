(function(){
/* [emoji, title, YouTube video ID (optional)]. Or put your own file in videos/<number>.mp4 */
const V=[['🔤','Learn Alphabets',''],['🔢','Learn Numbers',''],['अ','Hindi Varnamala',''],['🔺','Colours and Shapes',''],['🐘','Animals and Birds',''],['🪥','Good Habits',''],['🎵','Rhymes',''],['🔬','Science Fun','']];
const g=document.getElementById('vgrid');
document.body.insertAdjacentHTML('beforeend','<dialog id="vdlg" style="width:min(720px,94vw)"><button class="x" aria-label="Close">×</button><h2 id="vt"></h2><div id="vc" style="margin-top:12px"></div></dialog>');
const d=document.getElementById('vdlg'),c=document.getElementById('vc');
V.forEach((v,i)=>{const b=document.createElement('button');b.className='fact';b.style.cssText='text-align:left;cursor:pointer;color:inherit';b.innerHTML=`<div class="slot" style="font-size:3rem">${v[0]}</div><h3>${v[1]}</h3><p>▶ Watch</p>`;b.onclick=()=>{document.getElementById('vt').textContent=v[1];
 if(v[2])c.innerHTML=`<div class="slot" style="padding:0;overflow:hidden"><iframe style="width:100%;height:100%;border:0" src="https://www.youtube-nocookie.com/embed/${v[2]}?rel=0" allowfullscreen title="${v[1]}"></iframe></div>`;
 else{c.innerHTML=`<video controls playsinline style="width:100%;border-radius:18px;background:#1F2A5A" src="videos/${i+1}.mp4"></video>`;c.firstChild.onerror=()=>{c.innerHTML='<p style="font-weight:700">Video coming soon. Add videos/'+(i+1)+'.mp4 or a YouTube ID in videos.js.</p>'}}
 d.showModal()};g.appendChild(b)});
d.querySelector('.x').onclick=()=>d.close();d.addEventListener('close',()=>{c.innerHTML=''});
})();
