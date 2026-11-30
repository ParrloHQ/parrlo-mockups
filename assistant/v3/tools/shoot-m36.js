// PNG кадров M3.6: node tools/shoot-m36.js [кадр ...] [--l=ru,es,en] [--d=se,pm] [--t=light,dark] [--out=png-v4]
// ru → png-v4/mem--m36-<кадр>--<se|pm>--<light|dark>.png ; es/en → png-v4/i18n/…--<l>.png
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const args=process.argv.slice(2);const arg=(n,d)=>(args.find(a=>a.startsWith('--'+n+'='))||'--'+n+'='+d).split('=')[1].split(',');
const ALL=['portrait','portrait-empty','fact-src','fact-edit','data','data-search','filter-channels','filter-dates','export','export-busy','export-ready','export-share','delete','delete-confirm','receipt','off'];
const only=args.filter(a=>!a.startsWith('--'));const S=only.length?only:ALL;
const D={se:{w:375,h:667,s:2},pm:{w:440,h:956,s:3}};
const root=path.resolve(__dirname,'..');const out=path.resolve(root,arg('out','png-v4')[0]);
(async()=>{const b=await chromium.launch();
for(const d of arg('d','se,pm')){const ctx=await b.newContext({viewport:{width:D[d].w,height:D[d].h},deviceScaleFactor:D[d].s});const p=await ctx.newPage();
 for(const l of arg('l','ru,es,en'))for(const s of S)for(const t of arg('t','light,dark')){
  await p.goto('file://'+path.join(root,'app.html')+`?s=mem--m36-${s}&d=${d}&t=${t}&l=${l}`);await p.evaluate(()=>document.fonts.ready);
  await p.addStyleTag({content:'*,*::before,*::after{animation:none!important;transition:none!important}'});await p.waitForTimeout(80);
  const dir=l==='ru'?out:path.join(out,'i18n');fs.mkdirSync(dir,{recursive:true});
  const f=path.join(dir,`mem--m36-${s}--${d}--${t}${l==='ru'?'':'--'+l}.png`);await p.screenshot({path:f});console.log(path.relative(root,f));}
 await ctx.close()}
await b.close()})();
