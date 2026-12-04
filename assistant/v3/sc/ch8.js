/* Parrlo · экраны витрины · ch8 «Настройки». def(ключ,{html, init?}) */
(function(){
const I=(id,c)=>`<svg class="i${c?' '+c:''}"><use href="#${id}"/></svg>`;
const HOME=`<div class="home"><i></i></div>`;
const NAVBK=`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib"></span></div>`;

/* ---------- языки: ваш и собеседника ---------- */
const L=[['RU','Русский','','yours'],['ES','Español','испанский','on'],['EN','English','английский',''],['CA','Català','каталанский','soon'],['UK','Українська','украинский','soon']];
const li=([c,n,s,st])=>`<div class="li${st==='on'?' on':''}${st==='yours'||st==='soon'?' off':''}"><span class="cd">${c}</span><div class="tx"><b>${n}</b>${s?`<span>${s}</span>`:''}</div>${st==='on'?`<svg class="i ck"><use href="#check"/></svg>`:st==='yours'?'<span class="tag">ваш</span>':st==='soon'?'<span class="tag">скоро</span>':''}</div>`;
def('langs',{html:`<section class="scr m4 c58 c8l">${NAVBK}
 <div class="lt">Языки<small>Я переведу в обе стороны. Поменять можно в любой момент.</small></div>
 <div class="stt">
  <div class="pairc">
   <div class="pr"><span class="lb">Ваш язык</span><b>Русский</b><span class="sub">${I('phone')}Как на iPhone</span></div>
   <div class="pr on"><span class="lb">Собеседник</span><b>Español</b><span class="sub">${I('chevd')}Выберите ниже</span></div>
   <span class="swp">${I('swap')}</span>
  </div>
  <div class="gl">Язык собеседника</div>
  <div class="lst">${L.map(li).join('')}</div>
  <div class="m4n">${I('down')}<span>Для каждого языка один раз скачаю модель распознавания речи — около 400 МБ, лучше по Wi‑Fi.</span></div>
 </div>
 ${HOME}
</section>`});

/* ---------- перевод вашим голосом (скоро) ---------- */
def('voice',{html:`<section class="scr m4 c58 c8v">${NAVBK}
 <div class="lt"><span class="soon">скоро</span>Перевод вашим голосом<small>Собеседник услышит перевод вашим голосом, а&nbsp;не&nbsp;голосом Parrlo.</small></div>
 <div class="stt">
  <div class="grp2 demo8">
   <div class="pvw"><div class="pb">¿Lo tomo con comida?<small>Принимать с едой?</small></div></div>
   <div class="gi"><span class="pl">${I('play')}</span><b>Послушать пример</b><span class="v">0:03</span></div>
  </div>
  <div class="gl">Как это будет</div>
  <div class="pts m4pts how8">
   <div><span class="ic n">1</span><div><b>Запишете образец</b><span>Около минуты: прочитаете вслух короткий текст</span></div></div>
   <div><span class="ic n">2</span><div><b>Parrlo озвучит ваши переводы</b><span>Только ваши фразы и только в ваших разговорах</span></div></div>
   <div><span class="ic n">3</span><div><b>Удалить можно в любой момент</b><span>Образец и голос сотрём с сервера</span></div></div>
  </div>
 </div>
 <div class="dock"><div class="btn">${I('mic')}Записать образец</div></div>
 ${HOME}
</section>`});

/* ---------- запись образца голоса (скоро) ---------- */
def('voiceRec',{html:`<section class="scr m4 c58 c8r">
 <div class="nav"><span class="ib">${I('close')}</span><span class="tt">Образец голоса</span><span class="ib"></span></div>
 <div class="stt">
  <p class="ins"><span class="soon">скоро</span>Прочитайте вслух, как обычно говорите. Спешить не нужно.</p>
  <div class="read"><span class="dn">Здравствуйте! Меня зовут Анна. Я живу в Валенсии и понемногу учу испанский.</span> Сегодня я схожу в&nbsp;аптеку, а&nbsp;вечером позвоню маме.</div>
  <div class="recb"><span class="dot"></span><b>Идёт запись</b><span class="wave" data-wave></span><span class="tm">0:23 / 1:00</span></div>
  <div class="cns"><span class="cb">${I('check')}</span><span>Мне есть 18 лет, это мой голос</span></div>
  <div class="dln">${I('shield')}<span>Записывать можно только свой голос и только с 18 лет. Образец храним в ЕС и используем лишь для озвучки ваших переводов. <span class="drf">черновик · проверит юрист</span></span></div>
 </div>
 <div class="dock rec8"><span class="side">Заново</span><span class="stop"><i></i></span><span class="side"></span></div>
 ${HOME}
</section>`,init(scr,dev){
 const w=scr.querySelector('[data-wave]');let s='';const n=dev==='se'?22:30;
 for(let i=0;i<n;i++){const q=i>n-8;const v=q?4:Math.round(6+18*Math.abs(Math.sin(i*1.7)*Math.cos(i*.6)));s+=`<i class="${q?'q':''}" style="height:${v}px"></i>`}
 w.innerHTML=s;
}});
/* ===================== офлайн-переводчик · лицензии · ключ · диагностика · (скоро) тарифы ===================== */
const P=(d,c)=>`<svg class="i${c?' '+c:''}" viewBox="0 0 24 24">${d}</svg>`;
const KEY=P('<circle cx="8" cy="15.5" r="4.5"/><path d="M11.2 12.3L20 3.5M16.5 7l3 3M14.5 9l2 2"/>');
const COPY=P('<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6.5a2.5 2.5 0 0 0-2.5-2.5H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2"/>');
const GIFT=P('<rect x="3.5" y="8" width="17" height="4.5" rx="1.2"/><path d="M5 12.5V20h14v-7.5M12 8v12M12 8C10.5 4.8 7 4 6.6 6.2 6.3 8 9.5 8 12 8zM12 8c1.5-3.2 5-4 5.4-1.8C17.7 8 14.5 8 12 8z"/>');
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const SOON='<span class="soon">скоро</span>';
const OFL_T=s=>`<div class="lt">Офлайн-переводчик<small>${s}</small></div>`;
const OFL_S='Перевожу без интернета: в самолёте, в метро, за городом.';
/* строка языка: код, имя, подпись, правая часть */
const lr=(c,n,s,r,x='')=>`<div class="gi lr8${x}"><span class="cd">${c}</span><div class="tx"><b>${n}</b>${s}</div>${r}</div>`;
const READY=`<span class="tag g">${I('check')}Готов</span>`;
const DEL='<span class="dl">Удалить</span>';
const GET=`<span class="get8">${I('down')}Скачать</span>`;

/* установлены, работаю без сети */
const OFFLINE=`<section class="scr m4 c58 c8o">${NAVBK}
 ${OFL_T(OFL_S)}
 <div class="stt">
  <div class="st8 ok"><span class="si">${I('wifioff')}</span><div><b>Работаю без интернета</b><span>Русский ⇄ испанский, на этом iPhone</span></div></div>
  <div class="grp2"><div class="gi"><span class="gic">${I('lock')}</span><div class="tx"><b>Только на iPhone</b><span>Даже при сети не отправлять текст в облако</span></div><span class="tgl"></span></div></div>
  <div class="gl gh8"><span>Языки на iPhone</span><b>360 МБ</b></div>
  <div class="grp2">
   ${lr('RU','Русский','<span>180 МБ · версия 2026.10</span>',DEL)}
   ${lr('ES','Español','<span>180 МБ · версия 2026.10</span>',DEL)}
   <div class="gi act"><span class="gic">${I('plus')}</span><b>Добавить язык</b></div>
  </div>
  <div class="m4n">${I('info')}<span>Без интернета перевожу проще: не учитываю разговор целиком и ваш стиль. Когда сеть есть, перевожу через облако.</span></div>
 </div>
 ${HOME}
</section>`;
def('models',{html:OFFLINE});
def('offline',{html:OFFLINE});

/* только облако — моделей нет */
def('offlineCloud',{html:`<section class="scr m4 c58 c8o">${NAVBK}
 ${OFL_T(OFL_S)}
 <div class="stt">
  <div class="st8 nt"><span class="si">${I('globe')}</span><div><b>Сейчас перевожу только онлайн</b><span>Без сети перевод не работает</span></div></div>
  <div class="gl gh8"><span>Скачать на iPhone</span><b>свободно 38 ГБ</b></div>
  <div class="grp2">
   ${lr('RU','Русский','<span>180 МБ</span>',GET)}
   ${lr('ES','Español','<span>180 МБ</span>',GET)}
  </div>
  <div class="m4n">${I('phone')}<span>Перевод будет идти прямо на iPhone, текст не уйдёт в облако. Голос я и так распознаю на телефоне.</span></div>
  <div class="m4n">${I('down')}<span>Лучше по Wi‑Fi — около 2 минут. Без Wi‑Fi спрошу отдельно.</span></div>
 </div>
 <div class="dock"><div class="btn">${I('down')}Скачать оба · 360 МБ</div></div>
 ${HOME}
</section>`});

/* скачивание */
def('offlineDl',{html:`<section class="scr m4 c58 c8o">${NAVBK}
 ${OFL_T(OFL_S)}
 <div class="stt">
  <div class="st8 dl"><span class="si">${I('down')}</span><div><b>Скачиваю языки</b><span><em>292 из 360 МБ</em> · около минуты</span></div>
   <span class="pg8"><i style="width:81%"></i></span></div>
  <div class="gl gh8"><span>Языки на iPhone</span><b>готов 1 из 2</b></div>
  <div class="grp2">
   ${lr('RU','Русский','<span>180 МБ</span>',READY)}
   ${lr('ES','Español','<span><em>112 из 180 МБ</em> · 4,1 МБ/с</span><span class="pg8"><i style="width:62%"></i></span>',`<span class="pz8">${I('pause')}</span>`,' now')}
  </div>
  <div class="m4n">${I('info')}<span>Можно свернуть приложение — я докачаю сам. Скачиваю только по Wi‑Fi.</span></div>
 </div>
 <div class="dock"><div class="btn sec">${I('close')}Остановить</div></div>
 ${HOME}
</section>`});

/* только что скачано */
def('offlineReady',{html:`<section class="scr m4 c58 c8o c8rd">${NAVBK}
 <div class="lt"><span class="rdm">${MARK}<span class="ok">${I('check')}</span></span>Готово, перевожу без&nbsp;интернета<small>Русский и испанский теперь на этом iPhone. Сеть&nbsp;больше не&nbsp;нужна.</small></div>
 <div class="stt">
  <div class="grp2">
   ${lr('RU','Русский','<span>180 МБ</span>',READY)}
   ${lr('ES','Español','<span>180 МБ</span>',READY)}
  </div>
  <div class="m4n">${I('wifioff')}<span>Проверьте: включите авиарежим и скажите что‑нибудь. Я переведу.</span></div>
 </div>
 <div class="dock"><div class="btn">${I('mic')}Попробовать</div></div>
 ${HOME}
</section>`});

/* ---------- лицензии ---------- */
const LIC=[['Речь и перевод',[['whisper.cpp','MIT'],['Whisper, модели','MIT'],['CTranslate2','MIT'],['OPUS‑MT','CC BY 4.0'],['SentencePiece','Apache 2.0']]],
 ['Шрифты',[['Literata','OFL 1.1'],['Onest','OFL 1.1']]],
 ['Приложение',[['GRDB.swift','MIT'],['Swift Collections','Apache 2.0']]]];
def('licenses',{html:`<section class="scr m4 c58 c8c">${NAVBK}
 <div class="lt">Лицензии<small>Parrlo сделан на открытых проектах — спасибо&nbsp;их&nbsp;авторам.</small></div>
 <div class="stt">${LIC.map(([g,r])=>`<div class="gl">${g}</div><div class="grp2">${r.map(([n,l])=>`<div class="gi"><b>${n}</b><span class="v">${l}${I('chev')}</span></div>`).join('')}</div>`).join('')}</div>
 ${HOME}
</section>`});

def('licenseText',{html:`<section class="scr m4 c58 c8t">${NAVBK}
 <div class="lt">whisper.cpp<small>MIT License · github.com/ggml-org/whisper.cpp</small></div>
 <div class="stt">
  <div class="m4n">${I('info')}<span>Текст лицензии — на английском, как в оригинале.</span></div>
  <div class="lic8" lang="en"><div class="in"><p>MIT License</p><p>Copyright (c) 2023–2024 The ggml authors</p><p>Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:</p><p>The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.</p><p>THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.</p></div></div>
 </div>
 ${HOME}
</section>`});

/* ---------- ключ облачного перевода ---------- */
def('cloudKey',{html:`<section class="scr m4 c58 c8k">${NAVBK}
 <div class="lt">Ключ облачного перевода<small>Перевожу через облако с вашим ключом. Храню его в&nbsp;Связке&nbsp;ключей&nbsp;iPhone.</small></div>
 <div class="stt">
  <div class="key8">
   <div class="kh"><span class="gic">${KEY}</span><b>Ваш ключ</b><span class="tag g">${I('check')}Работает</span></div>
   <div class="km"><span>••••</span><span>••••</span><span>••••</span><b>7f3a</b></div>
   <div class="kf">Проверен сегодня в 12:40 · добавлен 2 дек.</div>
  </div>
  <div class="grp2">
   <div class="gi act"><span class="gic">${I('refresh')}</span><b>Проверить</b></div>
   <div class="gi"><span class="gic">${I('pen')}</span><b>Заменить ключ</b><span class="v">${I('chev')}</span></div>
   <div class="gi red"><span class="gic">${I('trash')}</span><b>Удалить</b></div>
  </div>
  <div class="m4n">${I('lock')}<span>Показываю только последние 4 символа. Без ключа перевожу через облако Parrlo.</span></div>
 </div>
 ${HOME}
</section>`});

/* ---------- диагностика (долгое нажатие на «Версия») ---------- */
const kv=(k,v,st)=>`<div class="kv"><span>${k}</span><b${st?` class="${st}"`:''}>${st?'<i></i>':''}${v}</b></div>`;
def('diagnostics',{html:`<section class="scr m4 c58 c8g">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib">${I('refresh')}</span></div>
 <div class="lt">Диагностика<small>Для поддержки. Без разговоров и личных данных.</small></div>
 <div class="stt">
  <div class="gl">Приложение</div>
  <div class="kv8">${kv('Версия','1.0 (42)')}${kv('iOS','26.1')}${kv('Устройство','<span data-dev>iPhone 17 Pro Max</span>')}${kv('Свободно','38 ГБ')}</div>
  <div class="gl">Модели</div>
  <div class="kv8">${kv('Речь · RU, ES','2026.11 · 810 МБ')}${kv('Перевод · RU ⇄ ES','2026.10 · 360 МБ')}</div>
  <div class="gl gh8"><span>Сеть</span><b>проверено в 12:41</b></div>
  <div class="kv8">${kv('Сервер Parrlo, ЕС','84 мс','ok')}${kv('Облачный перевод','120 мс','ok')}${kv('Уведомления','включены','ok')}${kv('Почта','медленно · 1,9 с','w')}</div>
 </div>
 <div class="dock"><div class="btn">${COPY}Скопировать отчёт</div><p class="rid">Отчёт R‑1204‑7F3A</p></div>
 ${HOME}
</section>`,init(scr,dev){if(dev==='se')scr.querySelector('[data-dev]').textContent='iPhone SE'}});

/* ===================== скоро ===================== */
/* тарифы */
const PL=[['Молчун','Перевод только на iPhone, без интернета и облака'],['Собеседник','Облачный перевод — 60 минут в день, 2 канала'],['Болтун','Без лимитов: все каналы, память и документы']];
const plans=sel=>`<section class="scr m4 c58 c8p">${NAVBK}
 <div class="lt">${SOON}Тарифы<small>Сейчас у вас «Собеседник». Поменять можно в любой момент.</small></div>
 <div class="stt">
  ${PL.map(([n,d],k)=>`<div class="pl8${k===sel?' on':''}"><span class="rd"></span><div class="tx"><b>${n}${k===1?'<span class="tag">ваш</span>':''}</b><span>${d}</span></div><div class="pr"><b>— €</b><span>в месяц</span></div></div>`).join('')}
  ${sel===0?`<div class="chg8"><h5>Что изменится</h5><ul><li>Буду переводить только на iPhone — проще, но без сети</li><li>WhatsApp и почту отключу, история останется</li></ul></div>`:''}
 </div>
 <div class="dock">${sel===0?'<div class="btn">Перейти на «Молчун»</div><p class="fine">С 28 декабря, когда закончится оплаченный период</p>':'<div class="btn dis">Выберите тариф</div><p class="fine">Цены позже · Восстановить покупки · Условия</p>'}</div>
 ${HOME}
</section>`;
def('plans',{html:plans(1)});
def('plansHush',{html:plans(0)});

/* общее «скоро» */
def('soon',{html:`<section class="scr m4 c58 c8s">${NAVBK}
 <div class="stt">
  <div class="sn8"><span class="mk">${MARK}</span>${SOON}<h2>Этому я ещё учусь</h2><p>Здесь появится перевод телефонных звонков. Скажу, как только заработает.</p></div>
 </div>
 <div class="dock"><div class="btn sec">${I('bell')}Сообщить, когда появится</div></div>
 ${HOME}
</section>`});

/* пригласить друга */
def('invite',{html:`<section class="scr m4 c58 c8i">${NAVBK}
 <div class="lt">${SOON}Пригласить друга<small>Тому, кому сейчас трудно с языком: у врача, в школе, с соседями.</small></div>
 <div class="stt">
  <div class="st8 ok"><span class="si">${GIFT}</span><div><b>Вам и другу — по неделе Плюса</b><span>Когда друг начнёт пользоваться Parrlo <span class="drf">условия уточним</span></span></div></div>
  <div class="gl">Ваша ссылка</div>
  <div class="ln8"><span>parrlo.com/i/anna-7f3a</span><span class="cp">${COPY}Копировать</span></div>
  <div class="gl">Отправить</div>
  <div class="sh8"><span><i class="wa">${I('wa')}</i>WhatsApp</span><span><i class="tg">${I('tg')}</i>Telegram</span><span><i class="im">${I('im')}</i>Сообщения</span></div>
  <div class="m4n">${I('people')}<span>По вашей ссылке пришли 2 человека.</span></div>
 </div>
 <div class="dock"><div class="btn">${I('share')}Поделиться ссылкой</div></div>
 ${HOME}
</section>`});

/* лимит на сегодня */
def('limit',{html:`<section class="scr m4 c58 c8m">
 <div class="nav"><span class="ib">${I('close')}</span><span class="tt"></span><span class="ib"></span></div>
 <div class="lt">${SOON}Лимит на сегодня<small>Сегодня я перевёл через облако 60 минут — это всё, что есть в «Собеседнике».</small></div>
 <div class="stt">
  <div class="mtr"><div class="mr"><span>Облачный перевод</span><b>60 из 60 мин</b></div><div class="bar"><i style="width:100%"></i></div><div class="why">Минуты вернутся завтра в 00:00 — через 5 ч 19 мин.</div></div>
  <div class="gl">А пока</div>
  <div class="grp2">
   <div class="gi"><span class="gic">${I('wifioff')}</span><div class="tx"><b>Переводить без интернета</b><span>Русский и испанский уже на iPhone</span></div>${READY}</div>
   <div class="gi"><span class="gic">${I('star')}</span><div class="tx"><b>Тарифы</b><span>Больше минут или без лимита</span></div><span class="v">${I('chev')}</span></div>
  </div>
 </div>
 <div class="dock"><div class="btn">${I('wifioff')}Переводить офлайн</div></div>
 ${HOME}
</section>`});
})();
