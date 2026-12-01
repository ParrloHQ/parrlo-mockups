/* Parrlo · M5 «Каналы» · Telegram и Сообщения (iMessage). Кадры ch--m5-* в #s-ch5 / #s-ch5feed.
   Порядок в массивах: [ru, es, en]. Чужой язык: для ru и en — испанский, для es — английский (как в M4).
   Значки каналов — нейтральные (самолётик, пузырь), без логотипов чужих брендов. */
(function(){
const ot=(k,ru,ES,EN)=>{T[k+'o']=[ES,EN,ES];T[k+'t']=[ru,ES,EN]};
Object.assign(T,{
 'p.tg':['Telegram','Telegram','Telegram'],
 'p.im':['Сообщения','Mensajes','Messages'],
 'p.oth':['Другое','Otro','Other'],
 /* подключить канал */
 'p.cn.t':['Поделиться или скопировать','Compartir o copiar','Share or copy'],
 'p.cn.i':['SMS и iMessage · поделиться или скопировать','SMS e iMessage · compartir o copiar','SMS and iMessage · share or copy'],
 /* лист памяти */
 'p.mt.h':['Запоминать Telegram?','¿Recordar Telegram?','Remember Telegram?'],
 'p.mt.p':['Сейчас Parrlo ничего не запоминает из Telegram. Если включишь, он будет помнить имена и договорённости.','Ahora Parrlo no recuerda nada de Telegram. Si lo activas, recordará nombres y acuerdos.','Right now Parrlo remembers nothing from Telegram. Turn it on and it will remember names and agreements.'],
 'p.mi.h':['Запоминать Сообщения?','¿Recordar Mensajes?','Remember Messages?'],
 'p.mi.p':['Сейчас Parrlo ничего не запоминает из Сообщений. Если включишь, он будет помнить имена и договорённости.','Ahora Parrlo no recuerda nada de Mensajes. Si lo activas, recordará nombres y acuerdos.','Right now Parrlo remembers nothing from Messages. Turn it on and it will remember names and agreements.'],
 /* «Откуда сообщение» */
 'p.s.nav':['Новое сообщение','Mensaje nuevo','New message'],'p.s.sub':['Через «Поделиться»','Con «Compartir»','With Share'],
 'p.s.got':['Получено · 11:05','Recibido · 11:05','Received · 11:05'],
 'p.s.h':['Откуда сообщение?','¿De dónde es el mensaje?','Where is the message from?'],
 'p.s.rem':['Запомню выбор: в следующий раз он будет выбран сам','Recordaré tu elección: la próxima vez saldrá marcada','I’ll remember your choice and preselect it next time'],
 'p.s.oth':['Разберу текст без привязки к каналу','Analizo el texto sin vincularlo a un canal','I’ll read the text without tying it to a channel'],
 'p.s.btn':['Разобрать сообщение','Analizar mensaje','Explain message'],
 /* пустые экраны */
 'p.e.th':['Поделись сообщением из Telegram','Comparte un mensaje de Telegram','Share a Telegram message'],
 'p.e.ih':['Поделись сообщением из Сообщений','Comparte un mensaje de Mensajes','Share a message from Messages'],
 'p.e.o1':['Поделиться','Compartir','Share'],'p.e.o1s':['Выбери Parrlo в меню «Поделиться»','Elige Parrlo en el menú «Compartir»','Pick Parrlo in the Share menu'],
 'p.e.o2':['Скопировать','Copiar','Copy'],'p.e.o2s':['Скопируй текст и вернись в Parrlo','Copia el texto y vuelve a Parrlo','Copy the text and come back to Parrlo'],
 'p.e.o3':['Голосовое','Nota de voz','Voice note'],'p.e.o3s':['Расшифрую и переведу','La transcribo y la traduzco','I’ll transcribe and translate it'],
 'p.e.sub':['Поделиться или скопировать','Compartir o copiar','Share or copy'],
 'p.e.bt':['Открыть Telegram','Abrir Telegram','Open Telegram'],'p.e.bi':['Открыть Сообщения','Abrir Mensajes','Open Messages'],
 'p.s.via':['Через «Поделиться» · 11:05','Con «Compartir» · 11:05','Via Share · 11:05'],
 'p.c.via':['Скопировано · 16:02','Copiado · 16:02','Copied · 16:02'],
 /* Telegram: Кармен */
 'p.t.who':['Кармен · соседка','Carmen · tu vecina','Carmen · your neighbor'],'p.t.n':['Кармен','Carmen','Carmen'],'p.t.av':['К','C','C'],
 'p.t.a':['Кармен предупреждает об отключении воды.','Carmen avisa de que cortan el agua.','Carmen warns that the water will be cut off.'],
 'p.t.b':['Спрашивает, нужны ли тебе канистры с водой.','Pregunta si quieres unas garrafas de agua.','She asks if you want a few jugs of water.'],
 'p.t.c':['Ответь сегодня, до вечера','Responde hoy, antes de la noche','Reply today, before evening'],
 'p.t.v1':['Да, спасибо','Sí, gracias','Yes, thanks'],'p.t.v2':['Не нужно','No hace falta','No need'],'p.t.v3':['Уточнить','Preguntar','Ask'],
 /* Сообщения: клиника */
 'p.i.who':['Clínica Sol · стоматология','Clínica Sol · tu dentista','Clínica Sol · your dentist'],'p.i.n':['Clínica Sol','Clínica Sol','Clínica Sol'],'p.i.av':['C','C','C'],
 'p.i.a':['Напоминание о приёме у стоматолога.','Recordatorio de tu cita con el dentista.','A reminder of your dentist appointment.'],
 'p.i.b':['Просят подтвердить приём в четверг, 16:30.','Quieren que confirmes la cita del jueves a las 16:30.','They want you to confirm Thursday at 4:30 pm.'],
 'p.i.c':['Ответь до среды, 2 декабря','Responde antes del miércoles 2 de diciembre','Reply by Wednesday, December 2'],
 'p.i.v1':['Подтвердить','Confirmar','Confirm'],'p.i.v2':['Перенести','Cambiar','Reschedule'],'p.i.v3':['Уточнить','Preguntar','Ask'],
 /* ответ готов */
 'p.rp.t':['Ответ Кармен','Respuesta a Carmen','Reply to Carmen'],'p.rp.i':['Ответ клинике','Respuesta a la clínica','Reply to the clinic'],
 'p.rp.ft':['Для Кармен · ES','Para Carmen · EN','For Carmen · ES'],'p.rp.fi':['Для клиники · ES','Para la clínica · EN','For the clinic · ES'],
 'p.rp.sel':['Твой вариант','Tu opción','Your choice'],
 'p.rp.s1t':['Открой чат с Кармен','Abre el chat con Carmen','Open the chat with Carmen'],'p.rp.s1i':['Открой чат с клиникой','Abre el chat con la clínica','Open the chat with the clinic'],
 'p.rp.bt':['Вставить в Telegram','Pegar en Telegram','Paste into Telegram'],'p.rp.bi':['Вставить в Сообщения','Pegar en Mensajes','Paste into Messages'],
 /* лента */
 'p.f.t':['Кармен · отключение воды','Carmen · corte de agua','Carmen · water cut'],'p.f.i':['Clínica Sol · приём в четверг','Clínica Sol · cita del jueves','Clínica Sol · Thursday appointment'],
 'p.f.dt':['сегодня','hoy','today'],'p.f.di':['до 2 дек.','hasta el 2 dic.','by Dec 2'],
 /* «Мои данные» · фильтр «Каналы» */
 'p.d.nav':['Мои данные','Mis datos','My data'],'p.d.sub':['Фильтр · Каналы','Filtro · Canales','Filter · Channels'],
 'p.d.k':['Каналы · выбрано 3 из 6','Canales · 3 de 6 elegidos','Channels · 3 of 6 selected'],
 'p.d.c1':['4 120 записей','4120 registros','4,120 items'],'p.d.c2':['3 870 записей','3870 registros','3,870 items'],'p.d.c3':['2 310 записей','2310 registros','2,310 items'],
 'p.d.c4':['Память выключена','Memoria desactivada','Memory is off'],'p.d.c5':['1 180 записей','1180 registros','1,180 items'],'p.d.c6':['1 000 записей','1000 registros','1,000 items'],
 'p.d.doc':['Документы','Documentos','Documents'],'p.d.cv':['Разговоры','Conversaciones','Conversations'],
 'p.d.btn':['Показать 10 300 записей','Mostrar 10 300 registros','Show 10,300 items'],
 'p.d.f':['Видишь только ты','Solo lo ves tú','Only you can see this'],
 /* ошибка: буфер пуст */
 'p.x.sub':['Буфер обмена','Portapapeles','Clipboard'],
 'p.x.h':['Не вижу скопированного сообщения','No veo ningún mensaje copiado','I can’t see a copied message'],
 'p.x.p':['Скопируй текст в Telegram или в Сообщениях и вернись в Parrlo.','Copia el texto en Telegram o en Mensajes y vuelve a Parrlo.','Copy the text in Telegram or Messages and come back to Parrlo.'],
 'p.x.a':['Нажми и держи сообщение','Mantén pulsado el mensaje','Press and hold the message'],'p.x.b':['Выбери «Скопировать»','Elige «Copiar»','Choose “Copy”'],'p.x.c':['Вернись в Parrlo и нажми «Повторить»','Vuelve a Parrlo y pulsa «Reintentar»','Come back to Parrlo and tap “Try again”'],
 'p.x.f':['Буфер читаю, только когда ты нажимаешь','Solo leo el portapapeles cuando tú pulsas','I only read the clipboard when you tap']
});
/* Telegram */
ot('p.t.o',  'Привет, Анна! Завтра отключат воду с 9 до 13. Хочешь, оставлю тебе пару канистр?','Hola Anna, mañana cortan el agua de 9 a 13. ¿Quieres que te guarde unas garrafas?','Hi Anna, they’re cutting the water tomorrow from 9 to 1. Do you want me to set aside a few jugs for you?');
ot('p.t.1',  'Да, спасибо, Кармен! Канистры очень пригодятся.','¡Sí, gracias, Carmen! Me vienen genial unas garrafas.','Yes, thank you, Carmen! A few jugs would be great.');
ot('p.t.2',  'Не нужно, Кармен, вода у меня есть. Спасибо, что предупредила!','No hace falta, Carmen, ya tengo agua. ¡Gracias por avisar!','No need, Carmen, I already have water. Thanks for the heads-up!');
ot('p.t.3',  'Не знаешь, вернут ли воду в 13:00?','¿Sabes si el agua vuelve a las 13:00?','Do you know if the water comes back at 1 pm?');
/* Сообщения */
ot('p.i.o',  'Здравствуйте, Анна! Ваш приём — в четверг, 3 декабря, в 16:30. Подтверждаете?','Hola Anna, su cita es el jueves 3 de diciembre a las 16:30. ¿Confirma su asistencia?','Hello Anna, your appointment is on Thursday, December 3 at 4:30 pm. Do you confirm?');
ot('p.i.1',  'Да, подтверждаю приём в четверг в 16:30. Спасибо.','Sí, confirmo la cita del jueves a las 16:30. Gracias.','Yes, I confirm Thursday at 4:30 pm. Thank you.');
ot('p.i.2',  'Нужно перенести приём. Есть окно в пятницу после обеда?','Necesito cambiar la cita. ¿Tienen hueco el viernes por la tarde?','I need to reschedule. Do you have a slot on Friday afternoon?');
ot('p.i.3',  'Хорошо. Сколько примерно длится приём?','Vale. ¿Cuánto dura la visita, más o menos?','Okay. About how long does the visit take?');
})();

function C5(scr,st,dev){
 const k=x=>`<span data-i="${x}"></span>`;
 const I=n=>`<svg class="i"><use href="#${n}"/></svg>`;
 const v=st[1];
 const dock=(btn,foot,ic='lock')=>`<div class="dcd"><div class="btn">${btn}</div><div class="dcf">${I(ic)}${k(foot)}</div></div>`;
 const back=I('back').replace('class="i"','class="i l"');
 const nav=(cls,ic,t,sub)=>`<div class="nav ln"><span class="ib bk">${back}</span><div class="who"><span class="ch sm ${cls}">${I(ic)}</span><div><b>${k(t)}</b><span>${k(sub)}</span></div></div><span class="ib">${I('more')}</span></div>`;
 const navP=(t,sub)=>`<div class="nav ln"><span class="ib bk">${back}</span><div class="who"><span class="ch sm bot"><img data-mark src="../directions/mark-light.svg" alt=""></span><div><b>${k(t)}</b><span>${k(sub)}</span></div></div><span class="ib"></span></div>`;
 const hero=(cls,ic,h,p)=>`<div class="dce"><span class="x_ill ${cls}">${I(ic)}</span><h2>${k(h)}</h2><p>${k(p)}</p></div>`;
 const opt=(cls,ic,b,s,on,rd)=>`<div class="x_opt ${on?'on':''}"><span class="x_ic ${cls}">${I(ic)}</span><div><b>${k(b)}</b><span>${k(s)}</span></div>${rd?`<span class="x_rd ${rd==='sq'?'sq':''}">${on?I('check'):''}</span>`:`<span class="x_ch">${I('chev')}</span>`}</div>`;
 const pair=(o,t)=>`<div class="pp2"><div class="x_og"><i>${k('q.s.og')}</i>${k(o)}</div><div class="x_tl"><i>${k('q.s.tr')}</i>${k(t)}</div></div>`;
 const dk=t=>`<div class="dk">${k(t)}</div>`;
 const qrows=r=>r.map(x=>dk(x[0])+`<div class="dcc"><p>${k(x[1])}</p></div>`).join('');
 const vars=a=>`<div class="vl">${a.map((x,i)=>`<div class="vr ${i===0?'on':''}"><span class="rd">${i===0?I('check'):''}</span><div><b>${k(x[0])}</b><p class="o">${k(x[1])}</p>${i===0?`<p class="t">${k(x[2])}</p>`:''}</div></div>`).join('')}</div>`;
 const steps=a=>`<ol class="steps">${a.map(x=>`<li>${k(x)}</li>`).join('')}</ol>`;
 const big=(c,ic)=>`<span class="x_big ${c}">${I(ic)}</span>`;
 const tips=a=>`<div class="tips">${a.map(x=>`<div>${I(x[0])}${k(x[1])}</div>`).join('')}</div>`;
 const pick=(on,ic,t)=>`<div class="sg ${on?'on':''}"><span class="ch sm ${ic==='apps'?'oth':ic}">${I(ic)}</span><b>${k(t)}</b>${on?`<span class="ck">${I('check')}</span>`:''}</div>`;
 const T_=v.startsWith('tg'),ch=T_?'tg':'im',P=T_?'p.t.':'p.i.';
 let nv='',body='',dk_='',cls='',ovl='';
 if(v==='connect'||v==='mem-tg'||v==='mem-im'){
  nv=navP('q.cn.t','Parrlo');
  body=hero('','chats','q.cn.h','q.cn.p')+`<div class="x_opts">${opt('wa','wa','q.wa','q.cn.w',0,1)}${opt('mail','mail','q.ml','q.cn.m',0,1)}${opt('tg','tg','p.tg','p.cn.t',v!=='mem-im',1)}${opt('im','im','p.im','p.cn.i',v==='mem-im',1)}</div>`;
  dk_=dock(k('q.cn.b'),'q.cn.f');
  if(v!=='connect'){const t=v==='mem-tg',c=t?'tg':'im';
   ovl=`<div class="ovl cs" data-ov="${v}"><div class="dim"></div><div class="sheet"><i class="grab"></i><span class="x_ic2 ${c}">${I(c)}</span><h4>${k(t?'p.mt.h':'p.mi.h')}</h4><p class="x_lead">${k(t?'p.mt.p':'p.mi.p')}</p>
   <div class="x_pts"><div>${I('lock')}<span>${k('q.m.a')}</span></div><div>${I('tr')}<span>${k('q.m.b')}</span></div><div>${I('gear')}<span>${k('q.m.c')}</span></div></div>
   <div class="btn">${k('q.m.no')}</div><div class="btn sec">${k('q.m.yes')}</div><div class="dcf">${k('q.m.f')}</div><div class="home"><i></i></div></div></div>`}
 }
 else if(v==='src'||v==='src-other'){
  const o=v==='src-other';
  nv=navP('p.s.nav','p.s.sub');
  body=`<div class="shr"><i>${I('share')}${k('p.s.got')}</i><p>${k('p.t.oo')}</p></div>`+dk('p.s.h')
   +`<div class="sgs">${pick(0,'wa','q.wa')}${pick(!o,'tg','p.tg')}${pick(0,'im','p.im')}${pick(o,'apps','p.oth')}</div>`
   +`<div class="ctx">${I(o?'info':'refresh')}<span>${k(o?'p.s.oth':'p.s.rem')}</span></div>`;
  dk_=dock(k('p.s.btn'),'q.snd');
 }
 else if(v==='tg-empty'||v==='im-empty'){
  const t=v==='tg-empty';
  nv=nav(ch,ch,t?'p.tg':'p.im','p.e.sub');
  body=hero(ch,ch,t?'p.e.th':'p.e.ih','q.e.p')+`<div class="x_opts">${opt(ch,'share','p.e.o1','p.e.o1s')}${opt('','copy','p.e.o2','p.e.o2s')}${t?opt('','mic','p.e.o3','p.e.o3s'):''}</div>`;
  dk_=dock(`${I(ch)}${k(t?'p.e.bt':'p.e.bi')}`,'q.snd');
 }
 else if(v==='tg-msg'||v==='im-msg'){
  cls='fade';
  nv=nav(ch,ch,T_?'p.tg':'p.im',P+'n');
  body=`<div class="via">${I(T_?'share':'copy')}${k(T_?'p.s.via':'p.c.via')}</div>`+pair(P+'oo',P+'ot')
   +qrows([['q.r.k1',P+'a'],['q.r.k2',P+'b'],['q.r.k3',P+'c']])+dk('q.vk')
   +vars([[P+'v1',P+'1o',P+'1t'],[P+'v2',P+'2o',P+'2t'],[P+'v3',P+'3o',P+'3t']])
   +`<div class="own">${I('mic')}<div><b>${k('q.own')}</b><span>${k('q.owns')}</span></div>${I('chev')}</div>`;
  dk_=dock(k('q.pick'),'q.snd');
 }
 else if(v==='tg-reply'||v==='im-reply'){
  nv=nav(ch,ch,T_?'p.rp.t':'p.rp.i','q.rp.sub');
  body=`<div class="pp2 rd2"><div class="x_tl"><i>${k(T_?'p.rp.ft':'p.rp.fi')}</i>${k(P+'1o')}</div><div class="x_og"><i>${k('p.rp.sel')}</i>${k(P+'1t')}</div></div>
   <div class="dca two"><span class="btn sec">${I('copy')}${k('c.copy')}</span><span class="btn sec">${I(ch)}${k(T_?'p.e.bt':'p.e.bi')}</span></div>`+dk('q.rp.k')+`<div class="dcc">${steps([T_?'p.rp.s1t':'p.rp.s1i','q.rp.s2','q.rp.s3'])}</div>`;
  dk_=dock(`${I('kbd')}${k(T_?'p.rp.bt':'p.rp.bi')}`,'q.snd');
 }
 else if(v==='tg-kb'||v==='tg-kb-done'||v==='im-kb'||v==='im-kb-done'){
  const dn=v.endsWith('done');
  scr.classList.add('host','kbh','dc','c4');
  const l=q.get('l')||'ru',rus=l==='ru';
  const R=rus?[['й','ц','у','к','е','н','г','ш','щ','з','х'],['ф','ы','в','а','п','р','о','л','д','ж','э'],['я','ч','с','м','и','т','ь','б','ю']]:[['q','w','e','r','t','y','u','i','o','p'],['a','s','d','f','g','h','j','k','l'],['z','x','c','v','b','n','m']];
  const kk=c=>`<span class="key">${c}</span>`;
  const keys=`<div class="r">${R[0].map(kk).join('')}</div><div class="r">${R[1].map(kk).join('')}</div><div class="r"><span class="key f w">${I('shift')}</span>${R[2].map(kk).join('')}<span class="key f w">${I('bksp')}</span></div><div class="r"><span class="key f w" style="flex:1.6 1 0">123</span><span class="key f">${I('globe')}</span><span class="key sp">${rus?'Пробел':(l==='es'?'espacio':'space')}</span><span class="key rt">${I('ret')}</span></div>`;
  scr.insertAdjacentHTML('beforeend',`<div class="nav"><span class="ib bk">${back}</span><div class="who"><span class="av c1">${k(P+'av')}<i class="on"></i></span><div><b>${k(P+'n')}</b><span>${k(T_?'p.tg':'p.im')}</span></div></div><span class="ib"></span></div>
   <div class="msgs"><div class="bub in">${k(P+'oo')}<span class="tm">${T_?'11:05':'16:02'}</span></div></div>
   <div class="hostin"><div class="f ${dn?'':'ph'}" data-f>${dn?`${k(P+'1o')}<i class="car"></i>`:`<i class="car" style="margin:0 2px 0 0"></i>${k('q.kb.f')}`}</div><span class="go ${dn?'':'off'}">${I('up')}</span></div>
   <div class="kb2"><div class="tb"><span class="on"><img data-mark src="../directions/mark-light.svg" alt=""></span><span>${I('tr')}</span><span>${I('mic')}</span><span>${I('spk')}</span><span>${I('gear')}</span></div>
   ${dn?`<div class="pn"><div class="tx"><b>${I('check')}${k('q.kb.done')}</b><span>${k('q.kb.dones')}</span></div><span class="ac">${I('undo')}${k('q.kb.undo')}</span></div>`
        :`<div class="pn"><div class="tx"><b>${I('check')}${k('q.kb.t')}</b><span>${k(P+'1o')}</span></div><span class="ac p ins">${k('q.kb.ins')}<i class="tap"></i></span></div>`}
   <div class="rows">${keys}</div><div class="home"><i></i></div></div>`);
  return;
 }
 else if(v==='data-ch'){
  nv=navP('p.d.nav','p.d.sub');
  const r=(c,ic,n,s,on,off)=>`<div class="x_opt ${on?'on':''} ${off?'off5':''}"><span class="x_ic ${c}">${I(ic)}</span><div><b>${k(n)}</b><span>${k(s)}</span></div><span class="x_rd sq">${on?I('check'):''}</span></div>`;
  body=dk('p.d.k')+`<div class="x_opts">${r('wa','wa','q.wa','p.d.c1',1)}${r('mail','mail','q.ml','p.d.c2',1)}${r('tg','tg','p.tg','p.d.c3',1)}${r('im','im','p.im','p.d.c4',0,1)}${r('doc','doc','p.d.doc','p.d.c5',0)}${r('bot','chats','p.d.cv','p.d.c6',0)}</div>`;
  dk_=dock(k('p.d.btn'),'p.d.f');
 }
 else if(v==='err-clip'){
  nv=nav('tg','tg','p.tg','p.x.sub');
  body=`<div class="dcx">${big('e','warn')}<h2>${k('p.x.h')}</h2><p>${k('p.x.p')}</p>${tips([['chats','p.x.a'],['copy','p.x.b'],['refresh','p.x.c']])}</div>`;
  dk_=dock(k('q.n.btn'),'p.x.f');
 }
 scr.insertAdjacentHTML('beforeend',nv+`<div class="dcb ${cls}">${body}</div>${dk_}<div class="home"><i></i></div>${ovl}`);
 scr.classList.add('dc','c4');
}
/* лента: разговор + 4 канала по срочности */
function C5feed(scr){
 const k=x=>`<span data-i="${x}"></span>`;const I=n=>`<svg class="i"><use href="#${n}"/></svg>`;
 const row=(cls,ic,b,p,r)=>`<div class="row docr"><span class="ch ${cls}">${I(ic)}</span><div class="tx"><div class="t1"><b>${k(b)}</b>${r}</div><div class="t2"><p>${k(p)}</p></div></div></div>`;
 const tg=x=>`<span class="tag w" style="margin-left:auto">${k(x)}</span>`;
 scr.classList.add('m34h','c4');
 scr.insertAdjacentHTML('beforeend',`<div class="hd"><div class="wm">Pa<i>rr</i>lo</div><div class="acts"><span class="ib f">${I('search').replace('class="i"','class="i s"')}</span><span class="me">А</span></div></div>
  <div class="home-wrap"><div class="greet"><img data-mark src="../directions/mark-light.svg" alt=""><div class="bb"><h2>${k('m34.g.name')}</h2><p>${k('m34.g.line')}</p></div></div>
  <div class="grph">${k('q.f.g')}</div>
  <div class="list v3">${M34R.named('n1','t1','p1')}${row('tg','tg','p.tg','p.f.t',tg('p.f.dt'))}${row('im','im','p.im','p.f.i',tg('p.f.di'))}${row('wa','wa','q.wa','q.f.w',tg('q.f.dw'))}${row('mail','mail','q.ml','q.f.m',tg('q.f.dm'))}</div>
  <div class="startw"><div class="start">${I('mic')}${k('m34.start')}</div></div></div><div class="home"><i></i></div>`);
}
/* связка слов M5: как C4nb, но обычный пробел отличается от неразрывного — цепочки «и к какому» связываются целиком */
function C5nb(scr){
 const w=document.createTreeWalker(scr,NodeFilter.SHOW_TEXT);let n;const S='[ \\t\\n\\r]';
 const r1=new RegExp('(^|[\\s\\u00a0])([^\\s\\u00a0]{1,3})'+S+'(?=\\S)','g');
 while(n=w.nextNode()){const el=n.parentElement;if(!el||el.closest('svg,button'))continue;
  let t=n.nodeValue.replace(/[ \t]+(ли|бы|же)(?=[\s .,;:!?]|$)/gi,' $1');let pv;do{pv=t;t=t.replace(r1,'$1$2 ').replace(/(\S)[ \t](?=\d)/g,'$1 ')}while(t!==pv);
  if(t.trim().split(/[ \t\n]+/).length>=3&&!el.closest('.nav,.tag,.tb,.key'))t=t.replace(/[ \t]+(\S+)\s*$/,(m,a)=>' '+a);
  n.nodeValue=t}
}
