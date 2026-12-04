/* Parrlo · витрина · макет. Маршруты: #/ · #/map[?ch=id] · #/s/<key>. Настройки: ?lang=ru|es|en&theme=auto|light|dark&fs=s|m|l&dev=se|pm (и localStorage). */
const L={ru:0,es:1,en:2};
const ECHO={ru:'es',es:'en',en:'es'};
const T={
 'brand.sub':['витрина приложения','escaparate de la app','app showcase'],
 'nav.home':['Главная','Inicio','Home'],'nav.map':['Карта экранов','Mapa de pantallas','Screen map'],
 'lang':['Язык','Idioma','Language'],'theme':['Тема','Tema','Theme'],'fs':['Размер текста','Tamaño del texto','Text size'],'dev':['Модель iPhone','Modelo de iPhone','iPhone model'],
 'theme.auto':['Как в системе','Como el sistema','Match system'],'theme.autoS':['Авто','Auto','Auto'],'theme.light':['Светлая','Clara','Light'],'theme.dark':['Тёмная','Oscura','Dark'],
 'sheet.h':['Вид витрины','Vista','View'],
 'hero.kick':['Parrlo для iPhone · живой макет','Parrlo para iPhone · maqueta viva','Parrlo for iPhone · live prototype'],
 'hero.h':['Чтобы тебя поняли.','Para que te entiendan.','So you’re understood.'],
 'hero.lead':['Parrlo слушает и повторяет понятно — для двух людей без общего языка. Здесь приложение работает целиком: нажимай на экраны и читай, что каждый из них делает для человека.','Parrlo escucha y lo repite claro, para dos personas sin un idioma en común. Aquí la app funciona entera: toca las pantallas y lee qué hace cada una por las personas.','Parrlo listens and says it back clearly — for two people with no language in common. The whole app works here: tap through the screens and read what each one does for people.'],
 'hero.c1':['Открыть карту экранов','Ver el mapa de pantallas','Open the screen map'],'hero.c2':['С первого запуска','Desde el principio','From first launch'],
 'tip':['Нажми на подсвеченное','Toca lo resaltado','Tap the highlighted spot'],
 'how.kick':['Как читать витрину','Cómo leer el escaparate','How to read this'],
 'how.h':['Экран здесь — это экран в приложении.','Cada pantalla aquí es la pantalla de la app.','A screen here is the screen in the app.'],
 'how.1h':['Живой телефон','Un teléfono vivo','A live phone'],'how.1p':['Всё нажимается, как на iPhone. Подсветка показывает, куда нажать, чтобы пройти дальше.','Todo se puede tocar, como en el iPhone. El resaltado indica dónde tocar para seguir.','Everything is tappable, like on an iPhone. The highlight shows where to tap to move on.'],
 'how.2h':['История у каждого экрана','Una historia por pantalla','A story for every screen'],'how.2p':['Пара фраз о том, что здесь происходит с человеком и почему экран устроен именно так.','Un par de frases sobre lo que le pasa aquí a la persona y por qué la pantalla es así.','A couple of sentences on what happens to the person here and why the screen works this way.'],
 'how.3h':['Главная спецификация','La especificación principal','The main specification'],'how.3p':['Если в приложении иначе, чем здесь, менять нужно приложение. Три языка, две темы, две модели iPhone.','Si la app es distinta de lo que ves aquí, se cambia la app. Tres idiomas, dos temas, dos modelos de iPhone.','If the app differs from what’s here, the app changes. Three languages, two themes, two iPhone models.'],
 'chs.kick':['Путь человека','El camino de una persona','A person’s path'],'chs.h':['Восемь глав приложения','Ocho capítulos de la app','Eight chapters of the app'],'chs.all':['Все экраны','Todas las pantallas','All screens'],
 'n.scr':[['экран','экрана','экранов'],['pantalla','pantallas','pantallas'],['screen','screens','screens']],
 'mis.q':['Попугай, который помогает тебе быть понятым.','El loro que te ayuda a que te entiendan.','The parrot that helps you be understood.'],
 'mis.s':['Миссия Parrlo · брендбук','Misión de Parrlo · manual de marca','Parrlo’s mission · brand book'],
 'map.kick':['Спецификация · все экраны','Especificación · todas las pantallas','Specification · all screens'],
 'map.h':['Карта экранов','Mapa de pantallas','Screen map'],
 'map.p':['Экраны идут в том порядке, в каком их встречает человек. Нажми на любой — откроется живой телефон и история экрана.','Las pantallas siguen el orden en que las encuentra una persona. Toca cualquiera para abrir el teléfono vivo y su historia.','Screens follow the order in which a person meets them. Tap any to open the live phone and its story.'],
 'map.all':['Все','Todas','All'],
 'scr.ch':['Глава','Capítulo','Chapter'],'scr.key':['Ключ экрана','Clave','Screen key'],'scr.tag':['Веха макета','Hito de diseño','Design milestone'],'scr.next':['Главное действие ведёт','La acción principal lleva a','Main action leads to'],
 'scr.lang':['Языки экрана','Idiomas','Languages'],'scr.l3':['ru · es · en','ru · es · en','ru · es · en'],'scr.l1':['пока только ru','por ahora solo ru','ru only for now'],
 'scr.end':['конец главы','fin del capítulo','end of chapter'],
 'prev':['Назад','Anterior','Previous'],'next':['Дальше','Siguiente','Next'],
 'ft.l':['Parrlo · витрина app.parrlo.com · макет дизайнера, 04.12.2026','Parrlo · escaparate app.parrlo.com · maqueta, 04.12.2026','Parrlo · app.parrlo.com showcase · design mockup, 04.12.2026'],
 'ft.r':['Тексты экранов — черновики; юридические формулировки проверяет юрист','Los textos son borradores; los textos legales los revisa el abogado','Screen copy is draft; legal wording is reviewed by counsel'],
 'tag.new':['новый','nuevo','new']
};
// экраны, у которых в макете есть es/en
const I18N=k=>/^(onboarding|memory|mic|mic-alert|prep|prep-download|prep-done|m34-)/.test(k);

const q=new URLSearchParams(location.search);
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem('pv.'+k);localStorage.setItem('pv.'+k,v)}catch(e){return null}};
const P={lang:q.get('lang')||ls('lang')||'ru',theme:q.get('theme')||ls('theme')||'auto',fs:q.get('fs')||ls('fs')||'m',dev:q.get('dev')||ls('dev')||'pm'};
const t=(k,lg)=>{const v=T[k];return v?v[L[lg||P.lang]]:k};
const tt=a=>a[L[P.lang]];
const plural=(n)=>{const f=T['n.scr'][L[P.lang]];if(P.lang!=='ru')return n+' '+(n===1?f[0]:f[2]);const m=n%10,c=n%100;return n+' '+(m===1&&c!==11?f[0]:m>=2&&m<=4&&(c<12||c>14)?f[1]:f[2])};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const darkNow=()=>P.theme==='dark'||(P.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
const byKey=k=>SCREENS.find(s=>s.key===k);
const chOf=id=>CHAPTERS.find(c=>c.id===id);
const thumb=(k,th)=>`../assistant/v3/png-v4/${k}--pm--${th||(darkNow()?'dark':'light')}.png`;
// типографика: неразрывный пробел после коротких слов (ru/es/en)
const nb=s=>{let p;do{p=s;s=s.replace(/(^|[\s«(—])(в|во|с|со|к|о|и|а|у|я|на|по|до|из|за|не|ни|от|без|для|при|что|как|или|но|ты|el|la|lo|los|las|en|de|y|a|o|un|una|tu|te|se|que|con|sin|por|a|an|the|of|to|in|on|and|or|is|it)\s/gi,(m,x,w)=>x+w+' ')}while(s!==p);return s.replace(/ —/g,' —')};

function apply(){
 const h=document.documentElement;h.lang=P.lang;h.dataset.fs=P.fs;
 if(P.theme==='auto')delete h.dataset.theme;else h.dataset.theme=P.theme;
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 const tools=`
  <div class="seg" role="group" aria-label="${t('lang')}">${['ru','es','en'].map(l=>`<button data-p="lang" data-v="${l}" class="${P.lang===l?'on':''}">${l.toUpperCase()}</button>`).join('')}</div>
  <div class="seg" role="group" aria-label="${t('theme')}">${['auto','light','dark'].map(v=>`<button data-p="theme" data-v="${v}" class="${P.theme===v?'on':''}" title="${t('theme.'+v)}" aria-label="${t('theme.'+v)}"><svg class="i"><use href="#${v==='light'?'sun':v==='dark'?'moon':'auto'}"/></svg></button>`).join('')}</div>
  <div class="seg" role="group" aria-label="${t('fs')}">${['s','m','l'].map((v,i)=>`<button data-p="fs" data-v="${v}" class="${P.fs===v?'on':''}" aria-label="${t('fs')} ${i+1}"><span class="a${i+1}">A</span></button>`).join('')}</div>`;
 document.getElementById('tools').innerHTML=tools;
 const segDev=`<div class="seg" role="group" aria-label="${t('dev')}">${[['se','iPhone SE'],['pm','17 Pro Max']].map(([v,n])=>`<button data-p="dev" data-v="${v}" class="${P.dev===v?'on':''}">${n}</button>`).join('')}</div>`;
 document.getElementById('sheet').innerHTML=`<div class="grab"></div><div class="sh"><h3>${t('sheet.h')}</h3><button class="x" data-close aria-label="close"><svg class="i s"><use href="#close"/></svg></button></div>
  <div class="r"><span>${t('lang')}</span><div class="seg">${['ru','es','en'].map(l=>`<button data-p="lang" data-v="${l}" class="${P.lang===l?'on':''}">${({ru:'Русский',es:'Español',en:'English'})[l]}</button>`).join('')}</div></div>
  <div class="r"><span>${t('theme')}</span><div class="seg">${['auto','light','dark'].map(v=>`<button data-p="theme" data-v="${v}" class="${P.theme===v?'on':''}"><svg class="i"><use href="#${v==='light'?'sun':v==='dark'?'moon':'auto'}"/></svg>${t('theme.'+(v==='auto'?'autoS':v))}</button>`).join('')}</div></div>
  <div class="r"><span>${t('fs')}</span><div class="seg">${['s','m','l'].map((v,i)=>`<button data-p="fs" data-v="${v}" class="${P.fs===v?'on':''}"><span class="a${i+1}">A</span></button>`).join('')}</div></div>
  <div class="r"><span>${t('dev')}</span>${segDev}</div>`;
 window.segDev=segDev;
}

function phone(key,k,id){
 const s=byKey(key)||SCREENS[0];const d=P.dev;
 const src=`../assistant/v3/app.html?s=${s.key}&d=${d}&t=${darkNow()?'dark':'light'}&l=${I18N(s.key)?P.lang:'ru'}`;
 const btns=d==='pm'
  ?'<i class="sbtn l" style="top:186px;height:62px"></i><i class="sbtn l" style="top:282px;height:104px"></i><i class="sbtn l" style="top:404px;height:104px"></i><i class="sbtn r" style="top:300px;height:160px"></i><i class="sbtn r" style="top:600px;height:96px;width:3px;right:-2px"></i>'
  :'<i class="sbtn l" style="top:118px;height:34px"></i><i class="sbtn l" style="top:182px;height:62px"></i><i class="sbtn l" style="top:258px;height:62px"></i><i class="sbtn r" style="top:182px;height:76px"></i>';
 const hr=s.next&&window.HOT&&HOT[s.key]&&HOT[s.key][d];
 const hot=hr?`<a class="hot" href="#/${id==='hero'?'':'s/'}${id==='hero'?'':s.next}" data-next="${s.next}" style="left:${hr[0]*100}%;top:${hr[1]*100}%;width:${hr[2]*100}%;height:${hr[3]*100}%" aria-label="${esc(tt(byKey(s.next).t))}"></a>`:'';
 return `<div class="phone ${d}" style="--k:${k}" id="ph-${id}"><div class="ph">${btns}<div class="body"></div>${d==='se'?'<i class="spk"></i><i class="cam"></i><i class="hb"></i>':''}<div class="scr"><iframe src="${src}" title="${esc(tt(s.t))}" loading="eager" tabindex="-1"></iframe>${hot}</div></div></div>`;
}
const K=(where)=>{const w=innerWidth;const m=w<=720;const se=P.dev==='se';
 if(where==='hero')return m?(se?Math.min(.74,(w-32)/432):Math.min(.68,(w-32)/476)):(se?.74:.7);
 return m?(se?Math.min(.74,(w-32)/432):Math.min(.68,(w-32)/476)):(se?.8:.76)};

function home(){
 const hero=SCREENS[0];const el=ECHO[P.lang];
 return `<section class="hero"><div class="w">
  <div><span class="kick">${t('hero.kick')}</span>
   <h1>${nb(t('hero.h'))}<span class="echo" lang="${el}">${nb(t('hero.h',el))}</span></h1>
   <p class="lead">${nb(t('hero.lead'))}</p>
   <div class="ctas"><a class="btn" href="#/map">${t('hero.c1')}<svg class="i"><use href="#arr"/></svg></a><a class="btn ghost" href="#/s/onboarding">${t('hero.c2')}</a></div></div>
  <div class="stage">${phone(hero.key,K('hero'),'hero')}<div class="devbar">${segDev}</div><div class="devbar" style="margin-top:14px"><span class="tip"><b></b>${t('tip')}</span></div></div>
 </div></section>
 <section class="how"><div class="w">
  <div class="sec-h"><div><span class="kick">${t('how.kick')}</span><h2>${nb(t('how.h'))}</h2></div></div>
  <div class="g">${[1,2,3].map(i=>`<div class="card"><span class="n">0${i}</span><h3>${t('how.'+i+'h')}</h3><p>${nb(t('how.'+i+'p'))}</p></div>`).join('')}</div>
 </div></section>
 <section class="chs"><div class="w">
  <div class="sec-h"><div><span class="kick">${t('chs.kick')}</span><h2>${nb(t('chs.h'))}</h2></div><a class="btn ghost" href="#/map">${t('chs.all')}<svg class="i"><use href="#arr"/></svg></a></div>
  <div class="g">${CHAPTERS.map(c=>{const ss=SCREENS.filter(s=>s.ch===c.id);return `<a class="card chc" href="#/map?ch=${c.id}"><div class="top"><span class="code">${c.n}</span><span class="chip">${plural(ss.length)}</span></div><h3>${tt(c.t)}</h3><p>${nb(tt(c.d))}</p><div class="th">${ss.slice(0,3).map(s=>`<img src="${thumb(s.key)}" alt="" loading="lazy">`).join('')}</div></a>`}).join('')}</div>
 </div></section>
 <section class="mission"><div class="w"><div class="card"><div><q>${nb(t('mis.q'))}</q><span class="echo" lang="${el}">${t('mis.q',el)}</span><small>${t('mis.s')}</small></div><a class="btn" href="#/s/onboarding">${t('hero.c2')}<svg class="i"><use href="#arr"/></svg></a></div></div></section>`;
}

function map(ch){
 const el=ECHO[P.lang];
 const chs=ch?CHAPTERS.filter(c=>c.id===ch):CHAPTERS;
 return `<section class="pg-h"><div class="w"><span class="kick">${t('map.kick')}</span><h1>${t('map.h')}<span class="echo" lang="${el}">${t('map.h',el)}</span></h1><p>${nb(t('map.p'))}</p></div></section>
 <div class="filt"><div class="w"><a href="#/map" class="${ch?'':'on'}">${t('map.all')} <span>${SCREENS.length}</span></a>${CHAPTERS.map(c=>`<a href="#/map?ch=${c.id}" class="${ch===c.id?'on':''}">${tt(c.t)} <span>${SCREENS.filter(s=>s.ch===c.id).length}</span></a>`).join('')}</div></div>
 ${chs.map(c=>`<section class="chap"><div class="w"><div class="hh"><span class="no">${c.n}</span><h2>${tt(c.t)}</h2><p>${nb(tt(c.d))}</p></div>
  <div class="flow">${SCREENS.filter(s=>s.ch===c.id).map((s,i,a)=>`<a class="sc" href="#/s/${s.key}"><div class="im"><img src="${thumb(s.key)}" alt="" loading="lazy"></div>${i<a.length-1?'<svg class="i ar"><use href="#chev"/></svg>':''}<div class="meta"><span class="code">${s.code}</span>${s.tag==='M3.4'?`<span class="chip new">${t('tag.new')}</span>`:`<span class="chip">${s.tag}</span>`}</div><b>${nb(tt(s.t))}</b></a>`).join('')}</div></div></section>`).join('')}
 <div style="height:96px"></div>`;
}

function screen(key){
 const s=byKey(key);if(!s)return map();
 const c=chOf(s.ch);const el=ECHO[P.lang];
 const i=SCREENS.indexOf(s),pv=SCREENS[i-1],nx=SCREENS[i+1];const n=s.next&&byKey(s.next);
 return `<div class="w scp">
  <aside class="side">${CHAPTERS.map(cc=>`<h4><span>${cc.n}</span>${tt(cc.t)}</h4>${SCREENS.filter(x=>x.ch===cc.id).map(x=>`<a href="#/s/${x.key}" class="${x===s?'on':''}"><span class="code">${x.code}</span><span>${tt(x.t)}</span></a>`).join('')}`).join('')}</aside>
  <div class="stage">${phone(s.key,K('scr'),'scr')}<div class="devbar">${segDev}</div>${window.HOT&&HOT[s.key]&&s.next?`<div class="devbar" style="margin-top:14px"><span class="tip"><b></b>${t('tip')}</span></div>`:''}</div>
  <article class="txt">
   <div class="crumb"><a href="#/map">${t('nav.map')}</a><svg class="i s"><use href="#chev"/></svg><a href="#/map?ch=${c.id}">${c.n} · ${tt(c.t)}</a></div>
   <h1>${nb(tt(s.t))}<span class="echo" lang="${el}">${s.t[L[el]]}</span></h1>
   <div class="row"><span class="code">${s.code}</span>${s.tag==='M3.4'?`<span class="chip new">${t('tag.new')} · M3.4</span>`:`<span class="chip">${s.tag}</span>`}</div>
   <p class="story">${nb(tt(s.d))}</p>
   <dl class="dl">
    <div><dt>${t('scr.next')}</dt><dd>${n?`<a href="#/s/${n.key}">${n.code} · ${tt(n.t)}<svg class="i s"><use href="#arr"/></svg></a>`:t('scr.end')}</dd></div>
    <div><dt>${t('scr.lang')}</dt><dd>${I18N(s.key)?t('scr.l3'):t('scr.l1')}</dd></div>
    <div><dt>${t('scr.key')}</dt><dd><code>${s.key}</code></dd></div>
   </dl>
   <nav class="pn">${pv?`<a class="card" href="#/s/${pv.key}"><small><svg class="i s"><use href="#arl"/></svg>${t('prev')} · ${pv.code}</small><b>${tt(pv.t)}</b></a>`:'<span></span>'}${nx?`<a class="card nx" href="#/s/${nx.key}"><small>${nx.code} · ${t('next')}<svg class="i s"><use href="#arr"/></svg></small><b>${tt(nx.t)}</b></a>`:''}</nav>
  </article></div>`;
}

function route(){
 const h=location.hash.replace(/^#/,'')||'/';const [path,qs]=h.split('?');const hq=new URLSearchParams(qs||'');
 const r=path.startsWith('/s/')?'scr':path.startsWith('/map')?'map':'home';
 document.querySelectorAll('[data-r]').forEach(a=>a.classList.toggle('on',a.dataset.r===r||(r==='scr'&&a.dataset.r==='map')));
 apply();
 const app=document.getElementById('app');
 app.innerHTML=r==='scr'?screen(path.slice(3)):r==='map'?map(hq.get('ch')):home();
 const s=r==='scr'?byKey(path.slice(3)):null;
 document.title='Parrlo · '+(s?tt(s.t):r==='map'?t('nav.map'):t('brand.sub'));
 if(!q.has('keep'))scrollTo(0,0);
}
// живой телефон на главной: нажатие листает экраны на месте
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-p]');if(b){P[b.dataset.p]=b.dataset.v;ls(b.dataset.p,b.dataset.v);const y=scrollY;route();scrollTo(0,y);if(b.closest('.sheet'))document.body.classList.add('open');return}
 const hot=e.target.closest('.hot');
 if(hot&&hot.closest('#ph-hero')){e.preventDefault();const st=hot.closest('.stage');st.querySelector('.phone').outerHTML=phone(hot.dataset.next,K('hero'),'hero');return}
 if(e.target.closest('#menu'))document.body.classList.add('open');
 if(e.target.closest('[data-close]')||e.target.id==='scrim')document.body.classList.remove('open');
});
addEventListener('hashchange',route);
let rw=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-rw)>40){rw=innerWidth;route()}});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(P.theme==='auto')route()});
route();
if(q.get('sheet')==='1')document.body.classList.add('open');
