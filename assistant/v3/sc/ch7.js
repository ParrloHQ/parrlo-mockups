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
})();
