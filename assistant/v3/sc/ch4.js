/* Parrlo · экраны витрины · ch4 «Память». def(ключ,{html, init?}) */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const NAV=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>`;

/* 4.1 · Настройки → Память */
def('settingsMemory',{html:`<section class="scr sc4 smem">
 ${NAV}
 <div class="lt">Память<small>Так я перевожу точнее: знаю, кто такой Хавьер и где вы живёте.</small></div>
 <div class="stt">
  <div class="grp2">
   <div class="gi"><span class="gic">${I('brain')}</span><div class="tx"><b>Память</b><span>Запоминать факты из разговоров и писем</span></div><span class="tgl on"></span></div>
  </div>
  <div class="grp2">
   <div class="gi"><span class="gic">${I('user')}</span><div class="tx"><b>Что Parrlo обо мне знает</b><span>24 факта из 5 каналов</span></div><span class="v">${I('chev')}</span></div>
   <div class="gi red"><span class="gic">${I('trash')}</span><b>Стереть память</b><span class="v">${I('chev')}</span></div>
  </div>
  <div class="nts">
   <div class="nt">${I('shield')}<span>Не запоминаю пароли, карты, NIE и темы здоровья.</span></div>
   <div class="nt">${I('info')}<span>Выключите — новое запоминать не буду. Уже&nbsp;известное останется, пока вы его не сотрёте.</span></div>
  </div>
 </div>
 <div class="home"><i></i></div>
</section>`});

/* 4.2 · лист «Забыть этот факт?» поверх «Что Parrlo знает» */
const fact=(t,ch,ic,src,cls)=>`<div class="fact${cls?' '+cls:''}"><div class="ft"><p>${t}</p><div class="from"><span class="ch xs ${ch}">${ic}</span>${src}</div></div><span class="mo">${I('more')}</span></div>`;
def('knowsForget',{html:`<section class="scr sc4 kfg">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib">${I('search')}</span></div>
 <div class="lt">Что Parrlo обо мне знает<small>Из 5 каналов · обновлено сегодня</small></div>
 <div class="seg"><span class="on">Вы</span><span>Люди</span><span>Дела</span><span>Стиль</span></div>
 <div class="scroll">
  <div class="gl">Основное</div>
  <div class="facts">
   ${fact('Вас зовут Анна, о себе пишете в женском роде','wa',I('wa'),'WhatsApp · 120 сообщений')}
   ${fact('Живёте в Валенсии, район Russafa','mail',I('mail'),'Почта и ещё 2 источника','sel')}
   ${fact('Испанский — A2, английский — свободно','tr',MARK,'Переводчик · 38 разговоров')}
  </div>
 </div>
 <div class="home"><i></i></div>
 <div class="ovl on"><div class="dim"></div>
  <div class="sheet">
   <i class="grab"></i>
   <div class="shh"><div><h4>Забыть этот факт?</h4><p>Пересоберу портрет без него</p></div><span class="x">${I('close')}</span></div>
   <div class="qt">Живёте в Валенсии, район Russafa<span class="from"><span class="ch xs mail">${I('mail')}</span>Почта и ещё 2 источника</span></div>
   <div class="dln">${I('doc')}<span>Сами письма и сообщения останутся в «Моих данных».</span></div>
   <div class="dln">${I('help')}<span>Если факт встретится снова, сначала спрошу вас.</span></div>
   <div class="btn del">${I('trash')}Забыть</div>
   <span class="lnk">Отмена</span>
   <div class="home"><i></i></div>
  </div></div>
</section>`});

/* 4.3 · Настройки → Напоминания */
const ck=(t,on)=>`<div class="gi"><b>${t}</b>${on?I('check','ck'):''}</div>`;
const rd=(t,s,on)=>`<div class="gi pv${on?' on':''}"><span class="rd">${on?I('check','xs'):''}</span><div class="tx"><b>${t}</b><span>${s}</span></div></div>`;
def('settingsReminders',{html:`<section class="scr sc4 srem">
 ${NAV}
 <div class="lt">Напоминания<small>О сроках из писем и документов: padrón, счета, записи.</small></div>
 <div class="stt">
  <div class="gl">Когда напомнить</div>
  <div class="grp2">
   ${ck('За неделю')}${ck('За 3 дня',1)}${ck('Накануне',1)}
   <div class="gi tm"><b>Во сколько</b><div class="tseg"><span>8:00</span><span class="on">9:00</span><span>13:00</span><span>19:00</span></div></div>
  </div>
  <div class="gl">На заблокированном экране</div>
  <div class="grp2 lk">
   <div class="lock"><div class="nf"><span class="ap">${MARK}</span><div><div class="nh"><b>Parrlo</b><span>9:00</span></div><p>Срок через 3 дня, 12 дек.</p><span>Подробности — в Parrlo</span></div></div></div>

   ${rd('Подробно','Срок и что сделать: «Продлить padrón»')}
   ${rd('Только срок','Без названий, имён и сумм',1)}
   ${rd('Скрыто','Просто «Напоминание Parrlo»')}
  </div>
 </div>
 <div class="home"><i></i></div>
</section>`});
})();

/* ===== глава 4 · продолжение: memConsentOn, knowsUnavailable, knowsOffline, knowsFactMenu, knowsNever, taskNew, homeDeadlines, settingsMemoryDelete ===== */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const HOME='<div class="home"><i></i></div>';
const NAV=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>`;
const NAVS=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib">${I('search')}</span></div>`;
const fact=(t,ch,ic,src,cls)=>`<div class="fact${cls?' '+cls:''}"><div class="ft"><p>${t}</p><div class="from"><span class="ch xs ${ch}">${ic}</span>${src}</div></div><span class="mo">${I('more')}</span></div>`;
const F1=fact('Вас зовут Анна, о себе пишете в женском роде','wa',I('wa'),'WhatsApp · 120 сообщений');
const F2=fact('Живёте в Валенсии, район Russafa','mail',I('mail'),'Почта и ещё 2 источника');
const F3=fact('Испанский — A2, английский — свободно','tr',MARK,'Переводчик · 38 разговоров');
const F4=fact('Арендодатель — Хавьер, пишет по-испански','wa',I('wa'),'WhatsApp · 46 сообщений');
const SEG=`<div class="seg"><span class="on">Вы</span><span>Люди</span><span>Дела</span><span>Стиль</span></div>`;
const row=(ic,b,s)=>`<div class="gi"><span class="gic">${I(ic)}</span><div class="tx"><b>${b}</b><span>${s}</span></div></div>`;

/* 4.4 · «Память включена» — согласие можно отозвать */
def('memConsentOn',{html:`<section class="scr sc4 mcon">
 <div class="nav"><span class="ib"></span><span class="tt"></span><span class="ib x0">${I('close')}</span></div>
 <div class="mh"><span class="mi">${I('brain')}<i>${I('check')}</i></span></div>
 <div class="lt">Память включена<small>Теперь я запоминаю важное из разговоров и писем: имена, адреса, сроки. Так&nbsp;перевожу точнее.</small></div>
 <div class="stt">
  <div class="grp2">
   ${row('user','Всё запомненное видно вам','Настройки → Что Parrlo обо мне знает')}
   ${row('shield','Пароли, карты и NIE не запоминаю','Даже если они есть в письмах')}
   ${row('undo','Согласие можно отозвать','В любой момент: выключите память в&nbsp;Настройках')}
  </div>
 </div>
 <div class="ft4"><p class="stamp">Согласие дано 4 декабря 2026, 9:41</p><div class="btn">Готово</div></div>
 ${HOME}
</section>`});

/* 4.5 · память пока недоступна — портрет ещё не собран */
const chs=(ch,ic,b,st,on)=>`<div class="gi"><span class="ch sm ${ch}">${ic}</span><b>${b}</b><span class="cst${on?' ok':''}">${on?I('check'):I('clock')}${st}</span></div>`;
def('knowsUnavailable',{html:`<section class="scr sc4 kfg kun">
 ${NAV}
 <div class="lt">Что Parrlo обо мне знает<small>Портрет пока не готов</small></div>
 <div class="stt">
  <div class="emp"><span class="ch bot">${MARK}</span><h3>Пока мне нечего показать</h3><p>Портрет появится, когда я разберу первые разговоры и письма. Обычно это занимает сутки.</p></div>
  <div class="gl">Разбираю · 2 из 3</div>
  <div class="grp2">
   ${chs('mail',I('mail'),'Почта','Готово',1)}
   ${chs('wa',I('wa'),'WhatsApp','Готово',1)}
   ${chs('tg',I('tg'),'Telegram','Разбираю')}
  </div>
  <div class="nts"><div class="nt">${I('bell')}<span>Пришлю уведомление, когда портрет будет готов.</span></div></div>
 </div>
 ${HOME}
</section>`});

/* 4.6 · портрет без сети — последняя сохранённая копия */
def('knowsOffline',{html:`<section class="scr sc4 kfg koff">
 ${NAVS}
 <div class="lt">Что Parrlo обо мне знает<small>Сохранённая копия · сегодня, 8:12</small></div>
 <div class="offb">${I('wifioff')}<div><b>Нет сети.</b> Показываю то, что сохранил на&nbsp;iPhone. Исправления отправлю, когда связь вернётся.</div></div>
 ${SEG}
 <div class="scroll">
  <div class="gl">Основное</div>
  <div class="facts">
   ${F1}
   <div class="fact pend"><div class="ft"><p>Живёте в Валенсии, район Benimaclet</p><div class="from q">${I('clock')}Исправлено · ждёт сети</div></div><span class="mo">${I('more')}</span></div>
   ${F3}${F4}
  </div>
 </div>
 ${HOME}
</section>`});

/* 4.7 · контекстное меню iOS на факте */
def('knowsFactMenu',{html:`<section class="scr sc4 kfg kfm">
 ${NAVS}
 <div class="lt">Что Parrlo обо мне знает<small>Из 5 каналов · обновлено сегодня</small></div>
 ${SEG}
 <div class="scroll">
  <div class="gl">Основное</div>
  <div class="facts">${F1}${F2}${F3}${F4}</div>
 </div>
 ${HOME}
 <div class="cmx">
  <div class="cmp-card"><p>Живёте в Валенсии, район Russafa</p><div class="from"><span class="ch xs mail">${I('mail')}</span>Почта и ещё 2 источника</div></div>
  <div class="cmn">
   <div class="ci"><span>Исправить</span>${I('pen')}</div>
   <div class="ci"><span>Откуда это</span>${I('doc')}</div>
   <div class="ci red"><span>Забыть</span>${I('trash')}</div>
  </div>
 </div>
</section>`});

/* 4.8 · лист «Чего Parrlo не запоминает» */
def('knowsNever',{html:`<section class="scr sc4 kfg knv">
 ${NAVS}
 <div class="lt">Что Parrlo обо мне знает<small>Из 5 каналов · обновлено сегодня</small></div>
 ${SEG}
 <div class="scroll"><div class="gl">Основное</div><div class="facts">${F1}${F2}${F3}</div></div>
 ${HOME}
 <div class="ovl on"><div class="dim"></div>
  <div class="sheet">
   <i class="grab"></i>
   <div class="shh"><div><h4>Чего Parrlo не&nbsp;запоминает</h4><p>Даже если это есть в письмах</p></div><span class="x">${I('close')}</span></div>
   <div class="grp2">
    ${row('lock','Номера карт и счетов','IBAN, CVV, срок действия')}
    ${row('shield','Пароли и коды из SMS','Коды входа и подтверждения, PIN')}
    ${row('doc','NIE, паспорт и номера документов','Вижу в письме, но не храню')}
    ${row('help','Здоровье, вера, политика','Диагнозы, лекарства, взгляды')}
   </div>
   <div class="dln">${I('info')}<span>Если такое встретится в письме, использую для ответа и сразу забуду.</span></div>
   <div class="btn">Понятно</div>
   ${HOME}
  </div></div>
</section>`});

/* 4.9 · лист «Сделать задачей» из письма со сроком */
const stp=(t)=>`<div class="sp"><span class="cb"></span><span>${t}</span></div>`;
def('taskNew',{html:`<section class="scr sc4 tnew">
 <div class="nav ln"><span class="ib bk">${I('back','l')}</span>
  <div class="who"><span class="ch sm mail">${I('mail')}</span><div><b>Почта</b><span>Ayuntamiento de València</span></div></div>
  <span class="ib">${I('more')}</span></div>
 <div class="bgl"><b>Renovación del padrón</b><span>1 дек. · padron@valencia.es</span><p>Le comunicamos que su inscripción en el Padrón Municipal caduca el 12 de diciembre de 2026. Para renovarla, solicite cita previa en cualquier oficina OMAC.</p></div>
 ${HOME}
 <div class="ovl on"><div class="dim"></div>
  <div class="sheet">
   <i class="grab"></i>
   <div class="shh"><div><h4>Сделать задачей</h4><p>Из письма мэрии · 1 дек.</p></div><span class="x">${I('close')}</span></div>
   <div class="tfl"><span class="lb">Задача</span><p>Продлить padrón<i class="car"></i></p></div>
   <div class="grp2">
    <div class="gi"><span class="gic">${I('cal')}</span><b>Срок</b><span class="v">12 дек., сб</span></div>
    <div class="gi"><span class="gic">${I('bell')}</span><b>Напомнить</b><span class="v">За 3 дня и накануне</span></div>
   </div>
   <div class="gl">Шаги · из письма</div>
   <div class="grp2 stps">
    ${stp('Записаться на cita previa')}${stp('Взять паспорт и NIE')}${stp('Прийти в OMAC в день записи')}
   </div>
   <div class="btn">${I('check')}Создать задачу</div>
   ${HOME}
  </div></div>
</section>`});

/* 4.10 · главная: ближайшие сроки над лентой */
const dl=(d,m,t,s,c)=>`<div class="dl${c?' '+c:''}"><span class="dd"><b>${d}</b><small>${m}</small></span><div class="tx"><b>${t}</b><span>${s}</span></div>${I('chev','cv')}</div>`;
const rw=(ch,ic,b,tm,p,cnt)=>`<div class="row"><span class="ch ${ch}">${ic}</span><div class="tx"><div class="t1"><b>${b}</b><time${cnt?' class="n"':''}>${tm}</time></div><div class="t2"><p>${p}</p>${cnt?`<span class="cnt">${cnt}</span>`:''}</div></div></div>`;
def('homeDeadlines',{html:`<section class="scr sc4 hdx">
 <div class="hd"><div class="wm">Pa<i>rr</i>lo</div>
  <div class="acts"><span class="ib f">${I('search','s')}</span><span class="me">А</span></div></div>
 <div class="home-wrap">
  <div class="gh2"><span>Ближайшие сроки</span><span class="lk">Все</span></div>
  <div class="dls">
   ${dl('5','дек','Iberdrola спишет 64,20 €','Завтра · из письма','hot')}
   ${dl('9','дек','Стоматолог, 11:30','Через 5 дней · Vithas')}
   ${dl('12','дек','Продлить padrón','Через 8 дней · 3 шага')}
  </div>
  <div class="gh2"><span>Лента</span></div>
  <div class="list v3">
   ${rw('wa',I('wa'),'WhatsApp','11:05','<em>Хавьер:</em> В понедельник в 10 зайду проверить котёл',2)}
   ${rw('tg',I('tg'),'Telegram','10:48','<em>Мама:</em> Как прошло в мэрии? Позвони, как сможешь',1)}
   ${rw('mail',I('mail'),'Почта','09:12','<em>Iberdrola:</em> счёт за ноябрь — 64,20 €, спишут 5 декабря',3)}
   ${rw('im',I('im'),'Сообщения','Вчера','<em>Vithas:</em> напоминание о записи 9 декабря')}
  </div>
  <div class="ask"><span>Попросите Parrlo…</span><i>${I('mic')}</i></div>
 </div>
 ${HOME}
</section>`});

/* 4.11 · лист «Удалить запомненное» — скоро (последний в главе) */
const rp=(t,on)=>`<div class="gi pv${on?' on':''}"><span class="rd">${on?I('check','xs'):''}</span><b>${t}</b></div>`;
def('settingsMemoryDelete',{html:`<section class="scr sc4 smem smdel">
 ${NAV}
 <div class="lt">Память<small>Так я перевожу точнее: знаю, кто такой Хавьер и где вы живёте.</small></div>
 <div class="stt">
  <div class="grp2"><div class="gi"><span class="gic">${I('brain')}</span><div class="tx"><b>Память</b><span>Запоминать факты из разговоров и писем</span></div><span class="tgl on"></span></div></div>
  <div class="grp2">
   <div class="gi"><span class="gic">${I('user')}</span><div class="tx"><b>Что Parrlo обо мне знает</b><span>24 факта из 5 каналов</span></div><span class="v">${I('chev')}</span></div>
   <div class="gi"><span class="gic">${I('clock')}</span><b>Удалить запомненное</b><span class="v">${I('chev')}</span></div>
  </div>
 </div>
 ${HOME}
 <div class="ovl on"><div class="dim"></div>
  <div class="sheet">
   <i class="grab"></i>
   <div class="shh"><div><span class="soon">скоро</span><h4>Удалить запомненное</h4><p>За какой период забыть факты</p></div><span class="x">${I('close')}</span></div>
   <div class="grp2 per">${rp('За последний час')}${rp('За сегодня',1)}${rp('За 7 дней')}${rp('За всё время')}</div>
   <div class="dln">${I('brain')}<span>Забуду 3 факта, которые узнал сегодня.</span></div>
   <div class="dln">${I('doc')}<span>Сами письма и сообщения останутся в&nbsp;«Моих данных».</span></div>
   <div class="btn del">${I('trash')}Удалить за сегодня</div>
   <span class="lnk">Отмена</span>
   ${HOME}
  </div></div>
</section>`});
})();
