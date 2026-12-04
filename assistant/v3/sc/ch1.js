/* Parrlo · экраны витрины · ch1 «Первая встреча». def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const HOME='<div class="home"><i></i></div>';
const NAV=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>`;

/* ---------- возраст ---------- */
const age=(hero,foot)=>`<section class="scr c1 c1age">
 <div class="ob"><div class="agh">${hero}</div></div>
 <div class="obf">${foot}</div>
 ${HOME}
</section>`;
def('ageGate',{html:age(
 `<span class="agm">${MARK}</span><h1 class="t">Вам есть 16 лет?</h1><p class="ld">Parrlo доступен с 16 лет.</p>`,
 `<div class="btn sec">Да, мне есть 16</div><div class="btn sec">Нет</div><p class="fine">Ответ останется только на этом iPhone</p>`)});
def('ageRefusal',{html:age(
 `<span class="agm">${MARK}</span><h1 class="t">Извините</h1><p class="ld">Parrlo доступен только с 16 лет. Мы ничего о вас не сохранили.</p>`,
 `<span class="lnk">Правила Parrlo</span>`)});

/* ---------- перед разговором ---------- */
const pair=(on)=>`<div class="pairc">
  <div class="pr${on==='me'?' on':''}"><span class="lb">Вы</span><b>Русский</b><span class="sub">${I('chevd')}<span>Изменить</span></span></div>
  <div class="pr${on==='them'?' on':''}"><span class="lb">Собеседник</span><b>Испанский</b><span class="sub">${I('chevd')}<span>Изменить</span></span></div>
  <span class="swp">${I('swap')}</span>
 </div>`;
const START=(ovl)=>`<section class="scr c1 m4 c1st">
 ${NAV}
 <div class="ob">
  <h1 class="t">Перед разговором</h1>
  <p class="ld">Выберите языки и кто перед вами — так перевод будет точнее.</p>
  ${pair()}
  <div class="gnd"><b>Собеседник —</b><div class="sg2"><span class="on">он</span><span>она</span></div></div>
  <div class="m4n">${I('info')}<span>Чтобы окончания были верными: «я готов» или «я готова».</span></div>
  <div class="gl m4gl">Где говорите · необязательно</div>
  <div class="ctc"><span>Аптека</span><span>Врач</span><span>Магазин</span><span>Документы</span><span>Жильё</span><span>Работа</span></div>
 </div>
 <div class="obf"><div class="btn">${I('mic')}<span>Начать разговор</span></div><p class="fine">Голос распознаётся на iPhone и никуда не отправляется</p></div>
 ${HOME}
 ${ovl||''}
</section>`;
def('start',{html:START()});

const LNG=[['RU','Русский','','off','ваш'],['ES','Испанский','Español','on'],['EN','Английский','English','']];
def('pairSheet',{html:START(`<div class="ovl" style="display:block"><div class="dim"></div>
 <div class="sheet c1sh m4"><span class="grab"></span>
  <div class="shh"><div><h4>Языки разговора</h4><p>Любая пара, в обе стороны</p></div><span class="x">${I('close')}</span></div>
  ${pair('them')}
  <div class="gl m4gl">Язык собеседника</div>
  <div class="lst">${LNG.map(([c,n,nat,st,tag])=>`<div class="li${st?' '+st:''}"><span class="cd">${c}</span><div class="tx"><b>${n}</b>${nat?`<span>${nat}</span>`:''}</div>${st==='on'?I('check','ck'):tag?`<span class="tag">${tag}</span>`:''}</div>`).join('')}</div>
  <div class="btn">Готово</div>
  ${HOME}
 </div></div>`)});

/* ---------- подготовка: согласие на загрузку ---------- */
const ring=()=>{const C=98,R=88;let h='';for(let k=0;k<3;k++)h+=`<circle class="trk" cx="${C}" cy="${C}" r="${R}" pathLength="300" stroke-dasharray="90 210" stroke-dashoffset="${-(100*k+5)}"/>`;return h};
def('prepModelConsent',{html:`<section class="scr c1 c1pr">
 <div class="prep">
  <div class="ring"><span class="glow"></span><svg class="arc" viewBox="0 0 196 196">${ring()}</svg>
   <div class="disc">${MARK}</div></div>
  <h1>Готовлю распознавание речи</h1>
  <span class="priv">${I('lock')}<span>Голос остаётся на iPhone</span></span>
  <div class="stg">
   <div class="sg wait"><span class="sgi">1</span><div class="tx"><b>Загрузка модели распознавания</b></div></div>
   <div class="sg wait"><span class="sgi">2</span><div class="tx"><b>Настройка нейропроцессора</b></div></div>
   <div class="sg wait"><span class="sgi">3</span><div class="tx"><b>Проверка на тестовой фразе</b></div></div>
  </div>
 </div>
 ${HOME}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet c1sh"><span class="grab"></span>
   <div class="shh"><div><h4>Скачать модель распознавания?</h4><p>Нужна один раз, чтобы я понимал речь</p></div><span class="x">${I('close')}</span></div>
   <div class="pts">
    <div><span class="ic">${I('disk')}</span><div><b>412 МБ</b><span>Свободно 38 ГБ — места хватит</span></div></div>
    <div><span class="ic">${I('down')}</span><div><b>Лучше по Wi‑Fi</b><span>Около 2 минут. Без Wi‑Fi спрошу отдельно</span></div></div>
    <div><span class="ic">${I('phone')}</span><div><b>Работает на iPhone</b><span>Голос никуда не отправляется</span></div></div>
   </div>
   <div class="btn">${I('down')}<span>Скачать 412 МБ</span></div>
   <span class="lnk">Позже</span>
   ${HOME}
  </div></div>
</section>`});

/* ---------- перевод готов + офлайн-модели ---------- */
def('modelOffer',{html:`<section class="scr trn c1 c1tr">
 <div class="top"><span class="cb">${I('back')}</span><div class="pair"><span>RU${I('swap')}ES</span></div><span class="cb">${I('more')}</span></div>
 <div class="body">
  <span class="ctx">${I('user')}Аптека · для дочки, 9 лет</span>
  <div class="b mine">Добрый день! Нужно что-то от кашля для дочки, ей девять лет.</div>
  <div class="b es">¡Buenos días! Necesito algo para la tos para mi hija de nueve años.<span class="spk">${I('spk')}</span></div>
  <span class="meta r">Вы · 12:39</span>
  <div class="ofr">
   <span class="ic">${I('wifioff')}</span>
   <div class="tx"><b>Переводить без интернета?</b><span>Скачайте языки RU и ES, по\u00a0180\u00a0МБ. Перевод заработает в самолёте и за городом.</span>
    <div class="ac"><span class="sb2 p">${I('down')}Скачать · 360 МБ</span><span class="sb2">Не сейчас</span></div></div>
  </div>
 </div>
 <div class="hint">Положите телефон между вами и говорите по очереди</div>
 <div class="btns2"><span class="pb a"><span class="r">${I('mic')}Я говорю</span><small>по-русски</small></span><span class="pb b"><span class="r">${I('mic')}Yo hablo</span><small>en español</small></span></div>
 ${HOME}
</section>`});
})();
