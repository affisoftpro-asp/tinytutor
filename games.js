(function(){
const $=id=>document.getElementById(id),R=n=>Math.floor(Math.random()*n),sh=a=>a.sort(()=>Math.random()-.5);
let b=[1,2,3,4,5,6,7,8,0];const sl=$('slide');
const nb=i=>[i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].filter(j=>j>=0&&j<9);
const draw=()=>{sl.innerHTML='';b.forEach((v,i)=>{const t=document.createElement('button');t.className='sp'+(v?'':' empty');t.textContent=v||'';t.setAttribute('aria-label',v?'Tile '+v:'Empty space');t.onclick=()=>move(i);sl.appendChild(t)})};
const move=i=>{const z=b.indexOf(0);if(nb(i).includes(z)){[b[i],b[z]]=[b[z],b[i]];draw();if(b.join()==='1,2,3,4,5,6,7,8,0')$('smsg').textContent='Well done! 🎉'}};
const shuffle=()=>{b=[1,2,3,4,5,6,7,8,0];for(let k=0;k<60;k++){const z=b.indexOf(0),n=nb(z),m=n[R(n.length)];[b[z],b[m]]=[b[m],b[z]]}$('smsg').textContent='';draw()};
$('sbtn').onclick=shuffle;shuffle();
const P=[['🍎','🍌'],['🐶','🐱'],['🚗','✈️'],['⚽','🎈'],['🌳','🌸'],['🐟','🐦']];let os=0;
const odd=()=>{const[a,o]=sh([...P[R(P.length)]]),k=R(4),box=$('odd');box.innerHTML='';for(let i=0;i<4;i++){const x=document.createElement('button');x.className='opt';x.style.fontSize='2.4rem';x.textContent=i===k?o:a;x.onclick=()=>{if(i===k){os++;$('omsg').textContent='Correct! ⭐ Score: '+os;setTimeout(odd,900)}else $('omsg').textContent='Try again!'};box.appendChild(x)}};odd();
let cs=0;const cnt=()=>{const e=['🍎','🐱','⭐','🎈','🐟'][R(5)],n=1+R(9);$('cshow').textContent=e.repeat(n);const o=new Set([n]);while(o.size<3)o.add(1+R(9));const box=$('cbox');box.innerHTML='';sh([...o]).forEach(v=>{const x=document.createElement('button');x.className='opt';x.textContent=v;x.onclick=()=>{if(v===n){cs++;$('cmsg').textContent='Correct! ⭐ Score: '+cs;setTimeout(cnt,900)}else $('cmsg').textContent='Count again!'};box.appendChild(x)})};cnt();
})();
