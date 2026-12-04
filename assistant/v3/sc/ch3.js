/* Parrlo · экраны витрины · ch3 «Письма и сообщения». def(ключ,{html, init?}) */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
/* волна голосового: 0..1 — высота, q — ещё не прослушано */
const WV=[.35,.7,.5,.9,.6,.3,.8,1,.55,.4,.75,.6,.95,.5,.3,.65,.85,.45,.7,.35,.55,.9,.6,.4,.75,.5,.3,.6,.45,.35];
const wave=(played)=>WV.map((h,k)=>`<i${k>=played?' class="q"':''} style="height:${Math.round(6+h*22)}px"></i>`).join('');

/* 3.1 · ответ на письмо своими словами */
def('mailOwn',{html:`<section class="scr sc3 mown">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm mail">${I('mail')}</span><div><b>Ответ в мэрию</b><span>Ayuntamiento de València</span></div></div>
  <span class="ib">${I('more')}</span></div>
 <div class="wrap">
  <div class="qref"><div class="qh">${I('ret')}<span>Вы отвечаете на письмо · 1 дек.</span></div>
   <b>Renovación del padrón</b>
   <p>Мэрия просит продлить padrón до 12 декабря и подтвердить адрес.</p></div>
  <div class="gl">Ваши слова · по-русски</div>
  <div class="own"><p>Здравствуйте! Адрес прежний: c/&nbsp;Sueca, 14. Могу прийти 10 декабря утром. Что взять с собой?<i class="car"></i></p>
   <div class="oa"><span class="mc">${I('mic')}</span></div></div>
  <div class="gl">Так прочтут в мэрии · по-испански</div>
  <div class="esp"><p>Buenos días: mi dirección sigue siendo la misma, c/&nbsp;Sueca, 14. Puedo acudir el 10 de diciembre por la mañana. ¿Qué&nbsp;documentos debo llevar?<br>Un saludo, Anna</p>
   <div class="nt">${I('check')}На «usted» — как принято с мэрией</div></div>
 </div>
 <div class="dock"><div class="btn">${I('up')}Отправить</div></div>
 <div class="home"><i></i></div>
</section>`});

/* 3.2 · голосовое из Telegram */
def('tgVoice',{html:`<section class="scr sc3 tgv">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm tg">${I('tg')}</span><div><b>Telegram</b><span>Пабло · автосервис</span></div></div>
  <span class="ib">${I('info')}</span></div>
 <div class="msgs">
  <span class="day">Сегодня</span>
  <div class="inwrap"><span class="src">${I('user')}Пабло · автосервис · 16:02</span>
   <div class="cb2 in vc">
    <div class="vm"><span class="pb2">${I('play')}</span><span class="wv2">${wave(0)}</span><small>0:14</small></div>
    <div class="ts"><span class="lb">${I('tr')}Перевод</span>Здравствуйте, Анна, это Пабло из автосервиса. Машина готова, дело было в аккумуляторе. С&nbsp;вас&nbsp;120 €. Забрать можно сегодня до семи.</div>
    <div class="ts es"><span class="lb">${I('word')}Расшифровка · ES</span>Hola, Anna, soy Pablo, del taller. El coche ya está, era la batería. Son 120 euros. Puede recogerlo hoy hasta las siete.</div>
   </div></div>
  <div class="pa"><span class="ch sm bot">${MARK}</span><div class="card">
   <div class="k">Варианты ответа</div>
   <div class="vars">
    <div class="var on"><span class="rd">${I('check','xs')}</span><b>Заеду сегодня</b><p>¡Gracias, Pablo! Paso hoy antes de las siete.</p><small>Спасибо, Пабло! Заеду сегодня до семи.</small></div>
    <div class="var"><span class="rd"></span><b>Лучше завтра</b><p>Gracias. Hoy no llego, ¿puedo pasar mañana por la mañana?</p><small>Спасибо. Сегодня не успеваю, можно завтра утром?</small></div>
    <div class="var"><span class="rd"></span><b>Уточнить</b><p>¿Puedo&nbsp;pagar con tarjeta?</p><small>Можно оплатить картой?</small></div>
   </div></div></div>
 </div>
 <div class="dock"><div class="btns"><span class="btn sec">${I('pen')}Своими словами</span><span class="btn">${I('kbd')}Отправить</span></div></div>
 <div class="home"><i></i></div>
</section>`});

/* 3.3 · своими словами, когда ни один вариант не подошёл */
def('tgOwn',{html:`<section class="scr sc3 town">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm tg">${I('tg')}</span><div><b>Своими словами</b><span>Ответ Пабло · Telegram</span></div></div>
  <span class="ib"></span></div>
 <div class="wrap">
  <div class="qref"><div class="qh">${I('ret')}<span>Пабло · голосовое, 0:14</span></div>
   <p>Машина готова, дело было в аккумуляторе. С&nbsp;вас&nbsp;120 €. Забрать можно сегодня до семи.</p></div>
  <div class="gl">Ваши слова · по-русски</div>
  <div class="own"><p>Сегодня не успею, заеду завтра к десяти. Можно оплатить картой?<i class="car"></i></p>
   <div class="oa"><span class="mc">${I('mic')}</span></div></div>
  <div class="gl">Пабло прочтёт · по-испански</div>
  <div class="esp"><p>Hoy no llego, paso mañana a las diez. ¿Puedo&nbsp;pagar con tarjeta?</p>
   <div class="nt">${I('check')}Коротко и вежливо, на «usted»</div></div>
  <div class="tw"><span class="chp">Вежливее</span><span class="chp">Короче</span><span class="chp">${I('spk')}Прослушать</span></div>
 </div>
 <div class="dock"><div class="btn">${I('kbd')}Отправить через клавиатуру</div></div>
 <div class="home"><i></i></div>
</section>`});
})();

/* ===== глава 3 · продолжение: imOwn, docsDeleteConfirm, mailFullTranslation, tgOffline, imOffline, channelDisconnect ===== */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const HOME='<div class="home"><i></i></div>';
const WV=[.35,.7,.5,.9,.6,.3,.8,1,.55,.4,.75,.6,.95,.5,.3,.65,.85,.45,.7,.35,.55,.9,.6,.4,.75,.5,.3,.6,.45,.35];
const wave=()=>WV.map(h=>`<i class="q" style="height:${Math.round(6+h*22)}px"></i>`).join('');

/* 3.4 · своими словами — «Сообщения» (iMessage и SMS) */
def('imOwn',{html:`<section class="scr sc3 town iown">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm im">${I('im')}</span><div><b>Своими словами</b><span>Ответ Марте · Сообщения</span></div></div>
  <span class="ib"></span></div>
 <div class="wrap">
  <div class="qref"><div class="qh">${I('ret')}<span>Марта · соседка, 9:12</span></div>
   <p>Завтра с 9 до 12 отключат воду. Если нужно, оставлю вам пару бутылей.</p></div>
  <div class="gl">Ваши слова · по-русски</div>
  <div class="own"><p>Спасибо, что предупредили! Наберу воду с вечера, бутыли не&nbsp;нужны.<i class="car"></i></p>
   <div class="oa"><span class="mc">${I('mic')}</span></div></div>
  <div class="gl">Марта прочтёт · по-испански</div>
  <div class="esp"><p>¡Gracias por avisar, Marta! Llenaré agua esta noche, no&nbsp;hace falta que me dejes garrafas.</p>
   <div class="nt">${I('check')}На «tú» — как Марта пишет вам</div></div>
  <div class="tw"><span class="chp">Теплее</span><span class="chp">Короче</span><span class="chp">${I('spk')}Прослушать</span></div>
 </div>
 <div class="dock"><div class="btn">${I('kbd')}Отправить через клавиатуру</div></div>
 ${HOME}
</section>`});

/* 3.5 · «Удалить документ?» — системный action sheet iOS поверх карточки документа */
const DOCCARD=`<div class="dcd">
  <div class="dth"><div class="paper"><div class="hdr"><i class="crest"></i><span class="org">AJUNTAMENT<br>DE VALÈNCIA</span></div><h5>NOTIFICACIÓN · PADRÓN</h5><div class="ln" style="width:92%"></div><div class="ln" style="width:78%"></div><div class="ln" style="width:86%"></div><div class="ln" style="width:64%"></div></div></div>
  <div class="dtx"><b>Письмо из мэрии: продлить padrón</b><span>Фото · вчера, 18:22</span><span class="tag w">${I('clock','xs')}до 12 дек.</span></div>
 </div>`;
def('docsDeleteConfirm',{html:`<section class="scr sc3 ddel">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm doc">${I('doc')}</span><div><b>Документы и фото</b><span>Письма, бланки, скриншоты</span></div></div>
  <span class="ib">${I('more')}</span></div>
 <div class="wrap">
  ${DOCCARD}
  <div class="pa"><span class="ch sm bot">${MARK}</span><div class="card">
   <div class="k">Что это</div>
   <p>Мэрия Валенсии просит продлить padrón — регистрацию по адресу. Срок — 12 декабря.</p>
   <div class="k">Что делать</div>
   <ol class="steps"><li>Записаться на cita previa</li><li>Взять паспорт и NIE</li><li>Прийти в OMAC в день записи</li></ol>
  </div></div>
 </div>
 ${HOME}
 <div class="ias-dim"><div class="ias">
  <div class="ias-g"><div class="ias-h"><b>Удалить документ?</b><span>Фото, перевод и напоминание о сроке 12 декабря удалятся с iPhone и сервера. Отменить это нельзя.</span></div>
   <span class="ias-b red">Удалить документ</span></div>
  <span class="ias-b cn">Отменить</span>
 </div></div>
</section>`});

/* 3.6 · лист: письмо целиком — оригинал и полный перевод */
const pr=(ru,es,c)=>`<div class="pr${c?' '+c:''}"><p class="ru">${ru}</p><p class="es">${es}</p></div>`;
def('mailFullTranslation',{html:`<section class="scr sc3 mft">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm mail">${I('mail')}</span><div><b>Почта</b><span>Ayuntamiento de València</span></div></div>
  <span class="ib">${I('more')}</span></div>
 <div class="wrap"><div class="qref"><b>Renovación del padrón</b><p>Мэрия просит продлить padrón до 12 декабря.</p></div></div>
 ${HOME}
 <div class="ovl on"><div class="dim"></div>
  <div class="sheet">
   <i class="grab"></i>
   <div class="shh"><div><h4>Письмо целиком</h4><p>Ayuntamiento de València · 1 дек.</p></div><span class="x">${I('close')}</span></div>
   <div class="lg"><span>${I('tr')}Перевод</span><span class="es">Оригинал · ES</span></div>
   <div class="body">
    ${pr('<b>Тема:</b> продление регистрации по адресу (padrón)','<b>Asunto:</b> Renovación de la inscripción padronal','sub')}
    ${pr('Уважаемая госпожа!','Estimada señora:','s1')}
    ${pr('Сообщаем, что ваша регистрация в&nbsp;муниципальном реестре истекает 12&nbsp;декабря 2026&nbsp;года.','Le comunicamos que su inscripción en el Padrón Municipal caduca el 12 de diciembre de 2026.')}
    ${pr('Чтобы продлить её, запишитесь на приём (cita previa) в любое отделение OMAC и возьмите действующие паспорт и&nbsp;NIE.','Para renovarla, solicite cita previa en cualquier oficina OMAC y aporte su pasaporte y NIE en vigor.')}
    ${pr('Если не продлить вовремя, регистрацию снимут автоматически.','Si no la renueva en plazo, se iniciará la baja de oficio.','s2')}
    ${pr('С уважением, служба padrón','Atentamente, Servicio de Padrón','s3')}
   </div>
   <div class="nt">${I('check')}<span>Перевёл всё письмо, ничего не сокращал</span></div>
   <div class="btns"><span class="btn sec">${I('share')}Поделиться</span><span class="btn">${I('ret')}Ответить</span></div>
   ${HOME}
  </div></div>
</section>`});

/* 3.7–3.8 · нет сети: сообщение сохранено, объяснение придёт позже */
const WAIT=(t,s)=>`<div class="pa wt"><span class="ch sm bot">${MARK}</span><div class="card">
   <div class="wh">${I('clock')}<b>${t}</b></div>
   <p>${s}</p>
   <div class="wn">${I('bell')}<span>Пришлю уведомление, когда будет готово</span></div>
  </div></div>`;
def('tgOffline',{html:`<section class="scr sc3 off3">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm tg">${I('tg')}</span><div><b>Telegram</b><span>Ждём сеть…</span></div></div>
  <span class="ib">${I('info')}</span></div>
 <div class="offb">${I('wifioff')}<div><b>Нет сети.</b> Голосовое сохранил на&nbsp;iPhone — переведу, когда связь вернётся.</div></div>
 <div class="msgs">
  <span class="day old">Вчера</span>
  <div class="inwrap old"><span class="src">${I('user')}Пабло · автосервис · 18:40</span>
   <div class="cb2 in">Машину посмотрим завтра с утра. Позвоню, когда будет ясно, что с ней.</div></div>
  <div class="cb2 out old">Спасибо, жду звонка!</div>
  <span class="day">Сегодня</span>
  <div class="inwrap"><span class="src">${I('user')}Пабло · автосервис · 16:02</span>
   <div class="cb2 in vc">
    <div class="vm"><span class="pb2">${I('play')}</span><span class="wv2">${wave()}</span><small>0:14</small></div>
    <div class="ts pend">${I('clock')}Перевод появится, когда будет сеть</div>
   </div></div>
  ${WAIT('Объясню позже','Как только появится сеть, переведу голосовое и предложу варианты ответа. Слушать его можно уже сейчас.')}
 </div>
 <div class="dock"><div class="btn sec">${I('refresh')}Проверить сеть</div></div>
 ${HOME}
</section>`});

def('imOffline',{html:`<section class="scr sc3 off3">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm im">${I('im')}</span><div><b>Сообщения</b><span>Ждём сеть…</span></div></div>
  <span class="ib">${I('info')}</span></div>
 <div class="offb">${I('wifioff')}<div><b>Нет сети.</b> Сообщение сохранил на&nbsp;iPhone — объясню, когда связь вернётся.</div></div>
 <div class="msgs">
  <span class="day old">Пн, 30 нояб.</span>
  <div class="inwrap old"><span class="src">${I('user')}Vithas · клиника · 10:05</span>
   <div class="cb2 in">Ваша запись к стоматологу подтверждена: 9 декабря, 11:30, доктор Гомес.</div></div>
  <span class="day">Сегодня</span>
  <span class="sys">${I('share')}Вы поделились сообщением из «Сообщений»</span>
  <div class="inwrap"><span class="src">${I('user')}Vithas · клиника · 15:40</span>
   <div class="cb2 in">Le recordamos su cita el 9/12 a las 11:30 con la Dra.&nbsp;Gómez. Responda SI para confirmar o NO para anular.
    <div class="ts pend">${I('clock')}Оригинал · перевод будет позже</div>
   </div></div>
  ${WAIT('В очереди · 1 сообщение','Как только появится сеть, переведу, объясню, что от&nbsp;вас хотят, и помогу ответить.')}
 </div>
 <div class="dock"><div class="btn sec">${I('refresh')}Проверить сеть</div></div>
 ${HOME}
</section>`});

/* 3.9 · лист «Отключить канал» */
const ln=(ic,t,c)=>`<div class="ln3${c?' '+c:''}">${I(ic)}<span>${t}</span></div>`;
def('channelDisconnect',{html:`<section class="scr sc3 sc4 cdis">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>
 <div class="lt">Telegram<small>Подключён 2 ноября · @anna_valencia</small></div>
 <div class="stt">
  <div class="grp2">
   <div class="gi"><span class="gic">${I('bell')}</span><b>Уведомления</b><span class="tgl on"></span></div>
   <div class="gi"><span class="gic">${I('brain')}</span><b>Запоминать из этого канала</b><span class="tgl on"></span></div>
  </div>
  <div class="grp2"><div class="gi red"><span class="gic">${I('logout')}</span><b>Отключить канал</b></div></div>
 </div>
 ${HOME}
 <div class="ovl on"><div class="dim"></div>
  <div class="sheet">
   <i class="grab"></i>
   <div class="shh"><div><h4>Отключить Telegram?</h4><p>Подключить снова можно в любой момент</p></div><span class="x">${I('close')}</span></div>
   <div class="gl">Что изменится</div>
   ${ln('bellx','Новые сообщения и голосовые я больше не увижу')}
   ${ln('lock','Доступ к вашему аккаунту Telegram удалю сразу')}
   <div class="gl">Что останется</div>
   ${ln('doc','Переводы и ответы — в «Моих данных»')}
   ${ln('brain','Факты из Telegram в памяти — их можно забыть отдельно','m')}
   <div class="grp2 cdo"><div class="gi"><div class="tx"><b>Удалить и переписку</b><span>412 сообщений на сервере в ЕС</span></div><span class="tgl"></span></div></div>
   <div class="btn del">${I('logout')}Отключить</div>
   <span class="lnk">Отмена</span>
   ${HOME}
  </div></div>
</section>`});
})();
