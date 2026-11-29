(function(){
const svg=document.getElementById('cart');let col='#E5484D',name=Object.keys(PICS)[0];
const load=()=>{svg.innerHTML=PICS[name].replace(/<(rect|circle|ellipse|polygon)/g,'<$1 class="reg"')};
svg.addEventListener('click',e=>{if(e.target.classList.contains('reg'))e.target.style.fill=col});
document.querySelectorAll('.csw').forEach(s=>s.onclick=()=>{col=s.dataset.c;document.querySelectorAll('.csw').forEach(x=>x.setAttribute('aria-pressed',x===s))});
document.querySelectorAll('#ptabs .chip').forEach(t=>t.onclick=()=>{name=t.textContent;document.querySelectorAll('#ptabs .chip').forEach(x=>x.setAttribute('aria-pressed',x===t));load()});
document.getElementById('cclr').onclick=load;load();
})();
