/* Parrlo · экраны витрины · ch2b «Разговор», часть B. def(ключ,{html, init?}) */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const HOME='<div class="home"><i></i></div>';
const PAIR=`<span class="tag pair">RU${I('swap')}ES</span>`;
const SOON='<span class="soon">скоро</span>';
const TOP=(r)=>`<div class="top"><span class="cb">${I('back')}</span><div class="pair"><span>RU${I('swap')}ES</span></div><span class="cb">${I(r||'more')}</span></div>`;
const BTNS=`<div class="hint">Телефон — между вами, говорите по очереди</div>
 <div class="btns2"><span class="pb a"><span class="r">${I('mic')}Я говорю</span><small>по-русски</small></span><span class="pb yo"><span class="r">${I('mic')}Yo hablo</span><small>en español</small></span></div>`;

/* реплики переводчика: ваша (русский → испанский) и собеседника (испанский → русский) */
const mine=(ru,es,tm,cls)=>`<div class="b mine${cls?' '+cls:''}">${ru}</div><div class="b es${cls?' '+cls:''}">${es}<span class="spk">${I('spk')}</span></div><span class="meta r${cls?' '+cls:''}">Вы · ${tm}</span>`;
const them=(es,ru,tm,cls)=>`<div class="b them${cls?' '+cls:''}">${es}<small>${ru}</small></div><span class="meta${cls?' '+cls:''}">Фармацевт · ${tm}</span>`;
const CTX=`<span class="ctx">${I('user')}Аптека · для Маши, 9 лет</span>`;

/* баннер поверх разговора: иконка, заголовок, текст, действия */
const BNR=(ic,t,tx,ac,soon)=>`<div class="bnr"><span class="bic">${I(ic)}</span><div class="tx">${soon?SOON:''}<b>${t}</b><span>${tx}</span>${ac?`<div class="ac">${ac}</div>`:''}</div><span class="bx">${I('close')}</span></div>`;

/* разговор в аптеке: фон для баннеров */
const CONV=(cls,bnr,body)=>`<section class="scr trn sc2 c2b ${cls}">
 ${TOP()}
 ${bnr||''}
 <div class="body">${body}</div>
 ${BTNS}
 ${HOME}
</section>`;
const PHARM=`${CTX}
 ${them('¿Tos seca o con mocos?','Кашель сухой или с мокротой?','12:40','x1')}
 ${mine('Сухой, особенно ночью.','Seca, sobre todo por la noche.','12:40')}`;

/* ===== облачный лимит ===== */
def('quota',{html:CONV('cq',BNR('clock','Облачный перевод на сегодня закончился','Дальше перевожу на iPhone — чуть проще, но разговор не прервётся. Облако вернётся завтра.',`<span class="sb2 p">Хорошо</span><span class="sb2">Снять лимит</span>`),PHARM)});

def('quotaLine',{html:CONV('cql','',`${CTX}
 ${mine('Сухой, особенно ночью.','Seca, sobre todo por la noche.','12:40','x1')}
 <div class="qln"><span>${I('phone')}<em>Дальше перевожу на iPhone. Облачный перевод вернётся завтра</em></span></div>
 ${them('Este jarabe: cinco mililitros, tres veces al día, con comida.','Этот сироп: по 5 мл три раза в день, во время еды.','12:42')}`)});

/* ===== режим «Текст» ===== */
const MODE=`<div class="mode"><span>${I('mic')}Голос</span><span class="on">${I('kbd')}Текст</span></div>`;
const CMP=(ph)=>`<div class="cmp3"><div class="f">${ph}</div><span class="snd">${I('up')}</span></div>`;
const TXT=(cls,body,ph)=>`<section class="scr trn sc2 c2b ctx2 ${cls}">
 ${TOP('clock')}
 ${MODE}
 <div class="tb">${body}</div>
 ${CMP(ph)}
 ${HOME}
</section>`;

def('textEmpty',{html:TXT('cte',`<div class="temp">
  <span class="tile">${I('kbd')}</span>
  <h2>Перевод текста</h2>
  <p>Вставьте сообщение на испанском — переведу. Напишите ответ по‑русски — переведу вежливо.</p>
  <span class="sb2 p">${I('doc')}Вставить из буфера</span>
 </div>`,'Текст на русском или испанском')});

const SCHOOL_ES='Buenas tardes. Les recordamos que el lunes 7 no hay clase por el puente. El comedor también estará cerrado.';
const SCHOOL_RU='Добрый день. Напоминаем: в понедельник, 7‑го, занятий нет — длинные выходные. Столовая тоже не работает.';
def('textMsg',{html:TXT('ctm',`<span class="lab">Вставлено · испанский</span>
 <div class="b them">${SCHOOL_ES}</div>
 <div class="res"><span class="lab">${I('tr')}По‑русски</span><p>${SCHOOL_RU}</p>
  <div class="ac"><span class="sb2 p">${I('ret')}Ответить</span><span class="sb2">Копировать</span></div></div>`,'Ответ по‑русски — переведу')});

def('textReply',{html:TXT('ctr',`<div class="prev"><span class="lab">Сообщение · перевод</span><p>${SCHOOL_RU}</p></div>
 <div class="b mine">Спасибо, что предупредили! А во вторник, 8‑го, тоже выходной?</div>
 <div class="b es">¡Muchas gracias por avisar! ¿El martes 8 tampoco hay clase?<span class="spk">${I('spk')}</span></div>
 <div class="rmeta"><span class="tag">${I('check','xs')}Вежливо, на «usted»</span><span class="meta">Вы · 18:06</span></div>
 <div class="ac"><span class="sb2 p">Копировать</span><span class="sb2">${I('share')}Поделиться</span></div>`,'Ещё сообщение')});

/* ===== листы поверх разговора ===== */
const SHEET=(cls,inner)=>CONV(cls,'',`${CTX}
 ${them('¿Tos seca o con mocos?','Кашель сухой или с мокротой?','12:40')}
 ${mine('Сухой, особенно ночью.','Seca, sobre todo por la noche.','12:40')}
 ${them('Este jarabe: cinco mililitros, tres veces al día, con comida.','Этот сироп: по 5 мл три раза в день, во время еды.','12:42')}`).replace('</section>',`<div class="ovl" style="display:block"><div class="dim"></div>
 <div class="sheet">${inner}${HOME}</div></div>
</section>`);
const SHH=(t,p,pre)=>`<span class="grab"></span><div class="shh"><div>${pre||''}<h4>${t}</h4><p>${p}</p></div><span class="x">${I('close')}</span></div>`;

def('summary',{html:SHEET('csm',`${SHH('Итог разговора','Аптека · для Маши · 12:39–12:44')}
 <div class="gl">Главное</div>
 <ul class="kp">
  <li>Кашель сухой, хуже ночью</li>
  <li>Фармацевт посоветовала сироп от сухого кашля</li>
  <li>Если через 3 дня не лучше — к педиатру</li>
 </ul>
 <div class="gl">Цифры и даты</div>
 <div class="nums">
  <div><b>5 мл</b><span>три раза в день, во время еды</span></div>
  <div><b>3 дня</b><span>потом — к педиатру</span></div>
  <div><b>8,95 €</b><span>сироп</span></div>
 </div>
 <p class="fine">Итог составлен по переводу. Дозировку сверьте с упаковкой.</p>
 <div class="row2"><span class="btn sec">${I('doc')}Копировать</span><span class="btn">${I('share')}Поделиться</span></div>`)});

def('report',{html:SHEET('crp',`${SHH('Что не так с переводом?','Так я научусь переводить точнее')}
 <div class="qt"><p>Este jarabe: cinco mililitros, tres veces al día, con comida.</p><span>Этот сироп: по 5 мл три раза в день, во время еды.</span></div>
 <div class="opts">
  <div class="on"><i class="rd"></i>Неверный смысл</div>
  <div><i class="rd"></i>Не те слова, числа или имена</div>
  <div><i class="rd"></i>Грубо или не тем тоном</div>
  <div><i class="rd"></i>Я неверно расслышал фразу</div>
 </div>
 <div class="fld">Комментарий · необязательно</div>
 <div class="btn">Отправить</div>
 <p class="fine">Отправлю только эту фразу и перевод, без записи голоса.</p>`)});

/* ===== поиск по разговорам и пустая история ===== */
const hrow=(ic,pl,ph,tm)=>`<div class="gi hr"><span class="gic">${I(ic)}</span><div class="tx"><b>${pl}</b><span>${ph}</span></div><div class="mt"><time>${tm}</time>${PAIR}</div></div>`;
def('homeSearch',{html:`<section class="scr sc2 hist c2b chs">
 <div class="sbar"><div class="sf">${I('search')}<span class="q">сироп</span><span class="cl">${I('close')}</span></div><span class="cn">Отменить</span></div>
 <div class="stt">
  <div class="gl">По‑русски · 2</div>
  <div class="grp2">
   ${hrow('plus','Аптека · для Маши','«Этот <mark>сироп</mark>: по 5 мл три раза в день, во время еды»','Сегодня')}
   ${hrow('plus','Поликлиника, педиатр','«Можно давать <mark>сироп</mark> вместе с жаропонижающим?»','2 дек.')}
  </div>
  <div class="gl">По‑испански · 1</div>
  <div class="grp2">
   ${hrow('plus','Аптека у дома','«¿Tiene <mark>jarabe</mark> sin azúcar para niños?»','28 нояб.')}
  </div>
  <p class="fine">Ищу в разговорах на обоих языках. Всё хранится только на этом iPhone.</p>
 </div>
 ${HOME}
</section>`});

def('historyEmpty',{html:`<section class="scr sc2 hist c2b che">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>
 <div class="lt">Разговоры</div>
 <div class="emp2">
  <span class="tile">${MARK}</span>
  <h2>Здесь появятся ваши разговоры</h2>
  <p>Я сохраняю их только на этом iPhone. Удалить можно в любой момент.</p>
 </div>
 <div class="dock"><div class="btn">${I('mic')}Начать разговор</div></div>
 ${HOME}
</section>`});

/* ===== расширение «Поделиться» поверх чужого мессенджера ===== */
const HOST_ES='Hola, Anna. El técnico pasará el martes entre las 9 y las 11 para revisar la caldera. ¿Le viene bien? Si no, puede dejar las llaves en la portería.';
const HOST_RU='Здравствуйте, Анна! Мастер придёт во вторник с 9 до 11 проверить котёл. Вам удобно? Если нет, можно оставить ключи у консьержа.';
const SHARE=(cls,inner)=>`<section class="scr c2b cxt ${cls}">
 <div class="hst">
  <div class="hn">${I('back','l')}<span class="av">J</span><b>Javier</b></div>
  <div class="hm">
   <span class="hd">Сегодня</span>
   <div class="hb in">¡Buenos días!</div>
   <div class="hb in sel">${HOST_ES}</div>
  </div>
 </div>
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="xsh">
   <div class="xn"><span class="xl">Отменить</span><span class="xt">${MARK}Parrlo</span><span class="xl"></span></div>
   <div class="xb">${inner}</div>
   ${HOME}
  </div></div>
</section>`;
const XSRC=`<span class="lab">Текст · испанский</span><div class="xsrc">${HOST_ES}</div>`;

def('shareExt',{html:SHARE('cx1',`${XSRC}
 <div class="res"><span class="lab">${I('tr')}По‑русски</span><p>${HOST_RU}</p></div>
 <div class="xf"><div class="btn">${I('doc')}Копировать перевод</div><div class="btn sec">${I('ret')}Ответить в Parrlo</div></div>`)});

def('shareExtWorking',{html:SHARE('cx2',`${XSRC}
 <div class="res wk"><span class="lab"><i class="spin"></i>Перевожу на русский…</span><i class="sk"></i><i class="sk"></i><i class="sk s"></i></div>
 <div class="xf"><div class="btn off">${I('doc')}Копировать перевод</div><div class="btn sec off">${I('ret')}Ответить в Parrlo</div></div>`)});

def('shareExtFailed',{html:SHARE('cx3',`${XSRC}
 <div class="fail"><span class="fic">${I('wifioff')}</span><div><b>Не получилось перевести</b><span>Нет интернета, а испанский для работы без сети ещё не скачан.</span></div></div>
 <div class="xf"><div class="btn">${I('refresh')}Повторить</div><div class="btn sec">${I('down')}Скачать языки в Parrlo</div></div>`)});

/* ===== скоро: второй телефон и собеседники ===== */
function qr(){ /* условный QR 25×25: три метки, «шум» по сиду, пустой центр под знак */
 const N=25;let s=7,h='';const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 const fin=(x,y)=>`<path d="M${x} ${y}h7v7h-7zM${x+1} ${y+1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const inF=(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);const inC=x>8&&x<16&&y>8&&y<16;
  if(!inF&&!inC&&rnd()<.5)h+=`<rect x="${x}" y="${y}" width="1" height="1"/>`;
 }
 return `<svg class="qr" viewBox="-1 -1 27 27" shape-rendering="crispEdges">${fin(0,0)}${fin(N-7,0)}${fin(0,N-7)}${h}</svg>`;
}
def('qr',{html:SHEET('cqr',`${SHH('Разговор на двух телефонах','Собеседник наведёт камеру — и увидит перевод у себя',SOON)}
 <div class="qrb"><div class="qrc">${qr()}<span class="qm">${MARK}</span></div></div>
 <div class="pts2">
  <div><span class="n">1</span><span>Собеседник сканирует код камерой — приложение ставить не нужно</span></div>
  <div><span class="n">2</span><span>Каждый говорит в свой телефон, перевод приходит обоим</span></div>
 </div>
 <div class="btn sec">${I('share')}Отправить ссылку</div>`)});

def('guestOn',{html:CONV('cgo',BNR('people','Гость на связи','Видит и слышит перевод на своём телефоне. Говорите как обычно.','',1),PHARM)});
def('guestLeft',{html:CONV('cgl',BNR('user','Гость вышел','Разговор продолжается на этом iPhone.',`<span class="sb2 p">${I("share")}Позвать снова</span>`,1),PHARM)});
def('tabsSave',{html:CONV('cts',BNR('user','Сохранить собеседника?','Фармацевт · испанский. В следующий раз язык и обращение подставятся сами.',`<span class="sb2 p">Сохранить</span><span class="sb2">Не нужно</span>`,1),PHARM)});
})();
