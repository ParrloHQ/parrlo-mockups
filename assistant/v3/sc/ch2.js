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
