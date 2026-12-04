/* Parrlo · экраны витрины · ch5 «Мои данные». def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const NAVBK=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>`;
const HOME=`<div class="home"><i></i></div>`;
const row=(ic,b,s,v)=>`<div class="gi"><span class="gic">${I(ic)}</span><div class="tx"><b>${b}</b>${s?`<span>${s}</span>`:''}</div><span class="v">${v}</span></div>`;

const DATA=`${NAVBK}
 <div class="lt">Мои данные<small>Что Parrlo хранит, где и сколько.</small></div>
 <div class="stt">
  <div class="gl gh"><span>${I('phone')}На телефоне</span><b>834 МБ</b></div>
  <div class="grp2">
   ${row('chip','Модели речи','Русский и испанский','810 МБ')}
   ${row('chats','История разговоров','Хранится 30 дней','18 МБ')}
   ${row('gear','Кэш и настройки','','6 МБ')}
  </div>
  <div class="gl gh"><span>${I('globe')}На сервере в ЕС</span><b>47 МБ</b></div>
  <div class="grp2">
   ${row('brain','Память','214 фактов о вас','1,2 МБ')}
   ${row('mail','Сообщения и письма','12 480 записей из 5 каналов','46 МБ')}
   ${row('user','Аккаунт','Анна, вход через Apple','4 КБ')}
  </div>
  <div class="m4n">${I('lock')}<span>Видите только вы. На сервере данные зашифрованы отдельным ключом, без вашего согласия на них не обучаем.</span></div>
 </div>
 <div class="dock"><div class="btns"><span class="btn sec">${I('down')}Скачать</span><span class="btn sec red">${I('trash')}Удалить…</span></div></div>
 ${HOME}`;

def('data',{html:`<section class="scr m4 c58 c5d">${DATA}</section>`});

def('eraseConfirm',{html:`<section class="scr m4 c58 c5d c5e">${DATA}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh"><span class="grab"></span>
   <div class="shh"><div><h4>Удалить мои данные?</h4><p>Это нельзя отменить.</p></div><span class="x">${I('close')}</span></div>
   <div class="dlb"><h5>${I('globe')}С сервера в ЕС</h5><ul><li>Память — 214 фактов о вас</li><li>Сообщения и письма — 12 480 записей</li><li>Подключения к каналам</li></ul></div>
   <div class="dlb"><h5>${I('phone')}С этого телефона</h5><ul><li>История разговоров и кэш — 24 МБ</li></ul></div>
   <div class="dlb stay"><h5>${I('check')}Останется</h5><ul><li>Аккаунт, подписка и модели речи</li></ul></div>
   <div class="dln">${I('clock')}<span>Резервные копии сотрутся через 30 дней.</span></div>
   <div class="btn del">${I('trash')}Удалить данные</div>
   <span class="lnk">Отмена</span>
   ${HOME}
  </div></div>
</section>`});

def('eraseDone',{html:`<section class="scr m4 c58 c5r">
 <div class="nav"><span class="ib"></span><span class="tt">Квитанция</span><span class="ib">${I('share')}</span></div>
 <div class="stt">
  <div class="rc">
   <div class="top"><span class="ok">${I('check')}</span><h3>Готово: и на сервере, и на телефоне</h3><p>Мои данные · сегодня, 12:52</p></div>
   <div class="rows">
    <div><span class="ic">${I('check')}</span><div><b>Сервер в ЕС</b><span>Память, 12 480 записей и подключения к каналам</span></div></div>
    <div><span class="ic">${I('check')}</span><div><b>Этот iPhone</b><span>История разговоров и кэш — 24 МБ</span></div></div>
    <div><span class="ic w">${I('clock')}</span><div><b>Резервные копии</b><span>Сотрутся до 3 янв. — через 30 дней</span></div></div>
    <div><span class="ic">${I('check')}</span><div><b>Журнал удалений</b><span>Записан только факт удаления, без текста</span></div></div>
   </div>
   <div class="id"><span>№ D-0412-7F3A</span><span>4 дек. 2026</span></div>
  </div>
  <div class="m4n">${I('info')}<span>Аккаунт, подписка и модели речи остались. Удалить аккаунт можно в Настройках.</span></div>
 </div>
 <div class="dock"><div class="btns"><span class="btn sec">${I('down')}Скачать PDF</span><span class="btn">Готово</span></div></div>
 ${HOME}
</section>`});
/* ---------- 5 · состояния удаления, квитанции, меню «···» (.c5x) ---------- */
const NAVMORE=(on)=>`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib mo${on?' on':''}">${I('more')}</span></div>`;
const DATA2=DATA.replace(NAVBK,NAVMORE(false));
/* лист поверх «Мои данные» */
const SHEET=(cls,inner)=>`<section class="scr m4 c58 c5d c5e c5x ${cls}">${DATA2}
 <div class="ovl" style="display:block"><div class="dim"></div>
  <div class="sheet m4sh"><span class="grab"></span>${inner}
   ${HOME}
  </div></div>
</section>`;
const SHH=(h,p,bdg,nox)=>`<div class="shh"><div>${bdg||''}<h4>${h}</h4>${p?`<p>${p}</p>`:''}</div>${nox?'':`<span class="x">${I('close')}</span>`}</div>`;
const BDG=(ic,t)=>`<span class="bdg ${t}">${I(ic)}</span>`;
/* шаг: done | run | wait | fail | stop | safe */
const ST=(s,b,t,v)=>`<div class="sr ${s}"><span class="si">${s==='done'?I('check'):s==='fail'?I('close'):s==='stop'?I('clock'):s==='safe'?I('shield'):''}</span><div><b>${b}</b>${t?`<span>${t}</span>`:''}</div>${v?`<em>${v}</em>`:''}</div>`;
const STEPS=(...r)=>`<div class="sts">${r.join('')}</div>`;

/* 1 · подтверждение с полным списком */
const FR=(b,t,v)=>`<div class="fr"><div><b>${b}</b>${t?`<span>${t}</span>`:''}</div><em>${v}</em></div>`;
def('dataConfirm',{html:SHEET('c5c',`
   ${SHH('Удалить мои данные?','Сотру всё из списка. Отменить нельзя.')}
   <div class="fl">
    <h5>${I('globe')}С сервера в ЕС<em>47 МБ</em></h5>
    ${FR('Память','214 фактов о вас','1,2 МБ')}
    ${FR('Сообщения и письма','12 480 записей из 5 каналов','46 МБ')}
    ${FR('Подключения к каналам','Telegram, WhatsApp, Gmail, iMessage, Outlook','')}
   </div>
   <div class="fl">
    <h5>${I('phone')}С этого телефона<em>24 МБ</em></h5>
    ${FR('История разговоров','За последние 30 дней','18 МБ')}
    ${FR('Кэш и настройки','Настройки вернутся к исходным','6 МБ')}
   </div>
   <div class="dln">${I('check')}<span>Останутся аккаунт, подписка и модели речи. Резервные копии сотрутся через 30 дней.</span></div>
   <div class="btn del">${I('trash')}Удалить 71 МБ</div>
   <span class="lnk">Отмена</span>`)});

/* 2 · квитанции */
const RC=(ic,t,b,s,d)=>`<div class="gi rq"><span class="gic ${t}">${I(ic)}</span><div class="tx"><b>${b}</b><span>${s}</span></div><span class="v">${d}${I('chev')}</span></div>`;
def('myDataReceipts',{html:`<section class="scr m4 c58 c5x c5q">
 ${NAVBK}
 <div class="lt">Квитанции<small>Что и когда я удалил или выгрузил. Без текста — только факты.</small></div>
 <div class="stt">
  <div class="gl">Декабрь</div>
  <div class="grp2">
   ${RC('trash','r','Удаление данных','Сервер и iPhone · 71 МБ','4 дек.')}
  </div>
  <div class="gl">Ноябрь</div>
  <div class="grp2">
   ${RC('down','','Выгрузка данных','ZIP, 52 МБ · ссылка истекла','18 нояб.')}
   ${RC('brain','r','Удаление памяти','3 факта о работе','11 нояб.')}
  </div>
  <div class="gl">Сентябрь</div>
  <div class="grp2">
   ${RC('mail','r','Отключение канала','Gmail · 2 140 писем удалено','27 сент.')}
   ${RC('down','','Выгрузка данных','ZIP, 31 МБ · ссылка истекла','2 сент.')}
  </div>
  <div class="m4n">${I('lock')}<span>Квитанции хранятся, пока есть аккаунт. В каждой — номер, по которому поддержка проверит удаление.</span></div>
 </div>
 ${HOME}
</section>`});

/* 3 · меню «···» */
def('myDataMore',{html:`<section class="scr m4 c58 c5d c5x c5m">${DATA.replace(NAVBK,NAVMORE(true))}
 <div class="pdd"></div>
 <div class="pdm">
  <div class="pi">${I('doc')}<b>Квитанции</b></div>
  <div class="pgap"></div>
  <div class="ph">Хранить сообщения и письма</div>
  <div class="pi"><span class="pk"></span><b>3 месяца</b></div>
  <div class="pi on"><span class="pk">${I('check')}</span><b>12 месяцев</b></div>
  <div class="pi"><span class="pk"></span><b>36 месяцев</b></div>
  <div class="pf">Что старше срока, удаляю сам раз в сутки.</div>
 </div>
</section>`});

/* 4 · данные ещё не готовы */
const SK=(ic,b)=>`<div class="gi"><span class="gic">${I(ic)}</span><div class="tx"><b>${b}</b><span class="sk"><i></i></span></div><span class="v sk"><i></i></span></div>`;
def('myDataUnavailable',{html:`<section class="scr m4 c58 c5d c5x c5u">${NAVBK}
 <div class="lt">Мои данные<small>Что Parrlo хранит, где и сколько.</small></div>
 <div class="stt">
  <div class="gl gh"><span>${I('phone')}На телефоне</span><b>834 МБ</b></div>
  <div class="grp2">
   ${row('chip','Модели речи','Русский и испанский','810 МБ')}
   ${row('chats','История разговоров','Хранится 30 дней','18 МБ')}
   ${row('gear','Кэш и настройки','','6 МБ')}
  </div>
  <div class="gl gh"><span>${I('globe')}На сервере в ЕС</span><b class="wt"><i class="spn"></i>Считаю</b></div>
  <div class="grp2">
   ${SK('brain','Память')}
   ${SK('mail','Сообщения и письма')}
   ${SK('user','Аккаунт')}
  </div>
  <div class="m4n">${I('clock')}<span>Сервер ещё собирает сводку — обычно до минуты. Скачать архив можно будет после. Удалить можно и сейчас: сотру всё, даже то, что ещё не посчитано.</span></div>
 </div>
 <div class="dock"><div class="btns"><span class="btn sec dis">${I('down')}Скачать</span><span class="btn sec red">${I('trash')}Удалить…</span></div></div>
 ${HOME}
</section>`});

/* 5 · удаление идёт */
def('erasePending',{html:SHEET('c5p',`
   ${SHH('Удаляю данные','Начал в 12:50. Обычно занимает до 3 минут.','',1)}
   ${STEPS(
    ST('done','Отключил каналы','5 из 5 — новые сообщения не придут'),
    ST('done','Стёр историю и кэш на iPhone','24 МБ'),
    ST('run','Удаляю сообщения и письма','8 210 из 12 480'),
    ST('wait','Память','214 фактов'),
    ST('wait','Квитанция','Пришлю, когда закончу'))}
   <div class="dln">${I('info')}<span>Можно закрыть Parrlo: сервер доделает сам, а квитанция придёт уведомлением.</span></div>
   <div class="btn sec">Свернуть</div>`)});

/* 6 · не получилось (общая ошибка) */
def('eraseFail',{html:SHEET('c5f',`
   ${SHH('Удалил не всё',"Сервер прервал удаление на сообщениях.",BDG('warn','er'))}
   ${STEPS(
    ST('done','Каналы','Все 5 отключены'),
    ST('done','iPhone','История и кэш стёрты — 24 МБ'),
    ST('fail','Сообщения и письма','Удалено 3 100 из 12 480'),
    ST('wait','Память','Не трогал — 214 фактов на месте'))}
   <div class="dln">${I('info')}<span>Повтор продолжит с места остановки. Если снова не выйдет, напишите в поддержку и назовите код <mark>E-5021</mark>.</span></div>
   <div class="btn">${I('refresh')}Повторить</div>
   <span class="lnk">Написать в поддержку</span>`)});

/* 7 · нет сети */
def('eraseOffline',{html:SHEET('c5o',`
   ${SHH('Нет интернета','С сервера удалю, когда появится сеть.',BDG('wifioff','nt'))}
   ${STEPS(
    ST('done','iPhone','История и кэш стёрты — 24 МБ'),
    ST('stop','Сервер в ЕС','Ждёт сети · запрос сохранён'))}
   <div class="dln">${I('info')}<span>Приложение можно закрыть. Как только iPhone выйдет в сеть, я начну и пришлю квитанцию.</span></div>
   <div class="btn">Хорошо</div>
   <span class="lnk">Не удалять с сервера</span>`)});

/* 8 · сервер отказал */
def('eraseRejected',{html:SHEET('c5j',`
   ${SHH('Сервер не принял запрос','Последний вход был 41 день назад. Для удаления нужен свежий — так я убеждаюсь, что это вы.',BDG('lock','er'))}
   ${STEPS(
    ST('safe','Ничего не удалено','Данные на месте — и на сервере, и на iPhone'))}
   <div class="dln">${I('info')}<span>Войдите через Apple ещё раз — и я сразу продолжу удаление.</span></div>
   <div class="btn">Войти через Apple</div>
   <span class="lnk">Отмена</span>`)});

/* 9 · сервер занят (429) */
def('erase429',{html:SHEET('c5b',`
   ${SHH('Сервер сейчас занят','Слишком много запросов на удаление. Я повторю сам — ничего делать не нужно.',BDG('clock','wn'))}
   ${STEPS(
    ST('safe','Пока ничего не удалено','Данные на месте — и на сервере, и на iPhone'),
    ST('stop','Следующая попытка','Сегодня в 13:20','через 25 мин'))}
   <div class="dln">${I('bell')}<span>Когда удалю, пришлю уведомление и квитанцию. Приложение можно закрыть.</span></div>
   <div class="btn">Хорошо</div>
   <span class="lnk">Не удалять</span>`)});

/* 10 · удаление с сервера выключено */
const OR=(ic,b,s)=>`<div class="gi"><span class="gic">${I(ic)}</span><div class="tx"><b>${b}</b><span>${s}</span></div><span class="v">${I('chev')}</span></div>`;
def('eraseOff',{html:SHEET('c5n',`
   ${SHH('Удаление с сервера выключено','Команда Parrlo чинит сбой: удаление останавливалось на полпути. Включат до 8 декабря.',BDG('info','in'))}
   <div class="gl">Что можно сейчас</div>
   <div class="grp2">
    ${OR('phone','Стереть данные на iPhone','История и кэш — 24 МБ')}
    ${OR('mail','Отключить каналы','Новые сообщения перестанут приходить')}
    ${OR('doc','Запрос по почте','privacy@parrlo.app · ответ за 30 дней')}
   </div>
   <div class="btn">${I('bell')}Сообщить, когда включат</div>
   <span class="lnk">Закрыть</span>`)});
})();
