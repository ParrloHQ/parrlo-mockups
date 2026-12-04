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
})();
