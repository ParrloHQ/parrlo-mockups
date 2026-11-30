/* Parrlo · M3.4 · T0 · дорисованные кадры: лента-разговоры, приветствие, «Начать разговор», «Кто собеседник?», пусто, нет сети.
   Тексты ru / es на «tú» / en. Подмешиваются в T из m33.js; экраны: app.html?s=home--m34-…&l=es|en */
Object.assign(T,{
 /* приветствие (В1): честное, без дел и кнопок */
 'm34.g.name':['Доброе утро, Анна','Buenos días, Ana','Good morning, Anna'],
 'm34.g.noname':['Доброе утро','Buenos días','Good morning'],
 'm34.g.line':['Я здесь, когда нужно поговорить на другом\u00a0языке.','Aquí estoy para cuando necesites hablar en otro\u00a0idioma.','I’m here when you need to speak another\u00a0language.'],
 /* кнопка (В2) */
 'm34.start':['Начать разговор','Empezar a hablar','Start a conversation'],
 /* лента */
 'm34.hist':['Разговоры','Conversaciones','Conversations'],
 'm34.l1':['RU','ES','EN'],'m34.l2':['ES','EN','ES'],
 'm34.n1':['Хавьер','Javier','Javier'],'m34.n1i':['Х','J','J'],
 'm34.n2':['Лена','Lena','Lena'],'m34.n2i':['Л','L','L'],
 'm34.anon':['Разговор','Conversación','Conversation'],
 'm34.p1o':['Во вторник после обеда','El martes por la tarde','Tuesday afternoon'],
 'm34.p1t':['Martes por la tarde','Tuesday afternoon','Martes por la tarde'],
 'm34.p2o':['Спасибо, до завтра!','¡Gracias, hasta mañana!','Thanks, see you tomorrow!'],
 'm34.p2t':['¡Gracias, hasta mañana!','Thanks, see you tomorrow!','¡Gracias, hasta mañana!'],
 'm34.p3o':['С едой или без?','¿Con comida o sin comida?','With food or without?'],
 'm34.p3t':['¿Con comida o sin ella?','With food or without?','¿Con comida o sin ella?'],
 'm34.t1':['12:40','12:40','12:40'],'m34.t2':['Вчера','Ayer','Yesterday'],'m34.t3':['Пн','Lun','Mon'],
 'm34.inc':['Инкогнито','Incógnito','Incognito'],
 'm34.incs':['Parrlo не запомнит этот разговор','Parrlo no recordará esta conversación','Parrlo won’t remember this conversation'],
 /* пусто */
 'm34.eh':['Здесь пока тихо','Aquí todo está en calma','It’s quiet here'],
 'm34.ep':['Начни первый разговор — я переведу\u00a0вслух.','Empieza tu primera conversación: yo traduzco en voz\u00a0alta.','Start your first conversation — I’ll translate out\u00a0loud.'],
 /* нет сети */
 'm34.off':['Нет сети. Переводить смогу, когда она появится.','No hay conexión. Podré traducir cuando vuelva.','No connection. I can translate again once it’s back.'],
 'm34.offb':['Нет сети.','No hay conexión.','No connection.'],
 'm34.offt':['Переводить смогу, когда она появится.','Podré traducir cuando vuelva.','I can translate again once it’s back.'],
 /* Переводчик: чип и лист (В5) */
 'm34.chip':['Кто собеседник?','¿Con quién hablas?','Who are you talking to?'],
 'm34.chipn':['Хавьер','Javier','Javier'],
 'm34.hint':['Положи телефон между вами и говорите по очереди','Pon el móvil entre los dos y hablad por turnos','Put the phone between you and take turns speaking'],
  'm34.me':['Ты · 12:39','Tú · 12:39','You · 12:39'],
 'm34.them':['Собеседник · 12:40','Interlocutor · 12:40','Other person · 12:40'],
 'm34.themn':['Хавьер · 12:40','Javier · 12:40','Javier · 12:40'],
 'm34.c1':['Добрый день! Мне нужно что-то от кашля для дочки.','Buenos días, necesito algo para la tos de mi hija.','Hi! I need something for my daughter’s cough.'],
 'm34.c2':['¡Buenos días! Necesito algo para la tos para mi hija.','Hello, I need something for my daughter’s cough.','¡Hola! Necesito algo para la tos de mi hija.'],
 'm34.c3':['¿Lo toma con comida o sin comida?','Do you take it with food or without?','¿Lo toma con comida o sin comida?'],
 'm34.c3t':['Перевод: Принимать с едой или без?','Traducción: ¿Se toma con comida o sin ella?','Translation: Do you take it with food or without?'],
 'm34.ba':['Я говорю','Yo hablo','I’m speaking'],'m34.bas':['по-русски','en español','in English'],
 'm34.bb':['Yo hablo','I’m speaking','Yo hablo'],'m34.bbs':['en español','in English','en español'],
 /* лист «Кто собеседник?» */
 'm34.sh':['Кто собеседник?','¿Con quién hablas?','Who are you talking to?'],
 'm34.ss':['Покажу имя в разговоре и в ленте','Mostraré el nombre en la conversación y en la lista','I’ll show the name in the conversation and in your list'],
 'm34.fph':['Имя собеседника','Nombre de tu interlocutor','Their name'],
 'm34.rec':['Недавние','Recientes','Recent'],
 'm34.none':['Без имени','Sin nombre','No name'],
 'm34.nones':['Переводить я буду так же','Traduciré igual','I’ll translate just the same'],
 'm34.incsh':['Инкогнито','Incógnito','Incognito'],
 'm34.incsub':['Parrlo не запомнит этот разговор','Parrlo no recordará esta conversación','Parrlo won’t remember this conversation']
});
/* показать только нужный вариант: [data-v="a b"] видно в вариантах a и b */
function M34(scr,v){scr.querySelectorAll('[data-v]').forEach(e=>{e.hidden=!e.dataset.v.split(' ').includes(v)});scr.dataset.v=v}
/* строки ленты: named / anon / incog */
const M34R={
 named:(n,t,p)=>`<div class="row"><span class="ch pn"><span data-i="m34.${n}i"></span></span><div class="tx"><div class="t1"><b data-i="m34.${n}"></b><span class="tag pair"><span data-i="m34.l1"></span><svg class="i"><use href="#swap"/></svg><span data-i="m34.l2"></span></span><time data-i="m34.${t}"></time></div><div class="t2"><p><em>«<span data-i="m34.${p}o"></span>»</em> — <span data-i="m34.${p}t"></span></p></div></div></div>`,
 anon:(t,p)=>`<div class="row"><span class="ch pn u"><svg class="i"><use href="#user"/></svg></span><div class="tx"><div class="t1"><b data-i="m34.anon"></b><span class="tag pair"><span data-i="m34.l1"></span><svg class="i"><use href="#swap"/></svg><span data-i="m34.l2"></span></span><time data-i="m34.${t}"></time></div><div class="t2"><p><em>«<span data-i="m34.${p}o"></span>»</em> — <span data-i="m34.${p}t"></span></p></div></div></div>`,
 incog:t=>`<div class="row"><span class="ch pn inc"><svg class="i"><use href="#moon"/></svg></span><div class="tx"><div class="t1"><b data-i="m34.anon"></b><span class="tag inc"><svg class="i"><use href="#moon"/></svg><span data-i="m34.inc"></span></span><time data-i="m34.${t}"></time></div><div class="t2"><p class="mu" data-i="m34.incs"></p></div></div></div>`
};
const M34L={
 named:()=>M34R.named('n1','t1','p1')+M34R.named('n2','t2','p2')+M34R.anon('t3','p3'),
 anon:()=>M34R.anon('t1','p3')+M34R.named('n1','t2','p1')+M34R.named('n2','t3','p2'),
 incog:()=>M34R.incog('t1')+M34R.named('n1','t2','p1')+M34R.anon('t3','p3'),
 noname:()=>M34R.named('n1','t1','p1')+M34R.named('n2','t2','p2')+M34R.anon('t3','p3'),
 offline:()=>M34R.named('n1','t1','p1')+M34R.named('n2','t2','p2')+M34R.anon('t3','p3')
};
function M34home(scr,v){const l=scr.querySelector('[data-list]');if(M34L[v])l.innerHTML=M34L[v]();scr.classList.toggle('off',v==='offline')}
