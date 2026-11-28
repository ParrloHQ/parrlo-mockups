// ?s=home|about&t=light|dark
const q=new URLSearchParams(location.search);
const s=q.get('s')||'home', t=q.get('t')||document.body.dataset.def||'light';
document.body.classList.add(t);
const scr=document.getElementById('s-'+s);scr.classList.add('on');
scr.insertAdjacentHTML('afterbegin','<div class="sb"><span>9:41</span><i class="isl"></i><span class="r"><i class="sig"></i><i class="bat"><i></i></i></span></div>');
document.querySelectorAll('img[data-mark]').forEach(m=>m.src=t==='dark'?'mark-dark.svg':'mark-light.svg');
const SHORT=/(^|[\s«(—])(в|во|с|со|к|ко|о|об|и|а|у|я|на|по|до|из|за|не|ни|от|без|для|при|про|что|как|или|но|ты|это|все|всё|раз)\s/gi;
const w=document.createTreeWalker(scr,NodeFilter.SHOW_TEXT);let n;
while(n=w.nextNode()){let x=n.nodeValue,p;do{p=x;x=x.replace(SHORT,(m,a,b)=>a+b+' ')}while(x!==p);n.nodeValue=x.replace(/ —/g,' —').replace(/(\d) (?=[а-яa-z€%])/gi,'$1 ')}
