/* Parrlo · экраны витрины · ch7 «Parrlo Chat». def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const HOME=`<div class="home"><i></i></div>`;

/* ---------- карточка контакта ---------- */
def('contact',{html:`<section class="scr m4 c58 c7c">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ta">Изменить</span></div>
 <div class="stt">
  <div class="hero7"><span class="av c2">J</span><h2>Javier</h2><p>${I('pen')}сантехник</p></div>
  <div class="act7"><span>${I('chats')}Написать</span><span>${I('call')}Позвонить</span><span>${I('tr')}Переводчик</span></div>
  <div class="grp2">
   <div class="gi"><span class="cd">ES</span><div class="tx"><b>Español</b><span>Вы читаете его по-русски</span></div><span class="v">${I('chev')}</span></div>
   <div class="gi"><span class="gic">${I('pen')}</span><div class="tx"><b>Заметка</b><span>сантехник</span></div><span class="v">${I('chev')}</span></div>
   <div class="gi"><span class="gic">${I('call')}</span><div class="tx"><b>Телефон</b><span>+34 612 48 30 71</span></div></div>
  </div>
  <div class="grp2">
   <div class="gi"><span class="gic">${I('people')}</span><b>Общие группы</b><span class="v">1${I('chev')}</span></div>
  </div>
  <div class="grp2">
   <div class="gi red"><span class="gic">${I('close')}</span><b>Заблокировать</b></div>
  </div>
 </div>
 ${HOME}
</section>`});

/* ---------- новая группа ---------- */
const mem=(c,l,n,s,lg)=>`<div class="gi mb"><span class="av ${c}">${l}</span><div class="tx"><b>${n}</b><span>${s}</span></div><span class="lg">${lg}</span><span class="rm">${I('close')}</span></div>`;
def('newGroup',{html:`<section class="scr m4 c58 c7n">
 <div class="nav"><span class="ib">${I('close')}</span><span class="tt">Новая группа</span><span class="ib"></span></div>
 <div class="stt">
  <div class="gnm"><span class="gph">${I('people')}<i>${I('cam')}</i></span><div class="fl7"><label>Название группы</label><b>Ремонт кухни<i class="car"></i></b></div></div>
  <div class="gl">Участники · 3</div>
  <div class="grp2">
   <div class="gi act"><span class="gic">${I('plus')}</span><b>Добавить участника</b></div>
   ${mem('c2','J','Javier','сантехник','ES')}
   ${mem('c1','P','Pedro','хозяин квартиры','ES')}
   ${mem('c3','O','Olga','соседка','RU')}
  </div>
  <div class="m4n">${I('tr')}<span>Каждый участник прочитает на своём языке: Javier и Pedro — по-испански, Olga — по-русски.</span></div>
 </div>
 <div class="dock"><div class="btn">Создать группу</div></div>
 ${HOME}
</section>`});

/* ---------- переписка в группе ---------- */
const og=t=>`<span class="og">${I('tr')}${t}${I('chevd','d')}</span>`;
def('group',{html:`<section class="scr ct c58 c7g">
 <div class="nav"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="av cg">${I('people')}</span><div><b>Ремонт кухни</b><span>Javier, Pedro, Olga и вы</span></div></div>
  <span class="ib">${I('more')}</span></div>
 <div class="msgs">
  <span class="day">Сегодня</span>
  <div class="sys7">${I('tr')}<span>Каждый участник прочитает на своём языке.</span></div>
  <div class="cb2 in"><b class="snd s1">Pedro</b>Javier, это Анна из квартиры 3Б. Она всё покажет.<div class="ft">${og('Перевод с испанского')}9:20</div></div>
  <div class="cb2 in"><b class="snd s2">Javier</b>Здравствуйте! Буду завтра в 10. Перекройте, пожалуйста, воду под мойкой.<div class="ft">${og('Перевод с испанского')}9:24</div></div>
  <div class="cb2 out">Хорошо, перекрою. Если задержусь, дверь откроет Olga.<div class="tr">${I('tr')}<span>Vale, la cierro. Si me retraso, os abre Olga.</span></div><div class="ft">9:26${I('dchk')}</div></div>
  <div class="cb2 in"><b class="snd s3">Olga</b>Да, я с утра дома.<div class="ft"><span class="og n">Написано по-русски</span>9:27</div></div>
 </div>
 <div class="dock"><span class="pl">${I('plus')}</span><div class="f">Сообщение по-русски</div><span class="mc">${I('mic')}</span></div>
 ${HOME}
</section>`});

/* ================= глава 7 · вход, правила, профиль, список, запросы, меню, жалобы ================= */
/* свои глифы главы (id с префиксом c7, чтобы не пересекаться со спрайтом sc.html) */
if(!document.getElementById('c7sprite'))document.body.insertAdjacentHTML('beforeend',`<svg id="c7sprite" width="0" height="0" style="position:absolute" aria-hidden="true">
 <symbol id="c7link" viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></symbol>
 <symbol id="c7qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 20.5v-.5M20.5 14v.5"/></symbol>
 <symbol id="c7copy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6.5A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2"/></symbol>
 <symbol id="c7reply" viewBox="0 0 24 24"><path d="M10 5L4 11l6 6"/><path d="M4 11h9a7 7 0 0 1 7 7v1"/></symbol>
 <symbol id="c7flag" viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 4.5h12.5l-2.5 4.25L17.5 13H5"/></symbol>
 <symbol id="c7block" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></symbol>
 <symbol id="c7laptop" viewBox="0 0 24 24"><rect x="4.5" y="5" width="15" height="10.5" rx="2"/><path d="M2.5 19h19"/></symbol>
 <symbol id="c7cloud" viewBox="0 0 24 24"><path d="M7.5 18.5h9.5a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.6a4.5 4.5 0 0 0 1.5 8.9z"/><path d="M12 10.5v3.2M12 16.2h.01"/></symbol>
 <symbol id="c7eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
 <symbol id="c7inbox" viewBox="0 0 24 24"><path d="M4 13.5l2.2-7.2A2 2 0 0 1 8.1 5h7.8a2 2 0 0 1 1.9 1.3l2.2 7.2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 13.5h4.5l1 2h5l1-2H20"/></symbol>
 <symbol id="c7rules" viewBox="0 0 24 24"><path d="M7 3.5h10a2 2 0 0 1 2 2v15l-7-3.5-7 3.5v-15a2 2 0 0 1 2-2z"/><path d="M9 9h6M9 12.5h4"/></symbol>
 <symbol id="c7smile" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></symbol>
</svg>`);

const MARK7=`<img data-mark src="../directions/mark-light.svg" alt="">`;
const TABS=on=>`<div class="tabs">${[['chats','Чаты'],['call','Звонки'],['gear','Настройки']].map(([ic,t],k)=>`<span${k===on?' class="on"':''}>${I(ic)}${t}</span>`).join('')}</div>`;
const NAV7=(t,r)=>`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt">${t||''}</span>${r||'<span class="ib"></span>'}</div>`;
const OG=og('Перевод с испанского');

/* ---------- вход в чаты ---------- */
def('signin',{html:`<section class="scr m4 c58 c7 c7si">
 ${NAV7()}
 <div class="ob">
  <div class="hero2">${MARK7}<h1>Чаты на вашем языке</h1><p class="lead">Пишите по-русски — собеседник прочитает на своём языке. Его ответы придут к вам по-русски.</p></div>
  <div class="pv7">
   <div class="cb2 in">Здравствуйте! Завтра в 10 вам удобно?<div class="ft">${og('Перевод с испанского')}9:20</div></div>
   <div class="cb2 out">Да, буду дома.<div class="tr">${I('tr')}<span>Sí, estaré en casa.</span></div></div>
  </div>
  <div class="m4n">${I('lock')}<span>Номер телефона не нужен. Вход — через Apple или Google, пароль я не вижу.</span></div>
 </div>
 <div class="obf">
  <div class="abtn apple"><svg class="lg" aria-hidden="true"><use href="#applelogo"/></svg><span>Вход с Apple</span></div>
  <div class="abtn ggl"><svg class="lg" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span>Войти с аккаунтом Google</span></div>
  <p class="fine">Продолжая, вы принимаете Условия и Политику конфиденциальности <span class="drf">черновик · юрист</span></p>
 </div>
 ${HOME}
</section>`});

/* ---------- правила общения ---------- */
const rl=(ic,b,s)=>`<div><span class="ic">${I(ic)}</span><div><b>${b}</b><span>${s}</span></div></div>`;
def('rules',{html:`<section class="scr m4 c58 c7 c7ru">
 ${NAV7()}
 <div class="lt">Правила общения<small>Коротко — чтобы всем было спокойно.</small></div>
 <div class="stt">
  <div class="pts">
   ${rl('people','Уважайте собеседника','Без оскорблений, угроз и травли — на любом языке.')}
   ${rl('shield','Без спама и обмана','Не рассылайте рекламу, не просите деньги и коды из СМС.')}
   ${rl('c7inbox','Сначала — запрос','Незнакомые люди не могут писать сразу: вы решаете, принять ли запрос.')}
   ${rl('tr','Перевод может ошибаться','Если смысл странный — нажмите «Неточно», и я покажу оригинал.')}
   ${rl('c7flag','Жалобы читают люди','За нарушения ограничиваем аккаунт или блокируем.')}
  </div>
 </div>
 <div class="dock"><div class="btn">Принимаю</div><span class="lnk">Полный текст правил</span></div>
 ${HOME}
</section>`});

/* ---------- профиль: как вас зовут ---------- */
def('profile',{html:`<section class="scr m4 c58 c7 c7pf">
 ${NAV7()}
 <div class="lt">Как вас зовут?<small>Так вас увидят собеседники. Имя я не перевожу.</small></div>
 <div class="stt">
  <div class="ph7"><span class="phc">${I('user')}<i>${I('cam')}</i></span><span class="pha">Добавить фото</span></div>
  <div class="gnm"><div class="fl7"><label>Имя</label><b>Анна<i class="car"></i></b></div></div>
  <div class="grp2">
   <div class="gi"><span class="cd">RU</span><div class="tx"><b>Русский</b><span>На нём вы пишете и читаете</span></div><span class="v">${I('chev')}</span></div>
  </div>
  <div class="m4n">${I('c7eye')}<span>Имя и фото видят только те, с кем вы переписываетесь.</span></div>
 </div>
 <div class="dock"><div class="btn">Готово</div></div>
 ${HOME}
</section>`});

/* ---------- список чатов ---------- */
const cr=(av,l,n,lg,t,msg,cnt,o)=>`<div class="cr2"><span class="av ${av}">${l}${o&&o.on?'<i class="on"></i>':''}</span><div class="tx"><div class="t1"><b>${n}</b>${lg?`<span class="lg">${lg}</span>`:''}<time${o&&o.n?' class="n"':''}>${t}</time></div><div class="t2"><p${o&&o.ty?' class="ty"':''}>${msg}</p>${cnt?`<span class="cnt${o&&o.mu?' mu':''}">${cnt}</span>`:''}</div></div></div>`;
const GRP=I('people');
const ROWS=[
 cr('c1','P','Pedro','ES','10:04',`${I('tr')}Завтра в десять пришлю сантехника`,2,{on:1,n:1}),
 cr('cg',GRP,'Ремонт кухни','ES','10:02',`${I('tr')}<em>Javier:</em> Буду завтра в 10`,4,{mu:1,n:0}),
 cr('c2','L','Lucía','ES','9:58','печатает…',1,{on:1,n:1,ty:1}),
 cr('c3','O','Olga','RU',`${I('dchk')}9:41`,'<em>Вы:</em> Спасибо, до завтра!'),
 cr('cg',GRP,'Родители · 3-Б','ES','Вчера',`${I('tr')}<em>Pedro:</em> Нужна подпись к пятнице`),
 cr('c1','A','Andrés','ES','Пн',`${I('tr')}Здравствуйте, я по объявлению…`)
];
const REQ=`<div class="rq7">${I('c7inbox')}<span><b>Запросы на переписку</b>Andrés и ещё 1</span><i>2</i>${I('chev','cv')}</div>`;
const LIST=(top,rows,extra)=>`<div class="cl">
  <div class="hd2"><h1>Чаты</h1><span class="nw">${I('newc')}</span></div>
  <div class="srch2">${I('search')}Поиск по чатам и сообщениям</div>
  ${top||''}
  <div class="cls">${(rows||ROWS).join('')}</div>
  ${extra||''}
 </div>
 ${TABS(0)}
 ${HOME}`;

def('listEmpty',{html:`<section class="scr c58 c7 c7l c7le">
 <div class="cl">
  <div class="hd2"><h1>Чаты</h1><span class="nw">${I('newc')}</span></div>
  <div class="emp7">
   <span class="et">${I('chats')}</span>
   <h2>Здесь будут ваши чаты</h2>
   <p>Отправьте ссылку тому, с кем хотите переписываться. Он пишет на своём языке — вы читаете по-русски.</p>
   <div class="btn">${I('c7link')}<span>Пригласить по ссылке</span></div>
   <span class="lnk">${I('c7qr')}<span>Показать QR-код</span></span>
  </div>
 </div>
 ${TABS(0)}
 ${HOME}
</section>`});

def('listSearch',{html:`<section class="scr c58 c7 c7l c7ls">
 <div class="sq7"><div class="sf">${I('search')}<span>сантех<i class="car"></i></span><span class="clr">${I('close')}</span></div><span class="cn">Отмена</span></div>
 <div class="sr7">
  <div class="gl">Чаты</div>
  <div class="cls">${cr('c2','J','Javier','ES','',`Заметка: <mark>сантех</mark>ник`)}</div>
  <div class="gl">Сообщения · 3</div>
  <div class="cls">
   ${cr('c1','P','Pedro','ES','10:04',`Завтра в десять пришлю <mark>сантех</mark>ника`)}
   ${cr('cg',GRP,'Ремонт кухни','ES','9:20',`<em>Pedro:</em> Javier — <mark>сантех</mark>ник, он всё сделает`)}
   ${cr('c3','O','Olga','RU','12 нояб.',`<em>Вы:</em> Посоветуешь <mark>сантех</mark>ника?`)}
  </div>
  <div class="m4n">${I('tr')}<span>Ищу и по-русски, и в оригинале: «fontanero» тоже найдётся.</span></div>
 </div>
 ${HOME}
</section>`});

const BAN=(ic,b,s,act,cls)=>`<div class="bn7${cls?' '+cls:''}">${I(ic)}<div><b>${b}</b><span>${s}</span></div>${act?`<span class="ac">${act}</span>`:''}</div>`;
const ROWS_OFF=ROWS.slice();
ROWS_OFF[3]=cr('c3','O','Olga','RU',`${I('clock')}9:41`,'<em>Вы:</em> Спасибо, до завтра!');
def('listOffline',{html:`<section class="scr c58 c7 c7l c7lo">
 ${LIST(BAN('wifioff','Нет сети — отправим, когда появится','1 сообщение ждёт отправки'),ROWS_OFF)}
</section>`});
def('listServerDown',{html:`<section class="scr c58 c7 c7l c7lo">
 ${LIST(BAN('c7cloud','Parrlo временно недоступен','Мы уже чиним. Сообщения отправим сами','Повторить','w'),ROWS_OFF)}
</section>`});

/* ---------- новый чат: лист ---------- */
const pc=(av,l,n,lg,s)=>`<div class="gi"><span class="av ${av}">${l}</span><div class="tx"><b>${n}</b><span>${s}</span></div><span class="lg">${lg}</span></div>`;
def('newChatSheet',{html:`<section class="scr c58 c7 c7l">
 ${LIST(REQ)}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh c7sh"><span class="grab"></span>
   <div class="shh"><div><h4>Новый чат</h4></div><span class="x">${I('close')}</span></div>
   <div class="grp2">
    <div class="gi"><span class="gic">${I('c7link')}</span><div class="tx"><b>Пригласить по ссылке</b><span>WhatsApp, Telegram, почта — куда удобно</span></div><span class="v">${I('chev')}</span></div>
    <div class="gi"><span class="gic">${I('c7qr')}</span><div class="tx"><b>Показать QR-код</b><span>Если собеседник рядом</span></div><span class="v">${I('chev')}</span></div>
    <div class="gi"><span class="gic">${I('people')}</span><div class="tx"><b>Новая группа</b><span>Каждый прочитает на своём языке</span></div><span class="v">${I('chev')}</span></div>
   </div>
   <div class="gl">Уже в Parrlo</div>
   <div class="grp2 pp7">
    ${pc('c2','J','Javier','ES','сантехник')}
    ${pc('c3','O','Olga','RU','соседка')}
    ${pc('c1','M','Marta','ES','учительница, 3-Б')}
   </div>
   ${HOME}
  </div></div>
</section>`});

/* ---------- настройки чатов ---------- */
const sr=(ic,b,s,v,cls)=>`<div class="gi${cls?' '+cls:''}"><span class="gic">${I(ic)}</span><div class="tx"><b>${b}</b>${s?`<span>${s}</span>`:''}</div>${v!==undefined?`<span class="v">${v}</span>`:''}</div>`;
const SET=`<div class="hdl"><h1>Настройки</h1></div>
 <div class="stt">
  <div class="me7"><span class="av c3">А</span><div class="tx"><b>Анна</b><span><svg class="ap" aria-hidden="true"><use href="#applelogo"/></svg>Вход через Apple · пишет по-русски</span></div><span class="v">${I('chev')}</span></div>
  <div class="gl">Аккаунт</div>
  <div class="grp2">
   ${sr('user','Имя и фото','','<span class="vv">Анна</span>'+I('chev'))}
   ${sr('globe','Мой язык','','<span class="vv">Русский</span>'+I('chev'))}
   ${sr('c7link','Моя ссылка-приглашение','','<span class="vv">parrlo.chat/anna</span>'+I('chev'),'lk')}
  </div>
  <div class="gl">Устройства</div>
  <div class="grp2">
   ${sr('phone','iPhone','Это устройство','')}
   ${sr('c7laptop','MacBook Air','Вчера, 21:40',I('chev'))}
  </div>
  <div class="gl">Приватность</div>
  <div class="grp2">
   ${sr('c7inbox','Кто может писать','','<span class="vv">Через запрос</span>'+I('chev'))}
   ${sr('c7eye','Показывать «в сети»','','<span class="tgl on"></span>')}
   ${sr('c7block','Заблокированные','','<span class="vv">1</span>'+I('chev'))}
  </div>
  <div class="grp2">
   ${sr('trash','Удалить аккаунт чатов','','','red')}
  </div>
 </div>`;
def('chatSettings',{html:`<section class="scr m4 c58 c7 c7st">${SET}${TABS(2)}${HOME}</section>`});

def('accountDeleteConfirm',{html:`<section class="scr m4 c58 c7 c7st c5e">${SET}${TABS(2)}${HOME}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh"><span class="grab"></span>
   <div class="shh"><div><h4>Удалить аккаунт чатов?</h4><p>Это нельзя отменить.</p></div><span class="x">${I('close')}</span></div>
   <div class="dlb"><h5>${I('trash')}Удалится</h5><ul><li>Профиль: имя, фото и ссылка-приглашение</li><li>Все переписки и группы — на iPhone и на MacBook</li></ul></div>
   <div class="dlb stay"><h5>${I('check')}Останется</h5><ul><li>Переводчик, память Parrlo и подписка</li></ul></div>
   <div class="dln">${I('info')}<span>У собеседников ваши сообщения останутся, но вместо имени будет «Удалённый аккаунт».</span></div>
   <div class="btn del">${I('trash')}Удалить аккаунт чатов</div>
   <span class="lnk">Отмена</span>
   ${HOME}
  </div></div>
</section>`});

/* ---------- запросы на переписку ---------- */
def('requests',{html:`<section class="scr m4 c58 c7 c7rq">
 ${NAV7()}
 <div class="lt">Запросы на переписку<small>Пока вы не ответите, никто не узнает, что вы прочитали.</small></div>
 <div class="stt">
  <div class="rqc">
   <div class="rh"><span class="av c1">A</span><div class="tx"><b>Andrés</b><span>Нет в ваших контактах · 9:02</span></div><span class="lg">ES</span></div>
   <div class="cb2 in">Здравствуйте, я по объявлению о квартире на Colón. Она ещё сдаётся?<div class="ft">${og('Перевод с испанского')}</div></div>
   <div class="btns"><span class="btn sec">Отклонить</span><span class="btn">Принять</span></div>
   <span class="lnk red">Заблокировать и пожаловаться</span>
  </div>
  <div class="rqc sm">
   <div class="rh"><span class="av c2">M</span><div class="tx"><b>Marco</b><span>Добрый вечер! Вы ещё продаёте велосипед?</span></div><span class="lg">IT</span></div>
  </div>
 </div>
 ${HOME}
</section>`});

/* ---------- звонки: заглушка ---------- */
def('callStub',{html:`<section class="scr c58 c7 c7l c7cs">
 <div class="cl">
  <div class="hd2"><h1>Звонки</h1></div>
  <div class="emp7">
   <span class="et">${I('call')}</span>
   <h2>Звонки появятся позже</h2>
   <p>Я учусь переводить голос на лету. А пока запишите голосовое — собеседник услышит вас и прочитает перевод.</p>
   <div class="btn sec">${I('bell')}<span>Сообщить, когда появятся</span></div>
  </div>
 </div>
 ${TABS(1)}
 ${HOME}
</section>`});

/* ---------- переписка с Andrés (основа для меню, жалобы, блокировки) ---------- */
const NAVA=`<div class="nav"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="av c1">A</span><div><b>Andrés</b><span>пишет по-испански</span></div></div>
  <span class="ib">${I('more')}</span></div>`;
const MSG_SCAM=`Я сейчас за границей. Переведите залог 500 € на эту карту — и я пришлю ключи курьером.`;
const ANDRES=(hide)=>`${NAVA}
 <div class="msgs">
  <span class="day">Сегодня</span>
  <div class="cb2 in">Здравствуйте, я по объявлению о квартире на Colón. Она ещё сдаётся?<div class="ft">${OG}9:02</div></div>
  <div class="cb2 out">Да, сдаётся. Хотите посмотреть?<div class="tr">${I('tr')}<span>Sí, sigue disponible. ¿Quiere verla?</span></div><div class="ft">9:05${I('dchk')}</div></div>
  <div class="cb2 in${hide?' gh':''}">${MSG_SCAM}<div class="ft">${OG}9:07</div></div>
 </div>
 <div class="dock"><span class="pl">${I('plus')}</span><div class="f">Сообщение по-русски</div><span class="mc">${I('mic')}</span></div>
 ${HOME}`;

def('chatMenu',{html:`<section class="scr ct c58 c7 c7g c7mn">${ANDRES(1)}
 <div class="mn7">
  <div class="rx7"><span>👍</span><span>❤️</span><span>😂</span><span>😮</span><span>🙏</span><span class="mo">${I('plus')}</span></div>
  <div class="cb2 in">${MSG_SCAM}<div class="ft">${OG}9:07</div></div>
  <div class="mm7">
   <div>Копировать${I('c7copy')}</div>
   <div>Ответить${I('c7reply')}</div>
   <div class="tw"><span>Неточно<small>Покажу оригинал и уточню перевод</small></span>${I('tr')}</div>
   <div class="red sp">Пожаловаться${I('c7flag')}</div>
  </div>
 </div>
</section>`});

def('complaintSheet',{html:`<section class="scr ct c58 c7 c7g">${ANDRES()}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh c7cp"><span class="grab"></span>
   <div class="shh"><div><h4>Жалоба</h4><p>На сообщение от Andrés</p></div><span class="x">${I('close')}</span></div>
   <div class="qt7">${MSG_SCAM}</div>
   <div class="gl">Что не так?</div>
   <div class="grp2 rd7">
    <div class="gi"><b>Спам или реклама</b><span class="rb"></span></div>
    <div class="gi on"><b>Мошенничество, просят деньги</b><span class="rb"></span></div>
    <div class="gi"><b>Оскорбления или угрозы</b><span class="rb"></span></div>
    <div class="gi"><b>Другое</b><span class="rb"></span></div>
   </div>
   <div class="gi tg7"><b>Заодно заблокировать Andrés</b><span class="tgl on"></span></div>
   <div class="btn">Отправить жалобу</div>
   <div class="dln">${I('lock')}<span>Жалобу проверит человек. Andrés не узнает, кто пожаловался.</span></div>
   ${HOME}
  </div></div>
</section>`});

def('complaintSent',{html:`<section class="scr ct c58 c7 c7g">${ANDRES()}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh c7ok"><span class="grab"></span>
   <span class="okc">${I('check')}</span>
   <h4>Спасибо.</h4>
   <p>Жалоба отправлена, Andrés заблокирован. Если найдём нарушение, ограничим его аккаунт — я напишу вам, чем всё закончилось.</p>
   <div class="grp2">
    ${sr('c7block','Andrés заблокирован','Больше не сможет вам писать','<span class="vv a">Отменить</span>')}
   </div>
   <div class="btn">Готово</div>
   ${HOME}
  </div></div>
</section>`});

def('blockSheet',{html:`<section class="scr ct c58 c7 c7g">${ANDRES()}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh c7bl"><span class="grab"></span>
   <div class="shh"><div><h4>Заблокировать Andrés?</h4></div><span class="x">${I('close')}</span></div>
   <div class="dlb"><ul><li>Он не сможет писать вам и добавлять в группы</li><li>Не увидит, когда вы в сети и что прочитали</li><li>Об этом он не узнает</li></ul></div>
   <div class="gi tg7"><b>Пожаловаться на переписку</b><span class="tgl"></span></div>
   <div class="btn del">${I('c7block')}Заблокировать</div>
   <span class="lnk">Отмена</span>
   ${HOME}
  </div></div>
</section>`});

/* ---------- переписка без сети ---------- */
def('chatOffline',{html:`<section class="scr ct c58 c7 c7g c7of">
 <div class="nav"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="av c1">P</span><div><b>Pedro</b><span>был в сети в 9:51</span></div></div>
  <span class="ib">${I('more')}</span></div>
 ${BAN('wifioff','Нет сети — отправим, когда появится','',null,'in')}
 <div class="msgs">
  <span class="day">Сегодня</span>
  <div class="cb2 in">Завтра в десять пришлю сантехника. Тебе удобно?<div class="ft">${OG}9:50</div></div>
  <div class="cb2 out">Да, отлично, буду дома.<div class="tr">${I('tr')}<span>Sí, perfecto, estaré en casa.</span></div><div class="ft">9:51${I('dchk')}</div></div>
  <div class="cb2 out pn">Ключ оставлю у соседки из 3Б, её зовут Olga.<div class="ft">${I('clock')}Ждёт сети</div></div>
  <div class="cb2 out fl">Позвони ей, если меня не будет.<div class="ft">Не отправлено</div></div>
  <span class="er7">${I('warn')}<span>Не отправлено.</span><b>Повторить</b></span>
 </div>
 <div class="dock"><span class="pl">${I('plus')}</span><div class="f">Сообщение по-русски</div><span class="mc">${I('mic')}</span></div>
 ${HOME}
</section>`});

/* ---------- удалить сообщение: системный лист iOS ---------- */
def('chatDeleteConfirm',{html:`<section class="scr ct c58 c7 c7g">
 <div class="nav"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="av c1">P</span><div><b>Pedro</b><span>в сети</span></div></div>
  <span class="ib">${I('more')}</span></div>
 <div class="msgs">
  <span class="day">Сегодня</span>
  <div class="cb2 in">Ой, извини. Сильно капает?<div class="ft">${OG}9:43</div></div>
  <div class="cb2 out">Да, за ночь набралась целая миска.<div class="tr">${I('tr')}<span>Sí, en una noche se llenó un bol entero.</span></div><div class="ft">9:44${I('dchk')}</div></div>
  <div class="cb2 in">Завтра в десять пришлю сантехника. Тебе удобно?<div class="ft">${OG}9:50</div></div>
  <div class="cb2 out sel7">Да, отлично, буду дома.<div class="tr">${I('tr')}<span>Sí, perfecto, estaré en casa.</span></div><div class="ft">9:51${I('dchk')}</div></div>
 </div>
 <div class="dock"><span class="pl">${I('plus')}</span><div class="f">Сообщение по-русски</div><span class="mc">${I('mic')}</span></div>
 ${HOME}
 <div class="as7"><div class="pn">
  <div class="hd"><b>Удалить сообщение?</b><span>Pedro уже прочитал его. У всех удалится и перевод.</span></div>
  <span class="d">Удалить у всех</span>
  <span class="d">Удалить у меня</span>
  <span class="c">Отмена</span>
 </div></div>
</section>`});
})();
