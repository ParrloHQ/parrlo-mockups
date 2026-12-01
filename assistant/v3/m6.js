/* Parrlo · M6 «Задачи» · кадры task--m6-* в #s-tk. Порядок в массивах: [ru, es, en]; ru/en — «ты» / «you», es — «tú».
   Напоминания — обычные уведомления телефона, без сети. Задача появляется только после касания «Напомнить». */
Object.assign(T,{
 't.nav':['Задачи','Tareas','Tasks'],'t.navs':['Сроки, о которых напомню','Plazos que te recordaré','Deadlines I’ll remind you of'],
 't.g1':['Сегодня','Hoy','Today'],'t.g2':['Скоро','Pronto','Soon'],'t.g3':['Готово','Hecho','Done'],
 't.urg':['Срочное','Urgente','Urgent'],
 't.a':['Оплатить квитанцию за воду','Pagar el recibo del agua','Pay the water bill'],'t.as':['Документ · Aigües de València','Documento · Aigües de València','Document · Aigües de València'],'t.at':['18:00','18:00','18:00'],
 't.b':['Ответить Хавьеру про понедельник','Responder a Javier sobre el lunes','Reply to Javier about Monday'],'t.bs':['WhatsApp · до воскресенья','WhatsApp · hasta el domingo','WhatsApp · by Sunday'],'t.bd':['6 дек','6 dic','Dec 6'],
 't.c':['Продлить регистрацию (padrón)','Renovar el padrón','Renew your padrón'],'t.cs':['Документ · Мэрия Валенсии','Documento · Ayuntamiento de València','Document · València City Hall'],'t.cd':['12 дек','12 dic','Dec 12'],
 't.c2':['Оплатить сбор за padrón','Pagar la tasa del padrón','Pay the padrón fee'],'t.c2d':['20 дек','20 dic','Dec 20'],
 't.d':['Решить по договору аренды','Decidir sobre el alquiler','Decide on the lease'],'t.ds':['Почта · Inmobiliaria Sol','Correo · Inmobiliaria Sol','Email · Inmobiliaria Sol'],'t.dd':['15 дек','15 dic','Dec 15'],
 't.e':['Записаться к врачу','Pedir cita con el médico','Book a doctor’s visit'],'t.es':['Из «Дел» · 28 ноября','De «Pendientes» · 28 de noviembre','From “To-dos” · Nov 28'],
 't.lf':['Напоминания приходят от телефона, сеть не нужна','Los avisos los envía tu móvil, sin conexión','Reminders come from your phone, no network needed'],
 /* пусто */
 't.eh':['Задач пока нет','Aún no hay tareas','No tasks yet'],
 't.ep':['Нажми «Напомнить» у срока в документе, письме или сообщении — и задача появится здесь.','Pulsa «Recordarme» junto a un plazo en un documento, correo o mensaje y la tarea aparecerá aquí.','Tap “Remind me” next to a deadline in a document, email or message and the task will show up here.'],
 't.eb':['Открыть документы','Abrir documentos','Open documents'],'t.ef':['Задача появляется только после твоего касания','La tarea aparece solo cuando tú lo pides','A task appears only after you tap'],
 /* кнопка «Напомнить» */
 't.rm':['Напомнить','Recordarme','Remind me'],
 't.rmh':['За 3 дня и в день срока, в 9:00','3 días antes y el día del plazo, a las 9:00','3 days before and on the day, at 9:00'],
 't.rmd':['Напомню 9 и 12 декабря, в 9:00','Te aviso el 9 y el 12 de diciembre, a las 9:00','I’ll remind you Dec 9 and 12, at 9:00'],
 't.rmd2':['Напомню 17 и 20 декабря, в 9:00','Te aviso el 17 y el 20 de diciembre, a las 9:00','I’ll remind you Dec 17 and 20, at 9:00'],
 't.rmc':['Изменить','Cambiar','Change'],
 't.md':['Ответь до воскресенья','Responde antes del domingo','Reply by Sunday'],'t.mds':['6 декабря · через 5 дней','6 de diciembre · en 5 días','December 6 · in 5 days'],
 't.d12':['Осталось 11 дней','Quedan 11 días','11 days left'],
 't.dd1':['15 декабря · через 14 дней','15 de diciembre · en 14 días','December 15 · in 14 days'],
 /* карточка задачи */
 't.k2':['Напомню','Aviso','Reminders'],
 't.nw':['За 3 дня и в день срока','3 días antes y el día del plazo','3 days before and on the day'],'t.nws':['9 и 12 декабря, в 9:00','9 y 12 de diciembre, a las 9:00','December 9 and 12, at 9:00'],
 't.cal':['Добавить в Календарь','Añadir al Calendario','Add to Calendar'],
 't.done':['Готово','Hecho','Done'],'t.cf':['Напоминание придёт от телефона','El aviso lo envía tu móvil','Your phone sends the reminder'],
 't.src':['Открыть документ','Abrir el documento','Open the document'],
 /* лист «Когда» */
 't.wh':['Когда напомнить?','¿Cuándo te aviso?','When should I remind you?'],
 't.wp':['Срок — 12 декабря. Выбери один или несколько вариантов.','El plazo es el 12 de diciembre. Elige una o varias opciones.','The deadline is December 12. Pick one or more.'],
 't.w7':['За неделю','1 semana antes','1 week before'],'t.w7s':['5 декабря','5 de diciembre','December 5'],
 't.w3':['За 3 дня','3 días antes','3 days before'],'t.w3s':['9 декабря','9 de diciembre','December 9'],
 't.w1':['За день','1 día antes','1 day before'],'t.w1s':['11 декабря','11 de diciembre','December 11'],
 't.w0':['В день срока','El día del plazo','On the day'],'t.w0s':['12 декабря','12 de diciembre','December 12'],
 't.wt':['Время','Hora','Time'],
 't.fk':['Срочное в день срока','Urgente el día del plazo','Urgent on the day'],'t.fks':['Пробьёт «Фокус» только в этот день','Atraviesa «Concentración» solo ese día','Breaks through Focus on that day only'],
 't.ws':['Сохранить','Guardar','Save'],'t.wf':['Обычно: за 3 дня и в день срока','Lo habitual: 3 días antes y el día del plazo','Usual: 3 days before and on the day'],
 /* календарь */
 't.ch':['Добавить в Календарь?','¿Añadir al Calendario?','Add to Calendar?'],
 't.cev':['Весь день · 12 декабря','Todo el día · 12 de diciembre','All day · December 12'],
 't.cp1':['Parrlo только добавит событие и не читает твой календарь','Parrlo solo añade el evento y no lee tu calendario','Parrlo only adds the event and never reads your calendar'],
 't.cp2':['Напоминания Parrlo приходят отдельно','Los avisos de Parrlo llegan por separado','Parrlo reminders still arrive separately'],
 't.cyes':['Добавить','Añadir','Add'],'t.cno':['Не нужно','No hace falta','Not now'],
 /* разрешение: свой экран, потом системный */
 't.ph':['Напоминать о сроках?','¿Quieres avisos de plazos?','Want deadline reminders?'],
 't.pp':['Чтобы напомнить, Parrlo нужно твоё разрешение на уведомления.','Para avisarte, Parrlo necesita tu permiso para enviar notificaciones.','To remind you, Parrlo needs your permission to send notifications.'],
 't.pa':['Напомню за 3 дня и в день срока — время ты выберешь','Te aviso 3 días antes y el día del plazo; la hora la eliges tú','I remind you 3 days before and on the day; you pick the time'],
 't.pb':['На заблокированном экране — только «Срок по документу — завтра»','En la pantalla bloqueada, solo «Plazo del documento: mañana»','On the lock screen, only “Document deadline: tomorrow”'],
 't.pc':['Уведомления приходят от телефона, сеть не нужна','Los avisos los envía tu móvil, sin conexión','Notifications come from your phone, no network needed'],
 't.pbtn':['Разрешить уведомления','Permitir notificaciones','Allow notifications'],'t.pf':['Дальше появится системный запрос','Después aparecerá la solicitud del sistema','The system prompt comes next'],
 't.sh':['«Parrlo» хочет отправлять вам уведомления','«Parrlo» quiere enviarte notificaciones','“Parrlo” Would Like to Send You Notifications'],
 't.sp':['Уведомления могут включать звуки и значки. Это можно настроить в «Настройках».','Las notificaciones pueden incluir alertas, sonidos y globos en los iconos. Se pueden configurar en Ajustes.','Notifications may include alerts, sounds and icon badges. These can be configured in Settings.'],
 't.sn':['Не разрешать','No permitir','Don’t Allow'],'t.sy':['Разрешить','Permitir','Allow'],
 /* заблокированный экран */
 't.ld':['Вторник, 1 декабря','Martes, 1 de diciembre','Tuesday, December 1'],
 't.ln':['Срок по документу — завтра','Plazo del documento: mañana','Document deadline: tomorrow'],'t.lns':['Подробности — после разблокировки','Detalles al desbloquear','Details after you unlock'],'t.lnow':['сейчас','ahora','now'],
 /* выключены */
 't.ob':['Уведомления выключены','Las notificaciones están desactivadas','Notifications are off'],'t.obs':['Напомнить не смогу, но задачи сохранены','No podré avisarte, pero las tareas se guardan','I can’t remind you, but your tasks are saved'],
 't.obtn':['Открыть настройки','Abrir Ajustes','Open Settings'],'t.of':['Включи «Уведомления» для Parrlo в настройках iPhone','Activa «Notificaciones» para Parrlo en los ajustes del iPhone','Turn on Notifications for Parrlo in iPhone Settings'],
 /* удаление */
 't.dh':['Удалить документ и 2 задачи?','¿Eliminar el documento y 2 tareas?','Delete the document and 2 tasks?'],
 't.dp':['Документ исчезнет с телефона. Вместе с ним уйдут задачи и их напоминания:','El documento desaparecerá de tu móvil, y con él estas tareas y sus avisos:','The document will disappear from your phone, together with these tasks and their reminders:'],
 't.dyes':['Удалить всё','Eliminar todo','Delete all'],'t.dno':['Не удалять','No eliminar','Keep'],
 't.mem':['Parrlo не запомнит этот документ','Parrlo no recordará este documento','Parrlo won’t remember this document'],
});
function K6(scr,st,dev){
 const k=x=>`<span data-i="${x}"></span>`;
 const I=n=>`<svg class="i"><use href="#${n}"/></svg>`;
 const v=st[1];
 const dock=(btn,foot,ic='bell')=>`<div class="dcd"><div class="btn">${btn}</div><div class="dcf">${I(ic)}${k(foot)}</div></div>`;
 const dockN=foot=>`<div class="dcd"><div class="dcf">${I('bell')}${k(foot)}</div></div>`;
 const navG=(cls,ic,t,sub)=>`<div class="nav ln"><span class="ib bk">${I('back').replace('class="i"','class="i l"')}</span><div class="who"><span class="ch sm ${cls}">${I(ic)}</span><div><b>${k(t)}</b><span>${k(sub)}</span></div></div><span class="ib">${I('more')}</span></div>`;
 const navT=()=>navG('tk','dchk','t.nav','t.navs');
 const dk=t=>`<div class="dk">${k(t)}</div>`;
 const due=(d,mo,b,s,q)=>`<div class="due ${q?'q':''}"><span class="d">${d}<small>${k(mo)}</small></span><div><b>${k(b)}</b><span>${k(s)}</span></div></div>`;
 const rm=on=>on?`<div class="rm on">${I('check')}<span>${k(on)}</span><i class="lnk">${k('t.rmc')}</i></div>`:`<div class="rm"><span class="btn sec sm">${I('bell')}${k('t.rm')}<i class="tap"></i></span><span class="rmh">${k('t.rmh')}</span></div>`;
 const head=(cls,ic,t,m)=>`<div class="dch"><span class="ch ${cls}">${I(ic)}</span><div><h1>${k(t)}</h1><span class="m">${k(m)}</span></div></div>`;
 const trow=(cls,ic,b,s,r,x)=>`<div class="tkr ${x||''}"><span class="ck">${x==='dn'?I('check'):''}</span><div class="tx"><b>${k(b)}</b><span><i class="sc ${cls}">${I(ic)}</i>${k(s)}</span></div>${r}</div>`;
 const tag=(t,c)=>`<span class="tag ${c||''}">${k(t)}</span>`;
 const bx=on=>`<span class="x_rd sq ${on?'on':''}">${on?I('check'):''}</span>`;
 let nv=navT(),body='',dk_='',cls='',ovl='',extra='';
 const cardTask=()=>head('doc','doc','t.c','t.cs')+dk('c.k2')+`<div class="dcc">${due(12,'c.mo','t.d12','c.d1s')}</div>`+dk('t.k2')
  +`<div class="own tkn">${I('bell')}<div><b>${k('t.nw')}</b><span>${k('t.nws')}</span></div>${I('chev')}</div><div class="dca"><span class="btn sec">${I('cal')}${k('t.cal')}</span></div>`;
 const docBody=(withBtn)=>head('doc','doc','c.t1','c.m1')+`<div class="x_mem">${I('lock')}<div><b>${k('c.mem')}</b><span>${k('c.mems')}</span></div><span class="x_sw"></span></div>`
  +dk('c.k1')+`<div class="dcc"><p>${k('c.w1')}</p></div>`+dk('c.k2m')+`<div class="dcc">${due(12,'c.mo','t.d12','c.d1s')}${rm()}${due(20,'c.mo','t.c2','t.c2s',1)}${rm('t.rmd2')}</div>`;
 if(v==='list'||v==='off'){
  const off=v==='off';
  const tm=(t,u)=>`<span class="rt">${off?I('bellx'):''}${u&&!off?tag('t.urg','w'):''}<b>${k(t)}</b></span>`;
  body=(off?`<div class="nob">${I('bellx')}<div><b>${k('t.ob')}</b><span>${k('t.obs')}</span></div></div>`:'')
   +dk('t.g1')+`<div class="tkl">${trow('doc','doc','t.a','t.as',tm('t.at',1))}</div>`
   +dk('t.g2')+`<div class="tkl">${trow('wa','wa','t.b','t.bs',tm('t.bd'))}${trow('doc','doc','t.c','t.cs',tm('t.cd'))}${trow('mail','mail','t.d','t.ds',tm('t.dd'))}</div>`
   +dk('t.g3')+`<div class="tkl">${trow('doc','chats','t.e','t.es','','dn')}</div>`;
  dk_=off?dock(`${I('gear')}${k('t.obtn')}`,'t.of','bellx'):dockN('t.lf');
  cls='fade';
 }
 else if(v==='empty'){
  body=`<div class="dce em"><span class="x_ill tk">${I('dchk')}</span><h2>${k('t.eh')}</h2><p>${k('t.ep')}</p></div>`;
  dk_=dock(`${I('doc')}${k('t.eb')}`,'t.ef','bell');
 }
 else if(v==='card'||v==='when'||v==='cal'){
  nv=navG('tk','dchk','t.nav','t.navs');
  body=cardTask();cls='fade';
  dk_=dock(`${I('check')}${k('t.done')}`,'t.cf');
  if(v==='when'){
   const o=(b,s,on)=>`<div class="x_opt tko ${on?'on':''}"><div><b>${k(b)}</b><span>${k(s)}</span></div>${bx(on)}</div>`;
   ovl=`<div class="ovl cs tkw" data-ov="when"><div class="dim"></div><div class="sheet"><i class="grab"></i><h4>${k('t.wh')}</h4><p class="x_lead">${k('t.wp')}</p>
   <div class="tkw-l">${o('t.w7','t.w7s',0)}${o('t.w3','t.w3s',1)}${o('t.w1','t.w1s',0)}${o('t.w0','t.w0s',1)}</div>
   <div class="own tkt">${I('clock')}<div><b>${k('t.wt')}</b></div><span class="tv">9:00</span>${I('chev')}</div>
   <div class="x_mem tkf"><div><b>${k('t.fk')}</b><span>${k('t.fks')}</span></div><span class="x_sw on"></span></div>
   <div class="btn">${k('t.ws')}</div><div class="dcf">${k('t.wf')}</div><div class="home"><i></i></div></div></div>`;
  }
  if(v==='cal'){
   ovl=`<div class="ovl cs tkc" data-ov="cal"><div class="dim"></div><div class="sheet"><i class="grab"></i><span class="x_ic2">${I('cal')}</span><h4>${k('t.ch')}</h4>
   <div class="ev"><span class="d">12<small>${k('c.mo')}</small></span><div><b>${k('t.c')}</b><span>${k('t.cev')}</span></div></div>
   <div class="x_pts"><div>${I('lock')}<span>${k('t.cp1')}</span></div><div>${I('bell')}<span>${k('t.cp2')}</span></div></div>
   <div class="btn">${k('t.cyes')}</div><div class="btn sec">${k('t.cno')}</div><div class="home"><i></i></div></div></div>`;
  }
 }
 else if(v==='rm-doc'||v==='delete'){
  nv=navG('doc','doc','d.t','d.ts');cls='fade';
  body=docBody();
  dk_=`<div class="dcd"><div class="btn">${k('c.full')}</div><div class="dcf">${I('lock')}${k('d.fine')}</div></div>`;
  if(v==='delete'){
   const r=(b,d)=>`<div class="dl"><span class="ck">${I('dchk')}</span><b>${k(b)}</b><span>${k(d)}</span></div>`;
   ovl=`<div class="ovl cs tkd" data-ov="delete"><div class="dim"></div><div class="sheet"><i class="grab"></i><span class="x_ic2 er">${I('trash')}</span><h4>${k('t.dh')}</h4><p class="x_lead">${k('t.dp')}</p>
   <div class="dls">${r('t.c','t.cd')}${r('t.c2','t.c2d')}</div>
   <div class="btn del">${k('t.dyes')}</div><div class="btn sec">${k('t.dno')}</div><div class="home"><i></i></div></div></div>`;
  }
 }
 else if(v==='rm-mail'){
  nv=navG('mail','mail','q.ml.nav','q.ml.sub');cls='fade';
  body=head('mail','mail','q.c.t','q.c.m')+dk('c.k1')+`<div class="dcc"><p>${k('q.c.w')}</p></div>`+dk('c.k2')+`<div class="dcc">${due(15,'c.mo','q.c.d','q.c.ds')}${rm()}</div>`
   +dk('c.k3')+`<div class="dcc"><div class="x_sum"><span>${k('q.c.a1')}</span><b>${k('q.c.a1v')}</b></div><div class="x_sum"><span>${k('q.c.a2')}</span><b>${k('q.c.a2v')}</b></div></div>`;
  dk_=`<div class="dcd"><div class="btn">${I('compose')}${k('q.c.btn')}</div><div class="dcf">${I('lock')}${k('q.c.f')}</div></div>`;
 }
 else if(v==='rm-msg'){
  nv=navG('wa','wa','q.wa','q.who1n');cls='fade';
  body=`<div class="via">${I('share')}${k('q.s.via')}</div><div class="pp2"><div class="x_og"><i>${k('q.s.og')}</i>${k('q.m1o')}</div><div class="x_tl"><i>${k('q.s.tr')}</i>${k('q.m1t')}</div></div>`
   +dk('q.r.k2')+`<div class="dcc"><p>${k('q.m1b')}</p></div>`+dk('c.k2')+`<div class="dcc">${due(6,'c.mo','t.md','t.mds')}${rm()}</div>`;
  dk_=`<div class="dcd"><div class="btn">${k('q.pick')}</div><div class="dcf">${I('lock')}${k('q.snd')}</div></div>`;
 }
 else if(v==='perm'||v==='sys'){
  nv=`<div class="nav ln"><span class="ib bk">${I('back').replace('class="i"','class="i l"')}</span><div class="who"><span class="ch sm tk">${I('dchk')}</span><div><b>${k('t.nav')}</b><span>${k('t.navs')}</span></div></div><span class="ib"></span></div>`;
  body=`<div class="dce"><span class="x_ill tk">${I('bell')}</span><h2>${k('t.ph')}</h2><p>${k('t.pp')}</p></div><div class="tips">${[['bell','t.pa'],['lock','t.pb'],['wifioff','t.pc']].map(x=>`<div>${I(x[0])}${k(x[1])}</div>`).join('')}</div>`;
  dk_=dock(`${I('bell')}${k('t.pbtn')}`,'t.pf','shield');
  if(v==='sys')ovl=`<div class="ovl ios-dim" data-ov="sys"><div class="ios-al"><h3>${k('t.sh')}</h3><p>${k('t.sp')}</p><div class="bt"><span>${k('t.sn')}</span><span class="p">${k('t.sy')}</span></div></div></div>`;
 }
 else if(v==='lock'){
  scr.classList.add('lk');
  scr.insertAdjacentHTML('beforeend',`<div class="lkbg"></div><div class="lkt">${I('lock')}<div class="lkd">${k('t.ld')}</div><div class="lkc">9:41</div></div>
   <div class="lkn"><span class="ch bot"><img data-mark src="../directions/mark-light.svg" alt=""></span><div><div class="r1"><b>Parrlo</b><i>${k('t.lnow')}</i></div><p>${k('t.ln')}</p><small>${k('t.lns')}</small></div></div>
   <div class="lkb"><span>${I('bell')}</span><span>${I('cam')}</span></div><div class="home"><i></i></div>`);
  return;
 }
 scr.insertAdjacentHTML('beforeend',nv+`<div class="dcb ${cls}">${body}</div>${dk_}<div class="home"><i></i></div>${ovl}`);
 scr.classList.add('dc','c4','tkx');
}
