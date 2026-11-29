(function(){
const SN={english:'English',hindi:'हिंदी',maths:'Maths',evs:'EVS',science:'Science',sst:'Social Science',gk:'GK',physics:'Physics',chemistry:'Chemistry',biology:'Biology',accounts:'Accountancy',business:'Business Studies',economics:'Economics',history:'History',polsci:'Political Science',geography:'Geography',psychology:'Psychology',sociology:'Sociology',computer:'Computer',sanskrit:'Sanskrit',other:'Other Activities'};
const norm=t=>t.toLowerCase().replace(/[^\p{L}\p{M}\p{N}\s]/gu,' ').split(/\s+/).filter(w=>w&&!['and','of','the','in'].includes(w));
const find=(top,c,x)=>CUR.slice().sort((p,q)=>!!q.rich-!!p.rich).find(y=>y.s===x&&y.c.includes(c)&&((y.k||[]).includes(top)||(()=>{const a=norm(top),b=norm(y.t);return a.length&&b.length&&(a.every(w=>b.includes(w))||b.every(w=>a.includes(w)))})()));
const ST=[['Primary stage · Classes 1 to 5',1,5,'c2'],['Middle stage · Classes 6 to 8',6,8,'c3'],['Secondary stage · Classes 9 and 10',9,10,'c5'],['Senior secondary · Classes 11 and 12',11,12,'c4']];
let h='';
ST.forEach(([title,a,b,col])=>{h+=`<div class="sec"><h2>${title}</h2><div class="grid">`;
 for(let k=a;k<=b;k++){const rows=SYL.filter(r=>r[0]===k);let tot=0,rd=0;rows.forEach(r=>r[3].forEach(t=>{tot++;if(find(t,k,r[1]))rd++}));
  const pct=tot?Math.round(rd*100/tot):0;
  h+=`<a class="clcard ${col}" href="learn.html?class=${k}#syllabus"><span class="cn">${k}</span><h3>Class ${k}</h3><p class="subs">${[...new Set(rows.map(r=>SN[r[1]]))].join(' · ')}</p><div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><b style="width:${pct}%"></b></div><small>${rd} of ${tot} topics have full lessons</small><span class="go">Open syllabus ▶</span></a>`}
 h+='</div></div>'});
document.getElementById('classgrid').innerHTML=h})();
