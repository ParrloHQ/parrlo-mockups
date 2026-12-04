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
