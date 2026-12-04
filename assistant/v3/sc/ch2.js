/* Parrlo · экраны витрины · ch2 «Разговор». def(ключ,{html, init?}) */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const PAIR=`<span class="tag pair">RU${I('swap')}ES</span>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';

/* 2.1 · новый разговор */
def('idle',{html:`<section class="scr trn sc2 idl">
 <div class="top"><span class="cb">${I('back')}</span><div class="pair"><span>RU${I('swap')}ES</span></div><span class="cb">${I('clock')}</span></div>
 <div class="hero2">
  ${MARK}
  <h1>Скажите, как можете, —<br>прозвучите безупречно</h1>
  <p>Вы говорите по-русски, собеседник слышит ясный испанский. И наоборот.</p>
 </div>
 <div class="where"><span class="chp">${I('plus')}Где вы? Добавить место</span><span class="wl">Так разговор будет проще найти</span></div>
 <div class="hint">Телефон — между вами, говорите по очереди</div>
 <div class="btns2"><span class="pb a"><span class="r">${I('mic')}Я говорю</span><small>по-русски</small></span><span class="pb yo"><span class="r">${I('mic')}Yo hablo</span><small>en español</small></span></div>
 <div class="home"><i></i></div>
</section>`});

/* 2.2 · история разговоров */
const row=(ic,pl,ph,tm,pr)=>`<div class="gi hr"><span class="gic">${I(ic)}</span><div class="tx"><b>${pl}</b><span>${ph}</span></div><div class="mt"><time>${tm}</time>${pr||PAIR}</div></div>`;
def('history',{html:`<section class="scr sc2 hist">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib">${I('search')}</span></div>
 <div class="lt">Разговоры<small>38 разговоров с переводом</small></div>
 <div class="stt">
  <div class="gl">Сегодня</div>
  <div class="grp2">
   ${row('plus','Аптека · для Маши','«Добрый день! Мне нужно что‑то от кашля для ребёнка»','12:39')}
   ${row('doc','Мэрия, отделение OMAC','«Мне нужно продлить регистрацию по адресу»','10:05')}
  </div>
  <div class="gl">Вчера</div>
  <div class="grp2">
   ${row('gear','Автосервис','«Машина плохо заводится по утрам, особенно в холод»','17:20')}
   ${row('user','Соседка Кармен','«¿Te llegó el paquete? Lo dejé en la portería»','9:48')}
  </div>
  <div class="gl">2 декабря</div>
  <div class="grp2">
   ${row('plus','Поликлиника, педиатр','«У дочки третий день температура, 38 и 5»','8:40')}
   ${row('people','Агент по аренде','«Can we move the viewing to Friday?»','18:15',`<span class="tag pair">RU${I('swap')}EN</span>`)}
  </div>
 </div>
 <div class="home"><i></i></div>
</section>`});

/* 2.3 · разговор из истории */
const me=(ru,es,tm)=>`<div class="b mine">${ru}<small>${es}</small></div><span class="meta r">Вы · ${tm}</span>`;
const th=(es,ru,who,tm)=>`<div class="b them">${es}<small>${ru}</small></div><span class="meta">${who} · ${tm}</span>`;
def('historyDetail',{html:`<section class="scr trn sc2 hdt">
 <div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib">${I('share')}</span><span class="ib">${I('more')}</span></div>
 <div class="hh"><h1>Аптека · для Маши</h1><p>${I('cal')}Сегодня, 4 декабря · 12:39–12:44</p></div>
 <div class="body">
  ${me('Добрый день! Мне нужно что‑то от кашля для ребёнка, ей девять лет.','¡Buenos días! Necesito algo para la tos para mi hija de nueve años.','12:39')}
  ${th('¿Tos seca o con mocos?','Кашель сухой или с мокротой?','Фармацевт','12:40')}
  ${me('Сухой, особенно ночью.','Seca, sobre todo por la noche.','12:40')}
  ${th('Este jarabe: cinco mililitros, tres veces al día, con comida.','Этот сироп: по 5 мл три раза в день, во время еды.','Фармацевт','12:42')}
  ${me('Спасибо! Сколько с меня?','¡Gracias! ¿Cuánto es?','12:43')}
 </div>
 <div class="dock"><div class="btn">${I('mic')}Продолжить разговор</div></div>
 <div class="home"><i></i></div>
</section>`});
})();

/* ===== Глава 2 «Разговор», часть A: состояния переводчика. Общая основа — «Разговор» / «Перевод готов» ===== */
(function(){
const I=(n,c)=>`<svg class="i${c?' '+c:''}"><use href="#${n}"/></svg>`;
const MARK='<img data-mark src="../directions/mark-light.svg" alt="">';
const HOME='<div class="home"><i></i></div>';
/* иконки главы (штрих 1.8, как в спрайте) */
const SYM=`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
 <symbol id="cvcopy" viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6.5A2.5 2.5 0 0 0 13 4H6.5A2.5 2.5 0 0 0 4 6.5V13a2.5 2.5 0 0 0 2.5 2.5h2"/></symbol>
 <symbol id="cvflag" viewBox="0 0 24 24"><path d="M5 21V4.5M5 4.5h12.5l-2.5 4 2.5 4H5"/></symbol>
 <symbol id="cveye" viewBox="0 0 24 24"><path d="M3 3l18 18M10.6 6.1c.5-.1.9-.1 1.4-.1 5 0 8.5 4 9.5 6-.5 1-1.4 2.3-2.6 3.4M6.6 7.5C4.6 8.8 3.2 10.6 2.5 12c1 2 4.5 6 9.5 6 1.6 0 3-.4 4.3-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></symbol>
 <symbol id="cvcloud" viewBox="0 0 24 24"><path d="M7 19h10.5a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.3 9.6 4.75 4.75 0 0 0 7 19z"/></symbol>
</svg>`;
const TOP=(p)=>`<div class="top"><span class="cb">${I('back')}</span><div class="pair"><span>RU${I('swap')}${p||'ES'}</span></div><span class="cb">${I('more')}</span></div>`;
const BTN=(o={})=>`<div class="btns2${o.off?' off':''}"><span class="pb a"><span class="r">${I(o.ic||'mic')}Я говорю</span><small>по-русски</small></span><span class="pb yo"><span class="r">${I(o.ic||'mic')}${o.yo||'Yo hablo'}</span><small>${o.ys||'en español'}</small></span></div>`;
const HINT='Телефон — между вами, говорите по очереди';
const CTX=`<span class="ctx">${I('user')}Аптека · для Маши, 9 лет</span>`;
const DOTS='<span class="dts"><i></i><i></i><i></i></span>';
const CRT='<i class="crt"></i>';
/* реплики: прошлая своя (свёрнута), собеседник (перевод; оригинал — по запросу), свежая своя (фраза + перевод крупно) */
const OLD=(ru,es,tm,c)=>`<div class="b ow${c?' '+c:''}">${ru}<small>${es}</small></div><span class="meta r${c?' '+c:''}">Вы · ${tm}</span>`;
const THEM=(ru,tm,o={})=>`<div class="b them${o.c?' '+o.c:''}">${ru}${o.es?`<small class="og2"><span>Оригинал · ES</span>${o.es}</small>`:''}</div><span class="meta${o.c?' '+o.c:''}">${o.who||'Фармацевт'} · ${tm}</span>`;
const MINE=ru=>`<div class="b mine">${ru}</div>`;
const ES=(es,x)=>`<div class="b es${x&&x.c?' '+x.c:''}">${es}${x&&x.spk!==undefined?x.spk:`<span class="spk">${I('spk')}</span>`}</div>`;
const T1=OLD('Добрый день! Мне нужно что‑то от кашля для ребёнка, ей девять лет.','¡Buenos días! Necesito algo para la tos para mi hija de nueve años.','12:39','old');
const T2=THEM('Кашель сухой или с мокротой?','12:40');
const T3R='Сухой, особенно ночью.',T3E='Seca, sobre todo por la noche.';
const READY=MINE(T3R)+ES(T3E)+'<span class="meta r">Вы · 12:40</span>';
/* уровень голоса и «Готово» вместо двух кнопок */
const BARS=(n,s)=>{let h='';for(let i=0;i<n;i++){const v=.18+.82*Math.abs(Math.sin(i*1.31+s)*Math.cos(i*.37+s*1.7));h+=`<i style="height:${Math.round(v*100)}%${i>n-5?';opacity:.45':''}"></i>`}return h};
const LV=(t,s)=>`<div class="lv"><div class="lvm"><i class="rec"></i><span class="lvb">${BARS(30,s||1)}</span><time>${t}</time></div><span class="lvs"><i></i>Готово</span></div>`;
const S=(k,cls,p)=>def(k,{html:`<section class="scr trn sc2 cv ${cls}">${SYM}${TOP(p.pair)}${p.pre||''}<div class="body">${p.body}</div>${p.hint===''?'':`<div class="hint">${p.hint||HINT}</div>`}${p.foot===undefined?BTN():p.foot}${HOME}${p.ovl||''}</section>`});
const EC=(ic,t,tx,ac,c)=>`<div class="ec${c?' '+c:''}"><span class="eci">${I(ic)}</span><div class="tx"><b>${t}</b><span>${tx}</span>${ac?`<div class="ac2">${ac}</div>`:''}</div></div>`;

/* 2.4 · вы говорите: сырой текст как есть, с паузами и поправками */
S('speaking','cvsp',{body:CTX+T1+T2+`<div class="b mine lvt"><span class="lbl"><i class="rec"></i>Слушаю вас</span>Сухой… <em>э‑э…</em> <em>ну,</em> особенно — <em>особенно</em> ночью, <em>да.</em> И ещё<i class="crt"></i></div>`,
 hint:'Говорите как получается — паузы и «э‑э» я уберу',foot:LV('0:06',1)});

/* 2.5 · говорит собеседник: верх экрана повёрнут к нему */
S('partner','cvpt',{body:`<div class="pt"><span class="pte"><i class="rec"></i>Le escucho · español</span><h2>Hable, por favor</h2><p class="ptx">Cuando termine, lo diré en ruso.</p><p class="ptl">Seca… vale. Entonces, <em>eh</em>, este jarabe: cinco mililitros, tres veces al día<i class="crt"></i></p></div>`,
 hint:'Говорит собеседник. Протяните ему телефон — верх экрана повёрнут к нему',foot:LV('0:09',2.4)});

/* 2.6 · слушаю и привожу в порядок */
S('processing','cvpr',{body:CTX+T1+T2+`<div class="b mine cln"><span class="rw">Сухой, <s>э‑э, ну,</s> особенно <s>— особенно</s> ночью<s>, да</s></span>Сухой, особенно <span class="fm">ночью.</span>${CRT}</div><span class="meta r stl">${DOTS}Слушаю и привожу в порядок</span>`,
 foot:BTN({off:1})});

/* 2.7 · перевожу: попугай думает */
S('translating','cvtr',{body:CTX+T1+T2+MINE(T3R)+`<div class="thk">${MARK}<div class="b es dt">${DOTS}</div></div><span class="meta r">Перевожу на испанский</span>`,
 foot:BTN({off:1})});

/* 2.8 · звучит перевод */
S('playing','cvpl',{body:CTX+T1+T2+MINE(T3R)+ES(`<span class="sd">Seca, sobre todo</span> <span class="up">por la noche.</span><span class="prg"><i></i></span>`,{c:'ply',spk:'<span class="spk on"><i></i></span>'})+'<span class="meta r">Звучит перевод · 0:02 из 0:04</span>',
 hint:'Нажмите ■, чтобы остановить'});

/* 2.9 · перевод готов, RU → EN */
S('dirRuen','cven',{pair:'EN',body:`<span class="ctx">${I('user')}Агент по аренде</span>`+THEM('Здравствуйте! Когда вам удобно посмотреть квартиру?','18:14',{who:'Агент'})+MINE('Можно в пятницу после шести? В четверг я работаю допоздна.')+ES('Could we do Friday after\u00a0six? I\u00a0work late\u00a0on\u00a0Thursday.')+'<span class="meta r">Вы · 18:15</span>',
 foot:BTN({yo:'I’m speaking',ys:'in English'})});

/* 2.10 · проверьте: числа, отрицание, неуверенное распознавание */
S('notChecked','cvck',{body:CTX+THEM('Сколько ей лет и сколько она весит? Есть аллергия?','12:41')+
 MINE('Ей <mark>девять</mark> лет, весит <mark>28</mark> кило. Аллергии на <mark class="mq">пенициллин</mark> <mark>нет</mark>.')+
 ES('Tiene <mark>nueve</mark> años y pesa <mark>28</mark> kilos. <mark>No</mark> tiene alergia a la <mark class="mq">penicilina</mark>.',{spk:''})+
 `<div class="chk"><div class="chh">${I('warn')}<b>Проверьте, прежде чем озвучу</b></div>
  <div class="chl"><mark>9 · 28</mark><span>Числа: ошибка дорого стоит</span><mark>нет</mark><span>Отрицание: меняет смысл</span><mark class="mq">пенициллин</mark><span>Расслышал неуверенно</span></div>
  <div class="ac2"><span class="sb2 p">${I('spk')}Всё верно, озвучить</span><span class="sb2">Исправить</span></div></div>`,hint:''});

/* 2.11 · меню фразы: своя и собеседника */
const MENU=(lb,orig)=>`<div class="mnu"><div class="mo"><span>${lb}</span><p>${orig}</p></div><div class="mi">Копировать${I('cvcopy')}</div><div class="mi">Неточно${I('cvflag')}</div></div>`;
S('calloutMe','cvcm',{body:CTX+T1+T2+READY,
 ovl:`<div class="ovl" style="display:block"><div class="dim"></div><div class="cm mn2">${MINE(T3R)}${ES(T3E)}${MENU('Вы сказали дословно','«Сухой, э‑э, ну, особенно — особенно ночью, да»')}</div></div>`});
S('calloutTr','cvct',{body:CTX+T1+T2+READY,
 ovl:`<div class="ovl" style="display:block"><div class="dim"></div><div class="cm">${THEM('Кашель сухой или с мокротой?','12:40')}${MENU('Оригинал · испанский','«¿Tos seca o con mocos?»')}</div></div>`});

/* 2.12 · оригинал рядом с переводом */
S('origShown','cvog',{body:CTX+T1+THEM('Кашель сухой или с мокротой?','12:40',{es:'¿Tos seca o con mocos?',c:'old'})+OLD(T3R,T3E,'12:40')+
 THEM('Этот сироп: по 5 мл три раза в день, во время еды.','12:42',{es:'Este jarabe: cinco mililitros, tres veces al día, con comida.'})});

/* 2.13 · он или она */
const GT=(on)=>`<div class="gt"><div class="gth">${MARK}<b>${on?'Собеседница — она':'Он или она?'}</b><span class="x2">${I('close')}</span></div>
 <p>${on?'Поправил окончания и дальше буду переводить в женском роде.':'По‑испански этого не слышно, а в русском от этого зависят окончания: «проверил» или «проверила».'}</p>
 <div class="sg2"><span>Он</span><span${on?' class="on"':''}>Она</span></div></div>`;
const GB=(on)=>THEM(on?'Я <u class="ok">проверила</u>: этого сиропа нет, но <span class="nw">я <u class="ok">заказала</u></span> его на завтра.':'Я <u>проверил</u>: этого сиропа нет, но <span class="nw">я <u>заказал</u></span> его на завтра.','12:43');
S('genderTip','cvgd',{body:CTX+OLD(T3R,T3E,'12:40','old')+GB()+GT(),hint:''});
S('genderW','cvgd',{body:CTX+OLD(T3R,T3E,'12:40','old')+GB(1)+GT(1),hint:''});

/* 2.14 · подсказка «Нажмите на фразу» */
S('tapTip','cvtt',{body:CTX+T1+T2+READY+`<div class="tip">${I('info')}<div><b>Нажмите на фразу</b><span>Покажу оригинал, скопирую или отмечу неточность</span></div><span class="x2">${I('close')}</span></div>`});

/* 2.15 · разговор без памяти */
S('incognito','cvin',{body:`<span class="ctx inc">${I('cveye')}<span><b>Без памяти</b> · разговор не сохранится</span></span>`+T1+T2,
 hint:'Когда выйдете, я забуду этот разговор'});

/* 2.16 · ошибки посреди фразы: сеть, сервер, лимит облака */
const PEND=MINE(T3R)+'<span class="meta r">Вы · 12:40 · ещё не переведено</span>';
S('errorDemo','cver',{body:CTX+T1+T2+PEND+EC('wifioff','Нет сети — не успел перевести','Фразу я сохранил. Распознавать могу и без интернета, а переведу, как только сеть вернётся.',
 `<span class="sb2 p">${I('refresh')}Повторить</span><span class="sb2">Скачать языки</span>`),hint:''});
S('errorDemoServer','cver',{body:CTX+T1+T2+PEND+EC('refresh','Сервер перевода не отвечает','Интернет в порядке — молчит мой сервер. Фразу я сохранил и сам повторю через 8 секунд.',
 `<span class="sb2 p">${I('refresh')}Повторить сейчас</span><span class="sb2">Отмена</span>`),hint:''});
S('errorDemoQuota','cver',{body:CTX+T1+T2+MINE(T3R)+ES(T3E)+`<span class="meta r"><span class="dv">${I('phone')}Переведено на iPhone</span> · 12:40</span>`+EC('cvcloud','Облако на сегодня закончилось','До полуночи перевожу на iPhone — чуть проще, зато без лимита. Облако вернётся завтра.','','inf'),hint:''});

/* 2.17 · нет доступа к микрофону */
S('errMic','cvmc',{body:CTX+T1+T2+EC('micoff','Нет доступа к микрофону','Без него я не слышу ни вас, ни собеседника. Разрешите доступ в Настройках — разговор не потеряется.',
 `<span class="sb2 p">${I('gear')}Настройки</span><span class="sb2">${I('kbd')}Напечатать</span>`),hint:'',foot:BTN({off:1,ic:'micoff'})});

/* 2.18 · плашки: нет сети, модели готовятся */
S('errNet','cvbn',{pre:`<div class="bn">${I('wifioff')}<div><b>Нет сети.</b> Слушаю и распознаю на iPhone, переведу, когда сеть вернётся.</div></div>`,body:CTX+T1+T2});
S('errModel','cvbn',{pre:`<div class="bn inf">${I('down')}<div><b>Модели готовятся · 64%</b><span>Пока перевожу через интернет, скоро смогу и без него.</span><span class="prg2"><i></i></span></div></div>`,body:CTX+T1+T2});
})();
