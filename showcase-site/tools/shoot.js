// PNG витрины: node tools/shoot.js [--out=png] [--only=name]
// Кадры: страница × ширина (1440/390/360) × тема; плюс состояния переключателей.
const {chromium}=require('playwright');const path=require('path');
const args=process.argv.slice(2);const out=(args.find(a=>a.startsWith('--out='))||'--out=png').slice(6);
const only=(args.find(a=>a.startsWith('--only='))||'').slice(7);
const root='file://'+path.resolve(__dirname,'..','index.html');
const W={d:1440,m390:390,m360:360};
const PAGES=[['home','#/'],['map','#/map'],['screen','#/s/onboarding']];
const F=[];
for(const [pg,h] of PAGES)for(const w in W)for(const th of ['light','dark'])F.push([`${pg}--${w}--${th}`,W[w],`?lang=ru&theme=${th}&fs=m&dev=pm${h}`,w==='d'?pg!=='screen':true]);
F.push(['switch-es--d--light',1440,'?lang=es&theme=light&fs=m&dev=pm#/',false]);
F.push(['switch-en--d--dark',1440,'?lang=en&theme=dark&fs=m&dev=pm#/s/m34-prep-wifi',false]);
F.push(['switch-se--d--light',1440,'?lang=ru&theme=light&fs=m&dev=se#/s/memory',false]);
F.push(['switch-fs-l--d--light',1440,'?lang=ru&theme=light&fs=l&dev=pm#/s/translator',false]);
F.push(['switch-sheet--m390--light',390,'?lang=ru&theme=light&fs=m&dev=pm&sheet=1#/',false]);
F.push(['switch-sheet--m390--dark',390,'?lang=ru&theme=dark&fs=m&dev=se&sheet=1#/s/memory',false]);
F.push(['map-chapter--m360--light',360,'?lang=ru&theme=light&fs=m&dev=pm#/map?ch=first',false]);
(async()=>{const b=await chromium.launch();
 for(const [n,w,u,full] of F){if(only&&!n.includes(only))continue;
  const ctx=await b.newContext({viewport:{width:w,height:w>500?900:844},deviceScaleFactor:w>500?1:2,colorScheme:n.includes('dark')?'dark':'light'});
  await ctx.addInitScript(()=>{try{localStorage.clear()}catch(e){}});
  const p=await ctx.newPage();await p.goto(root+u);await p.evaluate(()=>document.fonts.ready);
  await p.addStyleTag({content:'.hot{animation:none!important}.sheet,.scrim{transition:none!important}'+(u.includes('sheet=1')?'':'.sheet,.scrim{display:none!important}')});
  for(const f of p.frames())try{await f.evaluate(()=>document.fonts.ready)}catch(e){}
  await p.evaluate(async()=>{const im=[...document.images];im.forEach(i=>i.loading='eager');await Promise.race([Promise.all(im.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))),new Promise(r=>setTimeout(r,4000))])});
  await p.evaluate(async()=>{for(const f of document.querySelectorAll('iframe')){f.scrollIntoView({block:'center'});await new Promise(r=>{if(f.contentDocument&&f.contentDocument.readyState==='complete')r();else f.addEventListener('load',r,{once:true});setTimeout(r,3000)})}scrollTo(0,0)});
  for(const f of p.frames())try{await f.evaluate(()=>document.fonts.ready)}catch(e){}
  await p.waitForTimeout(600);
  if(full){const H=await p.evaluate(()=>document.documentElement.scrollHeight);await p.setViewportSize({width:w,height:H});await p.waitForTimeout(900);}
  await p.screenshot({path:path.resolve(__dirname,'..',out,n+'.png')});console.log(n);await ctx.close()}
 await b.close()})();
