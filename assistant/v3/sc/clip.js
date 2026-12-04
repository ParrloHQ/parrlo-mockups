/* Parrlo · экраны витрины · clip (App Clip: без установки, по QR-коду). def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const HOME='<div class="home"><i></i></div>';
const BAR=(right)=>`<div class="cbar"><span class="cbm">${MARK}</span><b>Parrlo</b><span class="cbt">App Clip<i>скоро</i></span>${right||''}</div>`;

const age=(hero,foot)=>`<section class="scr c1 c1age clp">
 ${BAR()}
 <div class="ob"><div class="agh">${hero}</div></div>
 <div class="obf">${foot}</div>
 ${HOME}
</section>`;
def('clipAge',{html:age(
 `<span class="qrc">${I('cam')}<span>По QR-коду · без установки</span></span><h1 class="t">Вам есть 16 лет?</h1><p class="ld">Parrlo доступен с 16 лет.</p>`,
 `<div class="btn sec">Да, мне есть 16</div><div class="btn sec">Нет</div><p class="fine">Ответ останется только на этом iPhone</p>`)});
def('clipRefusal',{html:age(
 `<h1 class="t">Извините</h1><p class="ld">Parrlo доступен только с 16 лет. Мы ничего о вас не сохранили.</p>`,
 `<span class="lnk">Правила Parrlo</span>`)});

const conv=(extra)=>`
  <span class="ctx">${I('cam')}Farmacia Sol · по QR-коду</span>
  <div class="b them">¡Hola! ¿En qué puedo ayudarle?<small>Здравствуйте! Чем могу помочь?</small></div>
  <span class="meta">Фармацевт · 12:38</span>
  <div class="b mine">Нужно что-то от кашля для дочки, ей девять лет.</div>
  ${extra}`;
const BTNS=`<div class="btns2"><span class="pb a"><span class="r">${I('mic')}Я говорю</span><small>по-русски</small></span><span class="pb b"><span class="r">${I('mic')}Yo hablo</span><small>en español</small></span></div>`;
const PAIR=`<span class="cpr">RU${I('swap')}ES</span>`;

def('clipMain',{html:`<section class="scr trn c1 c1tr clp">
 ${BAR(PAIR)}
 <div class="body">${conv(`<div class="b live"><span class="dots"><i></i><i></i><i></i></span>Перевожу…</div>`)}</div>
 <div class="hint">Говорите по очереди — я переведу вслух</div>
 ${BTNS}
 ${HOME}
</section>`});

def('clipDone',{html:`<section class="scr trn c1 c1tr clp cdn">
 ${BAR(PAIR)}
 <div class="body">${conv(`<div class="b es">Necesito algo para la tos para mi hija de nueve años.<span class="spk">${I('spk')}</span></div>
  <span class="meta r">Вы · 12:39</span>`)}</div>
 <div class="lim"><span class="lc" style="--v:.7"></span><span>Осталось 7 фраз</span></div>
 ${BTNS}
 <div class="sko">
  <span class="ai">${MARK}</span>
  <div class="tx"><b>Parrlo</b><span>Без лимита и офлайн</span></div>
  <span class="get">Установить</span>
 </div>
 ${HOME}
</section>`});
})();
