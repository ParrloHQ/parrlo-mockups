/* Parrlo · M3.6 · «Что Parrlo обо мне знает» и «Мои данные»: тексты ru / es (на «tú») / en и сборка кадров mem--m36-*. ?l=es|en
   Каналы — только Переводчик и Документы. Главная кнопка — всегда в одном месте (.m6dock), под ней — строка-подпись фиксированной высоты. */
const T6={
 /* общее */
 'ch.tr':['Переводчик','Traductor','Translator'],
 'ch.doc':['Документы','Documentos','Documents'],
 'back':['Назад','Atrás','Back'],
 'cancel':['Отмена','Cancelar','Cancel'],
 'done':['Готово','Listo','Done'],
 'close':['Закрыть','Cerrar','Close'],
 'today':['Сегодня','Hoy','Today'],
 'yest':['Вчера','Ayer','Yesterday'],
 'd27':['27 ноября','27 de noviembre','November 27'],
 /* портрет */
 'p.title':['Что Parrlo обо мне знает','Lo que Parrlo sabe de mí','What Parrlo knows about me'],
 'p.sub':['Из 2 каналов · обновлено сегодня','De 2 canales · actualizado hoy','From 2 channels · updated today'],
 'p.you':['Ты','Tú','You'],
 'p.todo':['Дела','Tareas y plazos','Tasks and deadlines'],
 'p.style':['Стиль','Estilo','Style'],
 'f1':['Тебя зовут Анна, о себе пишешь в женском роде','Te llamas Anna y hablas de ti en femenino','Your name is Anna'],
 'f1s':['Переводчик · 38 разговоров','Traductor · 38 conversaciones','Translator · 38 conversations'],
 'f2':['Живёшь в Валенсии, район Russafa','Vives en Valencia, en el barrio de Russafa','You live in Valencia, in Russafa'],
 'f2s':['Переводчик и Документы · 3 источника','Traductor y Documentos · 3 fuentes','Translator and Documents · 3 sources'],
 'f3':['Испанский — A2, английский — свободно','Español A2, inglés fluido','Spanish A2, fluent English'],
 'f4':['До 12 декабря нужно продлить padrón','Tienes que renovar el padrón antes del 12 de diciembre','You need to renew your padrón by December 12'],
 'f4s':['Документы · письмо из мэрии','Documentos · carta del ayuntamiento','Documents · letter from city hall'],
 'f5':['По-испански — на «tú», по имени Anna','En español, de «tú» y por tu nombre, Anna','In Spanish: informal “tú”, by your name, Anna'],
 'f5s':['Переводчик · 21 разговор','Traductor · 21 conversaciones','Translator · 21 conversations'],
 'never':['Не запоминаю пароли, карты, NIE и здоровье','No recuerdo contraseñas, tarjetas, NIE ni datos de salud','I never remember passwords, cards, NIE or health details'],
 'p.btn':['Мои данные','Mis datos','My data'],
 /* пусто */
 'pe.sub':['Фактов пока нет','Aún no hay datos','No facts yet'],
 'pe.h':['Пока здесь пусто','Aquí todavía no hay nada','Nothing here yet'],
 'pe.p':['Поговори через Переводчик или сфотографируй документ — и появятся первые факты. Каждый можно исправить или забыть.','Habla con el Traductor o haz una foto a un documento y aparecerán los primeros datos. Cada uno puedes corregirlo u olvidarlo.','Talk through Translator or snap a document, and your first facts will show up. You can fix or forget any of them.'],
 'pe.btn':['Открыть Переводчик','Abrir el Traductor','Open Translator'],
 'pe.sub2':['Чего я не запоминаю','Lo que no recuerdo','What I never remember'],
 /* факт: источники */
 'fs.h':['Откуда я это знаю','De dónde lo sé','How I know this'],
 'fs.sub':['Факт собран из 3 источников','Dato reunido de 3 fuentes','Pieced together from 3 sources'],
 'fs.s1':['Разговор в такси · вчера','Conversación en el taxi · ayer','Taxi conversation · yesterday'],
 'fs.s1q':['«Домой, в <mark>Russafa</mark>, улица Sueca»','«A casa, en <mark>Russafa</mark>, calle Sueca»','“Home, to <mark>Russafa</mark>, Sueca street”'],
 'fs.s2':['Письмо из мэрии · 29 нояб.','Carta del ayuntamiento · 29 nov.','Letter from city hall · Nov 29'],
 'fs.s2q':['Адрес получателя','Dirección del destinatario','Recipient address'],
 'fs.s3':['Договор аренды · 27 нояб.','Contrato de alquiler · 27 nov.','Rental agreement · Nov 27'],
 'fs.s3q':['Адрес квартиры, Valencia','Dirección del piso, Valencia','Flat address, Valencia'],
 'fs.note':['Забуду факт — пересоберу портрет. Сами записи останутся в «Моих данных».','Si olvido el dato, reharé el retrato. Los registros se quedan en «Mis datos».','If I forget a fact, I’ll rebuild the portrait. The records stay in “My data”.'],
 'fs.fix':['Исправить','Corregir','Fix'],
 'fs.forget':['Забыть','Olvidar','Forget'],
 'fe.h':['Исправить факт','Corregir un dato','Fix this fact'],
 'fe.sub':['Напиши, как правильно — так и запомню','Escribe cómo es y lo recordaré así','Write it the right way and I’ll remember it'],
 'fe.v':['Живёшь в Валенсии, район Russafa','Vives en Valencia, en el barrio de Russafa','You live in Valencia, in Russafa'],
 'fe.note':['Исправлю в портрете. Сами записи не изменятся.','Lo corrijo en el retrato. Los registros no cambian.','I’ll fix it in the portrait. The records won’t change.'],
 'fe.save':['Сохранить','Guardar','Save'],
 /* мои данные */
 'd.title':['Мои данные','Mis datos','My data'],
 'd.sub':['1 284 реплики и 38 документов. Видишь только ты.','1284 frases y 38 documentos. Solo los ves tú.','1,284 lines and 38 documents. Only you can see them.'],
 'd.ph':['Поиск по слову','Buscar por palabra','Search by word'],
 'd.chan':['Каналы','Canales','Channels'],
 'd.dates':['Даты','Fechas','Dates'],
 'd.export':['Скачать мои данные','Descargar mis datos','Download my data'],
 'd.delall':['Удалить всё…','Borrar todo…','Delete everything…'],
 'r1':['Аптека','Farmacia','Pharmacy'],
 'r1p':['С едой или без? · ¿Con o sin comida?','¿Con o sin comida? · «С едой или без?»','With food or without? · ¿Con o sin comida?'],
 'r2':['Письмо из мэрии','Carta del ayuntamiento','Letter from city hall'],
 'r2p':['Продлить padrón до 12 декабря','Renovar el padrón antes del 12 de diciembre','Renew the padrón by December 12'],
 'r3':['Такси','Taxi','Taxi'],
 'r3p':['Домой, в Russafa, улица Sueca','A casa, en Russafa, calle Sueca','Home, to Russafa, Sueca street'],
 'r4':['Магазин','Tienda','Shop'],
 'r4p':['Где оливковое масло?','¿Dónde está el aceite de oliva?','Where’s the olive oil?'],
 'r5':['Договор аренды','Contrato de alquiler','Rental agreement'],
 'r5p':['12 страниц · Valencia','12 páginas · Valencia','12 pages · Valencia'],
 'r6':['Банк','Banco','Bank'],
 'r6p':['Нужно открыть счёт','Necesito abrir una cuenta','I need to open an account'],
 /* поиск */
 's.q':['padrón','padrón','padrón'],
 's.found':['Найдено 14','14 resultados','14 results'],
 's.t1':['Переводчик · 9','Traductor · 9','Translator · 9'],
 's.t2':['Документы · 5','Documentos · 5','Documents · 5'],
 's1':['Письмо из мэрии','Carta del ayuntamiento','Letter from city hall'],
 's1p':['Продлить <mark>padrón</mark> до 12 декабря','Renovar el <mark>padrón</mark> antes del 12 de diciembre','Renew the <mark>padrón</mark> by December 12'],
 's2':['Мэрия, окошко 4','Ayuntamiento, ventanilla 4','City hall, window 4'],
 's2p':['Нужен <mark>padrón</mark>, чтобы записаться','Necesito el <mark>padrón</mark> para pedir cita','I need the <mark>padrón</mark> to book an appointment'],
 's3':['Договор аренды','Contrato de alquiler','Rental agreement'],
 's3p':['…справка о <mark>padrón</mark> прилагается…','…se adjunta el certificado de <mark>padrón</mark>…','…<mark>padrón</mark> certificate attached…'],
 /* фильтры */
 'fc.h':['Каналы','Canales','Channels'],
 'fc.sub':['Откуда брать записи','De dónde tomar los registros','Where to take records from'],
 'fc.tr':['1 284 реплики','1284 frases','1,284 lines'],
 'fc.doc':['38 документов','38 documentos','38 documents'],
 'fc.btn':['Применить','Aplicar','Apply'],
 'fd.h':['Даты','Fechas','Dates'],
 'fd.sub':['За какой период показать записи','De qué periodo mostrar los registros','Which period to show'],
 'fd.all':['За всё время','Todo el tiempo','All time'],
 'fd.t':['Сегодня','Hoy','Today'],
 'fd.7':['7 дней','7 días','7 days'],
 'fd.30':['30 дней','30 días','30 days'],
 'fd.c':['Свой период','Periodo personalizado','Custom range'],
 'fd.from':['С','Desde','From'],'fd.to':['По','Hasta','To'],
 'fd.v1':['1 нояб.','1 nov.','Nov 1'],'fd.v2':['30 нояб.','30 nov.','Nov 30'],
 /* выгрузка */
 'x.h':['Скачать мои данные','Descargar mis datos','Download my data'],
 'x.sub':['Один файл со всем, что я храню','Un solo archivo con todo lo que guardo','One file with everything I keep'],
 'x.fmt':['Формат','Formato','Format'],'x.fmtv':['ZIP · JSON и PDF','ZIP · JSON y PDF','ZIP · JSON and PDF'],
 'x.per':['Период','Periodo','Period'],'x.perv':['За всё время','Todo el tiempo','All time'],
 'x.both':['Все 2','Los 2','Both'],
 'x.note':['Подготовлю файл сразу — потом выберешь, куда его отправить.','Preparo el archivo ahora y luego eliges adónde enviarlo.','I’ll prepare the file right away, then you choose where to send it.'],
 'x.btn':['Подготовить','Preparar','Prepare'],
 'xb.h':['Готовлю файл…','Preparando el archivo…','Preparing your file…'],
 'xb.sub':['Не закрывай экран — это займёт несколько секунд','No cierres la pantalla: tardará unos segundos','Keep this screen open — it takes a few seconds'],
 'xb.1':['Реплики и документы','Frases y documentos','Lines and documents'],
 'xb.2':['Факты и портрет','Datos y retrato','Facts and portrait'],
 'xb.3':['Сборка файла','Montando el archivo','Building the file'],
 'xb.btn':['Готовлю…','Preparando…','Preparing…'],
 'xr.h':['Файл готов','El archivo está listo','Your file is ready'],
 'xr.sub':['Осталось отправить его, куда удобно','Solo queda enviarlo donde quieras','Now send it wherever you like'],
 'xr.meta':['3,8 МБ · ZIP','3,8 MB · ZIP','3.8 MB · ZIP'],
 'xr.in':['1 284 реплики, 38 документов, 23 факта и портрет','1284 frases, 38 documentos, 23 datos y el retrato','1,284 lines, 38 documents, 23 facts and the portrait'],
 'xr.btn':['Поделиться','Compartir','Share'],
 'sh.air':['AirDrop','AirDrop','AirDrop'],
 'sh.msg':['Сообщения','Mensajes','Messages'],
 'sh.files':['Файлы','Archivos','Files'],
 'sh.copy':['Скопировать','Copiar','Copy'],
 'sh.save':['Сохранить в «Файлы»','Guardar en «Archivos»','Save to Files'],
 'sh.opt':['Параметры','Opciones','Options'],
 /* удалить всё */
 'da.eb1':['Шаг 1 из 2','Paso 1 de 2','Step 1 of 2'],
 'da.h':['Что я удалю','Lo que voy a borrar','What I’ll delete'],
 'da.sub':['Всё, что Parrlo хранит о тебе. Подтвердишь на следующем шаге.','Todo lo que Parrlo guarda de ti. Lo confirmarás en el siguiente paso.','Everything Parrlo keeps about you. You’ll confirm on the next step.'],
 'da.n1':['1 284','1284','1,284'],'da.l1':['реплики','frases','lines'],'da.d1':['в разговорах Переводчика','en las conversaciones del Traductor','in Translator conversations'],
 'da.n2':['38','38','38'],'da.l2':['документов','documentos','documents'],'da.d2':['письма, договоры, фото','cartas, contratos, fotos','letters, contracts, photos'],
 'da.n3':['23','23','23'],'da.l3':['факта','datos','facts'],'da.d3':['в «Что Parrlo обо мне знает»','en «Lo que Parrlo sabe de mí»','in “What Parrlo knows about me”'],
 'da.n4':['1','1','1'],'da.l4':['портрет','retrato','portrait'],'da.d4':['3 раздела: ты, дела, стиль','3 secciones: tú, tareas, estilo','3 sections: you, tasks, style'],
 'da.note':['Аккаунт и подписка останутся','Tu cuenta y tu suscripción se quedan','Your account and subscription stay'],
 'da.btn':['Дальше','Continuar','Continue'],
 'dc.eb':['Шаг 2 из 2','Paso 2 de 2','Step 2 of 2'],
 'dc.h':['Удалить всё навсегда?','¿Borrar todo para siempre?','Delete everything for good?'],
 'dc.p':['Реплики, документы, факты и портрет исчезнут с сервера, а из резервных копий — в течение 30 дней. Вернуть их не получится.','Las frases, los documentos, los datos y el retrato desaparecerán del servidor, y de las copias de seguridad en 30 días. No se podrá recuperar nada.','Your lines, documents, facts and portrait will be gone from the server, and from backups within 30 days. This can’t be undone.'],
 'dc.btn':['Удалить всё','Borrar todo','Delete everything'],
 'dc.keep':['Не удалять','No borrar','Keep my data'],
 /* квитанция */
 'rc.nav':['Квитанция','Recibo','Receipt'],
 'rc.h':['Всё удалено','Todo borrado','Everything deleted'],
 'rc.when':['30 нояб., 12:52','30 nov, 12:52','Nov 30, 12:52 PM'],
 'rc.1':['Реплики и документы','Frases y documentos','Lines and documents'],'rc.1s':['1 284 реплики и 38 документов','1284 frases y 38 documentos','1,284 lines and 38 documents'],
 'rc.2':['Факты и портрет','Datos y retrato','Facts and portrait'],'rc.2s':['23 факта и портрет — удалены','23 datos y el retrato, borrados','23 facts and the portrait, deleted'],
 'rc.3':['Резервные копии','Copias de seguridad','Backups'],'rc.3s':['Сотрутся до 30 дек.','Se borrarán antes del 30 dic.','Erased by Dec 30'],
 'rc.4':['Журнал удалений','Registro de borrados','Deletion log'],'rc.4s':['Записан только факт удаления, без текста','Solo consta que se borró, sin el texto','Only the fact of deletion, no text'],
 'rc.id':['№ D-3011-7F3A','N.º D-3011-7F3A','No. D-3011-7F3A'],'rc.eu':['Сервер в ЕС','Servidor en la UE','EU server'],
 'rc.pdf':['Сохранить PDF','Guardar PDF','Save PDF'],
 /* память выключена */
 'o.sub':['Память выключена','La memoria está desactivada','Memory is off'],
 'o.h':['Память пока недоступна','La memoria aún no está disponible','Memory isn’t available yet'],
 'o.p':['Я ничего не запоминаю и не показываю. Переводчик и Документы работают как обычно.','No recuerdo ni muestro nada. El Traductor y Documentos funcionan como siempre.','I don’t remember or show anything. Translator and Documents work as usual.'],
 'o.btn':['Включить память','Activar la memoria','Turn on memory'],
 'o.sub2':['Скачать или удалить мои данные','Descargar o borrar mis datos','Download or delete my data'],
};
const LI6={ru:0,es:1,en:2};
function M36(scr,st,dev,lang,theme){
 const li=LI6[lang]??0;document.documentElement.lang=lang;
 const t=k=>(T6[k]||[])[li]??'';
 const I=(n,c='')=>`<svg class="i ${c}"><use href="#${n}"/></svg>`;
 const mark='../directions/mark-'+theme+'.svg';
 const ch=(k,sz='')=>k==='tr'?`<span class="ch ${sz} tr"><img src="${mark}" alt=""></span>`:`<span class="ch ${sz} doc">${I('doc')}</span>`;
 const nav=(r='')=>`<div class="nav"><span class="ib bk">${I('back','l')}</span><span class="tt"></span><span class="ib">${r}</span></div>`;
 const title=(h,sub,eb='')=>`<div class="m6t">${eb?`<span class="eb">${eb}</span>`:''}<h1>${h}</h1>${sub?`<p>${sub}</p>`:''}</div>`;
 const dock=(btn,sub='',cls='',ico='')=>`<div class="m6dock"><div class="btn ${cls}">${ico}${btn}</div><div class="sub ${sub.startsWith('!')?'red':''}">${sub.replace(/^!/,'')}</div></div><div class="home"><i></i></div>`;
 const fact=(k,src,srcCh,sel)=>`<div class="m6f${sel?' sel':''}"><div class="ft"><p>${t(k)}</p><div class="from">${ch(srcCh,'xs')}${t(src)}</div></div><span class="mo">${I('more')}</span></div>`;
 const row=(c,k,time,p)=>`<div class="m6r">${ch(c)}<div class="rt"><div class="r1"><b>${t(k)}</b><time>${time}</time></div><p>${t(p)}</p></div></div>`;
 const T12=s=>li===2?s.replace(/^(\d+):(\d+)$/,(m,h,mi)=>{h=+h;return (h%12||12)+':'+mi+(h<12?' AM':' PM')}):s;
 const grp=(k,rows)=>`<div class="m6dh">${t(k)}</div><div class="m6c">${rows}</div>`;
 const sheet=(inner,cls='')=>`<div class="m6ov"><div class="dim"></div><div class="m6sh ${cls}">${'<i class="grab"></i>'}${inner}</div></div>`;
 const shh=(h,sub,x=true)=>`<div class="shh"><div><h4>${t(h)}</h4><p>${t(sub)}</p></div>${x?`<span class="x">${I('close')}</span>`:''}</div>`;

 /* ----- экраны ----- */
 const portrait=(sel)=>nav(I('more'))+title(t('p.title'),t('p.sub'))+
  `<div class="m6s"><div class="m6grp">${t('p.you')}</div><div class="m6c">${fact('f1','f1s','tr')}${fact('f2','f2s','doc',sel)}${fact('f3','f1s','tr')}</div>`+
  `<div class="m6grp">${t('p.todo')}</div><div class="m6c">${fact('f4','f4s','doc')}</div>`+
  `<div class="m6grp">${t('p.style')}</div><div class="m6c">${fact('f5','f5s','tr')}</div>`+
  `<div class="m6never">${I('shield')}<div>${t('never')}</div></div></div>`+dock(t('p.btn'));
 const data=(q)=>nav(I('more'))+title(t('d.title'),q?'':t('d.sub'))+
  `<div class="m6srch ${q?'q':''}">${I('search')}${q?`<span>${t('s.q')}</span><i class="cur"></i><span class="clr">${I('close')}</span>`:t('d.ph')}</div>`+
  `<div class="m6chips"><span class="chp">${t('d.chan')}${I('chevd')}</span><span class="chp">${t('d.dates')}${I('chevd')}</span></div>`+
  (q?`<div class="m6s"><div class="m6found"><b>${t('s.found')}</b><span class="m6tag">${t('s.t1')}</span><span class="m6tag">${t('s.t2')}</span></div>`+
     grp('today',row('doc','s1',T12('09:15'),'s1p'))+grp('yest',row('tr','s2',T12('15:20'),'s2p'))+grp('d27',row('doc','s3',T12('17:48'),'s3p'))+`</div>`
   :`<div class="m6s">`+grp('today',row('tr','r1',T12('12:40'),'r1p')+row('doc','r2',T12('09:15'),'r2p'))+grp('yest',row('tr','r3',T12('19:02'),'r3p')+row('tr','r4',T12('11:30'),'r4p'))+grp('d27',row('doc','r5',T12('17:48'),'r5p')+row('tr','r6',T12('10:05'),'r6p'))+`</div>`)+
  dock(t('d.export'),'!'+t('d.delall'),'',I('down'));
 const big=(ic,icCls,h,p)=>`<div class="m6big"><div class="ic ${icCls}">${I(ic)}</div><h2>${h}</h2><p>${p}</p></div>`;

 let main='',over='';
 const id=st[1];
 if(id==='portrait')main=portrait(false);
 if(id==='portrait-empty')main=nav(I('more'))+title(t('p.title'),t('pe.sub'))+big('brain','',t('pe.h'),t('pe.p'))+dock(t('pe.btn'),t('pe.sub2'));
 if(id==='fact-src'||id==='fact-edit'){
  main=portrait(true);
  if(id==='fact-src')over=sheet(shh('fs.h','fs.sub')+`<div class="body"><div class="m6qt">${t('f2')}</div><div class="m6src">`+
   `<div>${ch('tr','xs')}<div><b>${t('fs.s1')}</b><span class="l">${t('fs.s1q')}</span></div>${I('chev','s')}</div>`+
   `<div>${ch('doc','xs')}<div><b>${t('fs.s2')}</b><span class="l">${t('fs.s2q')}</span></div>${I('chev','s')}</div>`+
   `<div>${ch('doc','xs')}<div><b>${t('fs.s3')}</b><span class="l">${t('fs.s3q')}</span></div>${I('chev','s')}</div></div>`+
   `<div class="m6n">${I('info')}<span>${t('fs.note')}</span></div></div>`+dock(t('fs.fix'),'!'+t('fs.forget'),'',I('pen')));
  else over=sheet(shh('fe.h','fe.sub')+`<div class="body"><div class="m6fld">${t('fe.v')}<i class="cur"></i></div><div class="m6n">${I('info')}<span>${t('fe.note')}</span></div></div>`+dock(t('fe.save'),t('cancel')));
 }
 if(id==='data')main=data(false);
 if(id==='data-search')main=data(true);
 if(id==='filter-channels'){main=data(false);
  over=sheet(shh('fc.h','fc.sub')+`<div class="body"><div class="m6set"><div class="two">${ch('tr','xs')}<div class="tx"><b>${t('ch.tr')}</b><span>${t('fc.tr')}</span></div><span class="tgl2 on"></span></div><div class="two">${ch('doc','xs')}<div class="tx"><b>${t('ch.doc')}</b><span>${t('fc.doc')}</span></div><span class="tgl2"></span></div></div></div>`+dock(t('fc.btn'),''));}
 if(id==='filter-dates'){main=data(false);
  const rd=(k,on)=>`<div><b>${t(k)}</b><span class="rad ${on?'on':''}">${on?I('check'):''}</span></div>`;
  over=sheet(shh('fd.h','fd.sub')+`<div class="body"><div class="m6set">${rd('fd.all')}${rd('fd.t')}${rd('fd.7')}${rd('fd.30')}`+
   `<div class="rngwrap"><div class="hd2"><b>${t('fd.c')}</b><span class="rad on">${I('check')}</span></div><div class="m6rng"><div><small>${t('fd.from')}</small><b>${t('fd.v1')}</b></div><div><small>${t('fd.to')}</small><b>${t('fd.v2')}</b></div></div></div></div></div>`+dock(t('fc.btn'),''));}
 if(id==='export'){main=data(false);
  over=sheet(shh('x.h','x.sub')+`<div class="body"><div class="m6set"><div><b>${t('x.fmt')}</b><span class="v">${t('x.fmtv')}</span></div><div><b>${t('x.per')}</b><span class="v">${t('x.perv')}${I('chev','s')}</span></div><div><b>${t('d.chan')}</b><span class="v">${t('x.both')}${I('chev','s')}</span></div></div><div class="m6n">${I('clock')}<span>${t('x.note')}</span></div></div>`+dock(t('x.btn'),t('cancel')));}
 if(id==='export-busy'){main=data(false);
  const s=(c,k)=>`<div class="m6st ${c==='w'?'w':''}"><span class="d ${c==='run'?'run':''}">${c==='done'?I('check'):''}</span>${t(k)}</div>`;
  over=sheet(shh('xb.h','xb.sub',false)+`<div class="body"><div class="m6bar"><i></i></div><div class="m6set">${s('done','xb.1')}${s('run','xb.2')}${s('w','xb.3')}</div></div>`+dock(t('xb.btn'),t('cancel'),'off'));}
 const filecard=`<div class="m6file"><span class="fi">${I('doc')}</span><div><b>parrlo-data-2026-11-30.zip</b><span>${t('xr.meta')}</span></div></div>`;
 if(id==='export-ready'||id==='export-share'){main=data(false);
  const readyInner=shh('xr.h','xr.sub',false)+`<div class="body">${filecard}<div class="m6n">${I('lock')}<span>${t('xr.in')}</span></div></div>`+dock(t('xr.btn'),t('close'),'',I('share'));
  if(id==='export-ready')over=sheet(readyInner);
  else over=`<div class="m6ov"><div class="dim"></div><div class="m6ios"><div class="gr"></div><div class="hdr"><span class="fi">${I('doc')}</span><div><b>parrlo-data-2026-11-30.zip</b><span>${t('xr.meta')}</span></div><span class="x">${I('close')}</span></div>`+
   `<div class="apps"><div><div class="ic" style="background:linear-gradient(#1A8CFF,#0A63D6)">${I('share')}</div>${t('sh.air')}</div><div><div class="ic" style="background:linear-gradient(#4CD964,#2BB24A)">${I('im')}</div>${t('sh.msg')}</div><div><div class="ic" style="background:linear-gradient(#3AA0FF,#0A6FE0)">${I('doc')}</div>${t('sh.files')}</div></div>`+
   `<div class="acts"><div>${t('sh.copy')}${I('doc')}</div><div>${t('sh.save')}${I('import')}</div></div></div></div>`;}
 if(id==='delete'){
  const r=n=>`<div><span class="n">${t('da.n'+n)}</span><div><b>${t('da.l'+n)}</b><span>${t('da.d'+n)}</span></div></div>`;
  main=nav()+title(t('da.h'),t('da.sub'),t('da.eb1'))+`<div class="m6s"><div class="m6c m6del">${r(1)}${r(2)}${r(3)}${r(4)}</div><div class="m6n" style="margin-top:14px">${I('check')}<span>${t('da.note')}</span></div></div>`+dock(t('da.btn'),t('cancel'));}
 if(id==='delete-confirm')main=nav()+big('trash','err',t('dc.h'),t('dc.p')).replace('<div class="m6big">',`<div class="m6big"><span class="m6t" style="padding:0"><span class="eb">${t('dc.eb')}</span></span>`)+dock(t('dc.btn'),t('dc.keep'),'del');
 if(id==='receipt'){
  const rw=(k,w)=>`<div><span class="ic ${w?'w':''}">${I(w?'clock':'check')}</span><div><b>${t('rc.'+k)}</b><span>${t('rc.'+k+'s')}</span></div></div>`;
  main=`<div class="nav"><span class="ib"></span><span class="tt">${t('rc.nav')}</span><span class="ib">${I('share')}</span></div><div class="m6s" style="padding-top:8px"><div class="m6c m6rc" style="margin:0"><div class="top"><span class="ok">${I('check')}</span><h3>${t('rc.h')}</h3><p>${t('rc.when')}</p></div><div class="rows">${rw(1)}${rw(2)}${rw(3,1)}${rw(4)}</div><div class="id"><span>${t('rc.id')}</span><span>${t('rc.eu')}</span></div></div></div>`+dock(t('rc.pdf'),t('done'),'',I('down'));}
 if(id==='off')main=nav(I('more'))+title(t('p.title'),t('o.sub'))+big('lock','',t('o.h'),t('o.p'))+dock(t('o.btn'),t('o.sub2'));

 const root=document.createElement('div');root.className='m6';root.style.cssText='flex:1;min-height:0;display:flex;flex-direction:column';
 root.innerHTML=main;scr.appendChild(root);if(over)scr.insertAdjacentHTML('beforeend',over);

 /* неразрывные пробелы: короткие слова, числа с единицами, тире — без висячих слов */
 const SH={0:/(^|[\s«(—])(в|во|с|со|к|ко|о|об|и|а|у|я|на|по|до|из|за|не|ни|от|без|для|при|про|что|как|или|но|ты|его|её|это|все|всё|раз|из)\s/gi,
  1:/(^|[\s«(—])(a|y|o|e|u|de|en|el|la|lo|tu|mi|se|al|con|por|sin|no|ni|que|los|las|un|una|del|te|me)\s/gi,
  2:/(^|[\s“(—])(a|an|the|to|of|in|on|at|and|or|I|my|it|is|be|by|with|for|no|not|you|your)\s/gi}[li];
 const w=document.createTreeWalker(scr,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){let s=n.nodeValue,p;if(!s.trim())continue;do{p=s;s=s.replace(SH,(m,a,b)=>a+b+' ')}while(s!==p);
  s=s.replace(/ —/g,' —').replace(/(\d) (?=[а-яa-zA-Zñó€%МБ])/g,'$1 ').replace(/(\d) (?=(нояб|дек|nov|dic))/g,'$1 ').replace(/(Nov|Dec) (\d)/g,'$1 $2').replace(/(№|N\.º|No\.) /g,'$1 ').replace(/ (Parrlo)(?= обо)/g,' $1');
  n.nodeValue=s}
}
