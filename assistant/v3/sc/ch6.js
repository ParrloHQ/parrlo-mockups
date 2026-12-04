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
   <div class="ih"><div class="tx"><b>${I('check')}Улучшил: мягче</b></div><span class="ac">${I('undo')}Отменить</span></div>
   <p class="ru"><span>По-русски:</span> Отлично! С 10 утра мне удобно, буду дома.</p>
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
    <div><span class="ic">${I('mic')}</span><div><b>Сервер распознавания</b><span>Получает запись голоса, превращает её в&nbsp;текст и сразу удаляет.</span></div></div>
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

/* =====================================================================
   Голос, раскладки и состояния клавиатуры (M3.5)
   Все листы диктовки живут внутри клавиатуры: iOS не даёт клавиатуре
   рисовать поверх приложения, поэтому лист занимает место клавиш (.kbz),
   а высота клавиатуры не прыгает.
   ===================================================================== */

/* чат-хозяин: собеседник и сообщения */
const HOST=(o)=>`<div class="nav"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="av ${o.c}">${o.a}<i class="on"></i></span><div><b>${o.n}</b><span>в сети</span></div></div><span class="ib"></span></div>
 <div class="msgs"><span class="day">Сегодня</span>${o.m.map(([w,t,tm])=>`<div class="bub ${w}">${t}<span class="tm">${tm}</span></div>`).join('')}</div>`;
const PEDRO=HOST({c:'c1',a:'P',n:'Pedro',m:[
 ['in','¡Hola! ¿Qué tal el piso? ¿Va bien la calefacción?','9:52'],
 ['out','¡Hola, Pedro! Sí, todo bien, gracias.','9:55'],
 ['in','Genial. Mañana viene el técnico a revisar la caldera. ¿A qué hora te viene bien?','10:01']]});
const JAVIER=HOST({c:'c2',a:'J',n:'Javier',m:[
 ['in','Buenos días. Soy Javier, de la gestoría.','11:20'],
 ['in','Para el NIE necesitamos el contrato de alquiler firmado. ¿Puede traerlo el lunes a las 12?','11:21']]});

const IN=(t,ph)=>`<div class="hostin"><div class="f${ph?' ph':''}">${ph?'<i class="car" style="margin:0 2px 0 0"></i>Сообщение':t+'<i class="car"></i>'}</div><span class="go${ph?' off':''}">${I('up')}</span></div>`;
/* панель Parrlo: tb(on) — активная вкладка, dis — без полного доступа, bad — значок на ключе Parrlo */
const TB2=(on,o={})=>`<div class="tb${o.dis?' dis':''}"><span class="pk${o.bad?' bad':''}">${MARK}${o.bad?'<i></i>':''}</span>${['tr','pen','mic','gear'].map(t=>`<span class="${t===on?'on':''}${o.dis&&t!=='gear'?' off':''}">${I(t)}</span>`).join('')}</div>`;

/* раскладки. ru — как в s-kb; es/en — QWERTY; num — «123» */
const KL={
 ru:[['й','ц','у','к','е','н','г','ш','щ','з','х'],['ф','ы','в','а','п','р','о','л','д','ж','э'],['я','ч','с','м','и','т','ь','б','ю']],
 es:[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l','ñ'],['z','x','c','v','b','n','m']],
 en:[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['z','x','c','v','b','n','m']],
 num:[['1','2','3','4','5','6','7','8','9','0'],['-','/',':',';','(',')','€','&amp;','@','"'],['.',',','?','!','\'']]
};
const LN={ru:'Русский',es:'Español',en:'English'};
function kb(scr,lay='ru'){
 const el=scr.querySelector('[data-kb]');if(!el)return;
 if(lay==='ru')return keys(scr);
 const L=KL[lay],k=c=>`<span class="key">${c}</span>`;
 const sp=`<span class="key sp"><em>‹</em>${LN[lay==='num'?'ru':lay]}<em>›</em></span>`;
 const r3=lay==='num'
  ?`<div class="r q3 n3"><span class="key f">#+=</span>${L[2].map(k).join('')}<span class="key f">${I('bksp')}</span></div>`
  :`<div class="r q3"><span class="key f">${I('shift')}</span>${L[2].map(k).join('')}<span class="key f">${I('bksp')}</span></div>`;
 const r4=lay==='num'
  ?`<div class="r"><span class="key f" style="flex:1.6 1 0">АБВ</span>${sp}<span class="key rt">${I('ret')}</span></div>`
  :`<div class="r"><span class="key f" style="flex:1.6 1 0">123</span><span class="key" style="font-size:20px">,</span>${sp}<span class="key" style="font-size:20px">.</span><span class="key rt">${I('ret')}</span></div>`;
 el.innerHTML=`<div class="r q">${L[0].map(k).join('')}</div><div class="r q${L[1].length<10?' in9':''}">${L[1].map(k).join('')}</div>${r3}${r4}`;
 el.classList.add('q-'+lay);
}
/* волна: детерминированная, n полос; played — сколько из них «прослушано» */
function wave(scr){
 scr.querySelectorAll('[data-wave]').forEach(w=>{
  const n=+w.dataset.wave||40,p=+(w.dataset.p||n),seed=+(w.dataset.s||7);let x=seed,h='';
  for(let i=0;i<n;i++){x=(x*9301+49297)%233280;const r=x/233280;const env=Math.sin(Math.PI*(i+.5)/n)*.55+.45;
   h+=`<i style="height:${Math.max(3,Math.round((r*.75+.25)*env*100))}%"${i>=p?' class="q"':''}></i>`}
  w.innerHTML=h;
 });
}
/* кольцо таймера вокруг кнопки: доля 0…1 */
const RING=(f,cls='')=>{const c=2*Math.PI*34;return `<svg class="rg ${cls}" viewBox="0 0 76 76"><circle cx="38" cy="38" r="34"/><circle class="pr" cx="38" cy="38" r="34" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}"/></svg>`};

/* каркас: чат + поле + клавиатура; panel — над клавишами, sheet — вместо клавиш */
const SCR=(o)=>`<section class="scr host kbh c58 c6k c6x${o.cls?' '+o.cls:''}">${o.host||PEDRO}
 ${o.in||IN('',1)}
 <div class="kb2">
  ${TB2(o.on,o)}
  ${o.panel||''}
  <div class="kbz${o.sheet?' cov':''}"><div class="rows" data-kb></div>${o.sheet?`<div class="vs">${o.sheet}</div>`:''}</div>
  ${HOME}
 </div>${o.ovl||''}
</section>`;
const X=`<span class="x">${I('close')}</span>`;
const RU='Завтра после десяти мне удобно, я буду дома.';
const ES='Mañana a partir de las diez me va bien, estaré en casa.';

/* ---------- согласие: голос (кому и что передаётся) ---------- */
def('kbVoiceConsentVoice',{html:SCR({on:'mic',cls:'c6v',ovl:`
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh"><span class="grab"></span>
   <div class="shh"><div><h4>Голос в Parrlo</h4><p>Кому и что передаётся <span class="drf">черновик · проверит юрист</span></p></div><span class="x">${I('close')}</span></div>
   <div class="flow">
    <div><span class="ic">${I('mic')}</span><div><b>Диктовка</b><span>Запись голоса уходит на&nbsp;сервер распознавания. Он возвращает текст, а&nbsp;запись сразу удаляет.</span></div></div>
    <div><span class="ic">${I('spk')}</span><div><b>Голосовое из текста</b><span>На сервер озвучки уходит только текст. Голос синтезированный — ваш я&nbsp;не&nbsp;копирую.</span></div></div>
    <div><span class="ic">${I('user')}</span><div><b>Собеседник</b><span>Слышит и&nbsp;видит только то, что вы вставили и&nbsp;отправили сами.</span></div></div>
   </div>
   <div class="dln">${I('mic')}<span>Микрофон работает, только пока идёт запись. Одна запись — до&nbsp;2&nbsp;минут.</span></div>
   <div class="dln">${I('shield')}<span>Серверы в&nbsp;ЕС. Записи не&nbsp;храню и&nbsp;на&nbsp;них не&nbsp;обучаю.</span></div>
   <div class="btn">Включить голос</div>
   <span class="lnk">Не сейчас</span>
   ${HOME}
  </div></div>`}),init(scr){keys(scr)}});

/* ---------- диктовка: готов слушать ---------- */
def('kbVoiceReady',{html:SCR({on:'mic',sheet:`
 <div class="vh"><span class="lg">Русский${I('chevd')}</span><span class="sp"></span>${X}</div>
 <div class="vc"><span class="mb">${I('mic')}</span></div>
 <div class="vt"><b>Нажмите и&nbsp;говорите</b><span>До&nbsp;2&nbsp;минут. Нажмите ещё раз, чтобы закончить.</span></div>`}),init(scr){keys(scr)}});

/* ---------- диктовка: запись ---------- */
def('kbVoiceRec',{html:SCR({on:'mic',sheet:`
 <div class="vh"><span class="rec"><i></i>Запись</span><span class="tmr">0:24<small> / 2:00</small></span><span class="sp"></span>${X}</div>
 <div class="wv" data-wave="44" data-s="11"></div>
 <div class="vc">${RING(24/120)}<span class="mb st"><i class="sq"></i></span></div>
 <div class="vt"><span>Нажмите, чтобы закончить</span></div>`}),init(scr){keys(scr);wave(scr)}});

/* ---------- диктовка: запись скоро закончится ---------- */
def('kbVoiceWarn',{html:SCR({on:'mic',cls:'c6w',sheet:`
 <div class="vh"><span class="rec"><i></i>Запись</span><span class="tmr">1:50<small> / 2:00</small></span><span class="sp"></span>${X}</div>
 <div class="wv" data-wave="44" data-s="29"></div>
 <div class="vc">${RING(110/120,'wn')}<span class="mb st"><i class="sq"></i></span></div>
 <div class="vt"><span class="wt">${I('clock')}Осталось 10&nbsp;секунд — потом я&nbsp;сам остановлю запись</span></div>`}),init(scr){keys(scr);wave(scr)}});

/* ---------- обрабатываю ---------- */
def('kbVoiceProcessing',{html:SCR({on:'mic',sheet:`
 <div class="vh"><span class="sp"></span>${X}</div>
 <div class="vc"><span class="spn"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20"/><circle class="pr" cx="24" cy="24" r="20"/></svg></span></div>
 <div class="vt"><b>Обрабатываю</b><span>Запись 0:42 превращаю в&nbsp;текст. Обычно это пара секунд.</span></div>`}),init(scr){keys(scr)}});

/* ---------- текст готов, перевод рядом ---------- */
def('kbVoiceResult',{html:SCR({on:'mic',cls:'c6r',sheet:`
 <div class="vh"><b class="ok">${I('check')}Текст готов</b><span class="mt">0:42</span><span class="sp"></span>${X}</div>
 <div class="pr2">
  <div><small>Вы сказали</small><p>${RU}</p></div>
  <div class="es"><small>По-испански</small><p>${ES}</p></div>
 </div>
 <div class="ab"><span class="b2">Вставить по-русски</span><span class="b1">Вставить по-испански</span></div>`}),init(scr){keys(scr)}});

/* ---------- нет сети ---------- */
def('kbVoiceFailed',{html:SCR({on:'mic',sheet:`
 <div class="vh"><span class="sp"></span>${X}</div>
 <div class="vc"><span class="bi">${I('wifioff')}</span></div>
 <div class="vt"><b>Нет интернета</b><span>Запись 0:42 я&nbsp;сохранил. Распознаю, как только появится сеть.</span></div>
 <div class="ab"><span class="b2">Удалить запись</span><span class="b1">${I('refresh')}Повторить</span></div>`}),init(scr){keys(scr)}});

/* ---------- раскладки: испанская и английская ---------- */
def('kbLayouts',{html:SCR({cls:'c6l',in:IN('Vale, mañana a las diez estoy en casa. Gracias'),panel:`
 <div class="lsw"><span>Русский</span><span class="on">${I('check')}Español</span><span>English</span></div>`}),init(scr){kb(scr,'es')}});

/* ---------- цифры и символы ---------- */
def('kbNumbers',{html:SCR({cls:'c6l',in:IN('Perfecto, mañana a las 10:30. Portal 2, piso 3')}),init(scr){kb(scr,'num')}});

/* ---------- подсказка над ключом Parrlo: почему не работает ---------- */
def('kbTip',{html:SCR({bad:1,in:IN('Mañana a partir de las diez'),panel:`
 <div class="tip"><i class="ar"></i>
  <span class="ti">${I('wifioff')}</span>
  <div><b>Нет интернета</b><span>Перевод, «Улучшить» и&nbsp;диктовка ждут сеть. Печатать можно как обычно.</span></div>
  <span class="x">${I('close')}</span>
 </div>`}),init(scr){keys(scr)}});

/* ---------- без полного доступа ---------- */
def('kbNoFull',{html:SCR({dis:1,panel:`
 <div class="nf">
  <b class="h">${I('lock')}Нет полного доступа</b>
  <div class="cols">
   <div><small>Работает</small><ul class="y"><li>Печать</li><li>Русская, испанская и&nbsp;английская раскладки</li></ul></div>
   <div><small>Не работает</small><ul class="n"><li>Перевод</li><li>«Улучшить»</li><li>Диктовка</li></ul></div>
  </div>
  <p class="path">Настройки&nbsp;→ Parrlo&nbsp;→ Клавиатуры&nbsp;→ Полный доступ</p>
  <span class="b1">Открыть Настройки</span>
 </div>`}),init(scr){keys(scr)}});

/* ---------- «Вставить» после диктовки ---------- */
def('kbVoiceChip',{html:SCR({on:'mic',panel:`
 <div class="pn vchip"><span class="ic">${I('mic')}</span><div class="tx"><b>Надиктовано · 0:42</b><span>${RU}</span></div><span class="ac p">Вставить</span></div>`}),init(scr){keys(scr)}});

/* ---------- ответ, подготовленный в Parrlo ---------- */
def('kbReplyStrip',{html:SCR({host:JAVIER,panel:`
 <div class="pn rstrip"><span class="av c2">J</span><div class="tx"><b>Ответ для Хавьера</b><span>Buenos días, Javier. El lunes a las 12 no puedo, ¿le va bien el martes?</span></div><span class="ac p">Вставить</span></div>`}),init(scr){keys(scr)}});

/* ---------- голосовое из текста ---------- */
def('kbVoiceNote',{html:SCR({on:'mic',cls:'c6n',in:IN(ES),sheet:`
 <div class="vh"><b>Голосовое из текста</b><span class="sp"></span>${X}</div>
 <div class="pl"><span class="pb">${I('play')}</span><div class="wv" data-wave="36" data-p="12" data-s="5"></div><span class="mt">0:01 / 0:04</span></div>
 <p class="nt">${I('spk')}<span>Испанский голос, синтезированный — не&nbsp;ваш. Текст из&nbsp;поля.</span></p>
 <div class="ab"><span class="b2">Другой голос</span><span class="b1">Скопировать аудио</span></div>`}),init(scr){keys(scr);wave(scr)}});
})();
