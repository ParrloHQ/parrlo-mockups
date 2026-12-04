/* Parrlo · экраны витрины · ch8 «Настройки». def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const HOME=`<div class="home"><i></i></div>`;
const NAVBK=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>`;

/* ---------- языки: ваш и собеседника ---------- */
const L=[['RU','Русский','','yours'],['ES','Español','испанский','on'],['EN','English','английский',''],['CA','Català','каталанский','soon'],['UK','Українська','украинский','soon']];
const li=([c,n,s,st])=>`<div class="li${st==='on'?' on':''}${st==='yours'||st==='soon'?' off':''}"><span class="cd">${c}</span><div class="tx"><b>${n}</b>${s?`<span>${s}</span>`:''}</div>${st==='on'?`<svg class="i ck"><use href="#check"/></svg>`:st==='yours'?'<span class="tag">ваш</span>':st==='soon'?'<span class="tag">скоро</span>':''}</div>`;
def('langs',{html:`<section class="scr m4 c58 c8l">${NAVBK}
 <div class="lt">Языки<small>Я переведу в обе стороны. Поменять можно в любой момент.</small></div>
 <div class="stt">
  <div class="pairc">
   <div class="pr"><span class="lb">Ваш язык</span><b>Русский</b><span class="sub">${I('phone')}Как на iPhone</span></div>
   <div class="pr on"><span class="lb">Собеседник</span><b>Español</b><span class="sub">${I('chevd')}Выберите ниже</span></div>
   <span class="swp">${I('swap')}</span>
  </div>
  <div class="gl">Язык собеседника</div>
  <div class="lst">${L.map(li).join('')}</div>
  <div class="m4n">${I('down')}<span>Для каждого языка один раз скачаю модель распознавания речи — около 400 МБ, лучше по Wi‑Fi.</span></div>
 </div>
 ${HOME}
</section>`});

/* ---------- перевод вашим голосом (скоро) ---------- */
def('voice',{html:`<section class="scr m4 c58 c8v">${NAVBK}
 <div class="lt"><span class="soon">скоро</span>Перевод вашим голосом<small>Собеседник услышит перевод вашим голосом, а&nbsp;не&nbsp;голосом Parrlo.</small></div>
 <div class="stt">
  <div class="grp2 demo8">
   <div class="pvw"><div class="pb">¿Lo tomo con comida?<small>Принимать с едой?</small></div></div>
   <div class="gi"><span class="pl">${I('play')}</span><b>Послушать пример</b><span class="v">0:03</span></div>
  </div>
  <div class="gl">Как это будет</div>
  <div class="pts m4pts how8">
   <div><span class="ic n">1</span><div><b>Запишете образец</b><span>Около минуты: прочитаете вслух короткий текст</span></div></div>
   <div><span class="ic n">2</span><div><b>Parrlo озвучит ваши переводы</b><span>Только ваши фразы и только в ваших разговорах</span></div></div>
   <div><span class="ic n">3</span><div><b>Удалить можно в любой момент</b><span>Образец и голос сотрём с сервера</span></div></div>
  </div>
 </div>
 <div class="dock"><div class="btn">${I('mic')}Записать образец</div></div>
 ${HOME}
</section>`});

/* ---------- запись образца голоса (скоро) ---------- */
def('voiceRec',{html:`<section class="scr m4 c58 c8r">
 <div class="nav"><span class="ib">${I('close')}</span><span class="tt">Образец голоса</span><span class="ib"></span></div>
 <div class="stt">
  <p class="ins"><span class="soon">скоро</span>Прочитайте вслух, как обычно говорите. Спешить не нужно.</p>
  <div class="read"><span class="dn">Здравствуйте! Меня зовут Анна. Я живу в Валенсии и понемногу учу испанский.</span> Сегодня я схожу в&nbsp;аптеку, а&nbsp;вечером позвоню маме.</div>
  <div class="recb"><span class="dot"></span><b>Идёт запись</b><span class="wave" data-wave></span><span class="tm">0:23 / 1:00</span></div>
  <div class="cns"><span class="cb">${I('check')}</span><span>Мне есть 18 лет, это мой голос</span></div>
  <div class="dln">${I('shield')}<span>Записывать можно только свой голос и только с 18 лет. Образец храним в ЕС и используем лишь для озвучки ваших переводов. <span class="drf">черновик · проверит юрист</span></span></div>
 </div>
 <div class="dock rec8"><span class="side">Заново</span><span class="stop"><i></i></span><span class="side"></span></div>
 ${HOME}
</section>`,init(scr,dev){
 const w=scr.querySelector('[data-wave]');let s='';const n=dev==='se'?22:30;
 for(let i=0;i<n;i++){const q=i>n-8;const v=q?4:Math.round(6+18*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6)));s+=`<i class="${q?'q':''}" style="height:${v}px"></i>`}
 w.innerHTML=s;
}});
})();
