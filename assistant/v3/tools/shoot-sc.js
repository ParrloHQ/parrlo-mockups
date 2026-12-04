// PNG экранов витрины: node tools/shoot-sc.js ключ1 ключ2 … [--t=light,dark] [--d=se,pm]  → png-v4/sc-<ключ>--<d>--<t>.png
const {chromium}=require('playwright');const path=require('path');
const args=process.argv.slice(2);const S=args.filter(a=>!a.startsWith('--'));
const D={se:{w:375,h:667,s:2},pm:{w:440,h:956,s:3}};
const themes=(args.find(a=>a.startsWith('--t='))||'--t=light,dark').slice(4).split(',');
const devs=(args.find(a=>a.startsWith('--d='))||'--d=se,pm').slice(4).split(',');
(async()=>{const b=await chromium.launch();
for(const d of devs){const ctx=await b.newContext({viewport:{width:D[d].w,height:D[d].h},deviceScaleFactor:D[d].s});const p=await ctx.newPage();
 p.on('pageerror',e=>console.log('ERR',e.message));
 for(const s of S)for(const t of themes){
  await p.goto('file://'+path.resolve(__dirname,'..','sc.html')+`?s=${s}&d=${d}&t=${t}`);await p.evaluate(()=>document.fonts.ready);
  await p.addStyleTag({content:'*,*::before,*::after{animation-play-state:paused!important;animation-delay:-.6s!important}'});
  await p.waitForTimeout(120);
  const f=path.resolve(__dirname,'..','png-v4',`sc-${s}--${d}--${t}.png`);await p.screenshot({path:f});console.log(path.basename(f));
 }await ctx.close()}
await b.close()})();
