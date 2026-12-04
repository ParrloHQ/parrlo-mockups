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
