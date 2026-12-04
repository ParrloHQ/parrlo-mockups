/* Parrlo · экраны витрины · ch6 «Клавиатура». def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const HOME=`<div class="home"><i></i></div>`;
const MARK=`<img data-mark src="../directions/mark-light.svg" alt="">`;

/* клавиатура как в s-kb (M3.3): ЙЦУКЕН, «‹ Русский ›», ввод — иконкой */
function keys(scr){
 const L=[['й','ц','у','к','е','н','г','ш','щ','з','х'],['ф','ы','в','а','п','р','о','л','д','ж','э'],['я','ч','с','м','и','т','ь','б','ю']];
 const k=c=>`<span class="key">${c}</span>`;
 scr.querySelector('[data-kb]').innerHTML=`<div class="r">${L[0].map(k).join('')}</div><div class="r">${L[1].map(k).join('')}</div><div class="r"><span class="key f w">${I('shift')}</span>${L[2].map(k).join('')}<span class="key f w">${I('bksp')}</span></div><div class="r"><span class="key f w" style="flex:1.6 1 0">123</span><span class="key" style="font-size:20px">,</span><span class="key sp"><em>‹</em>Русский<em>›</em></span><span class="key" style="font-size:20px">.</span><span class="key rt">${I('ret')}</span></div>`;
}
const HOSTTOP=`<div class="nav"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="av c1">P<i class="on"></i></span><div><b>Pedro</b><span>в сети</span></div></div><span class="ib"></span></div>
 <div class="msgs">
  <span class="day">Сегодня</span>
  <div class="bub in">¡Hola! ¿Qué tal el piso? ¿Va bien la calefacción?<span class="tm">9:52</span></div>
  <div class="bub out">¡Hola, Pedro! Sí, todo bien, gracias.<span class="tm">9:55</span></div>
  <div class="bub in">Genial. Mañana viene el técnico a revisar la caldera. ¿A qué hora te viene bien?<span class="tm">10:01</span></div>
 </div>`;
const TB=on=>`<div class="tb"><span>${MARK}</span>${['tr','pen','mic','gear'].map(t=>`<span${t===on?' class="on"':''}>${I(t)}</span>`).join('')}</div>`;

/* ---------- как включить клавиатуру ---------- */
def('kbSettings',{html:`<section class="scr m4 c58 c6s">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>
 <div class="lt">Клавиатура Parrlo<small>Перевод и «Улучшить» прямо в WhatsApp, Telegram и почте.</small></div>
 <div class="stt">
  <div class="gl">Как включить</div>
  <div class="pts m4pts stp">
   <div><span class="ic n">1</span><div><b>Откройте Настройки iPhone</b></div></div>
   <div><span class="ic n">2</span><div><b>Основные&nbsp;→ Клавиатура&nbsp;→ Клавиатуры</b></div></div>
   <div><span class="ic n">3</span><div><b>Новые клавиатуры…&nbsp;→ Parrlo</b></div></div>
   <div><span class="ic n">4</span><div><b>Parrlo&nbsp;→ Разрешить полный доступ</b></div></div>
  </div>
  <div class="gl">Зачем полный доступ</div>
  <div class="pts m4pts why">
   <div><span class="ic">${I('globe')}</span><div><span>Перевод идёт через сервер. Без полного доступа iOS не пускает клавиатуру в интернет.</span></div></div>
   <div><span class="ic">${I('lock')}</span><div><span>Пароли и номера карт клавиатура не видит: в таких полях iOS включает свою.</span></div></div>
   <div><span class="ic">${I('shield')}</span><div><span>Набранное не храним. На сервер уходит только то, что вы сами отправили на перевод.</span></div></div>
  </div>
 </div>
 <div class="dock"><div class="btn">Открыть Настройки</div></div>
 ${HOME}
</section>`});

/* ---------- «Улучшить»: варианты над клавишами ---------- */
def('kbImproveChips',{html:`<section class="scr host kbh c58 c6k">${HOSTTOP}
 <div class="hostin"><div class="f">¡Perfecto! Mañana desde las 10 me va genial. Estaré en casa.<i class="car"></i></div><span class="go">${I('up')}</span></div>
 <div class="kb2">
  ${TB('pen')}
  <div class="imp2">
   <div class="ih"><div class="tx"><b>${I('check')}Улучшили: мягче</b></div><span class="ac">${I('undo')}Отменить</span></div>
   <p class="ru"><span>По-русски:</span> Отлично! Завтра с 10 мне очень удобно. Буду дома.</p>
   <div class="vch"><span>Короче</span><span class="on">Мягче</span><span>По-другому</span></div>
  </div>
  <div class="rows" data-kb></div>
  ${HOME}
 </div>
</section>`,init(scr){keys(scr)}});

/* ---------- согласие на диктовку ---------- */
def('kbVoiceConsent',{html:`<section class="scr host kbh c58 c6k c6v">${HOSTTOP}
 <div class="hostin"><div class="f ph"><i class="car" style="margin:0 2px 0 0"></i>Сообщение</div><span class="go off">${I('up')}</span></div>
 <div class="kb2">
  ${TB('mic')}
  <div class="rows" data-kb></div>
  ${HOME}
 </div>
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh"><span class="grab"></span>
   <div class="shh"><div><h4>Диктовка в клавиатуре</h4><p>Кто что получает <span class="drf">черновик · проверит юрист</span></p></div><span class="x">${I('close')}</span></div>
   <div class="flow">
    <div><span class="ic">${I('mic')}</span><div><b>Сервер распознавания</b><span>Получает запись голоса, превращает её в текст и сразу удаляет.</span></div></div>
    <div><span class="ic">${I('tr')}</span><div><b>Сервер перевода</b><span>Получает только текст — когда вы нажали «Перевести». Не хранит.</span></div></div>
    <div><span class="ic">${I('user')}</span><div><b>Собеседник</b><span>Получает только то, что вы отправите сами.</span></div></div>
   </div>
   <div class="dln">${I('phone')}<span>В приложении Parrlo речь распознаётся на iPhone. В клавиатуре — на сервере: iOS даёт клавиатурам мало памяти.</span></div>
   <div class="dln">${I('shield')}<span>Серверы в ЕС. На ваших записях не обучаем.</span></div>
   <div class="btn">Включить диктовку</div>
   <span class="lnk">Не сейчас</span>
   ${HOME}
  </div></div>
</section>`,init(scr){keys(scr)}});
})();
