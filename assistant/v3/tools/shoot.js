// PNG экранов M3.3: node tools/shoot.js [экран ...] [--l=es] [--out=png-v4]
// M3.4: node tools/shoot.js --set=m34 [--l=es --out=png-v4/i18n] — все экраны m34-*
const {chromium}=require('playwright');const path=require('path');
const args=process.argv.slice(2);const lang=(args.find(a=>a.startsWith('--l='))||'--l=ru').slice(4);
const out=(args.find(a=>a.startsWith('--out='))||'--out=png-v4').slice(6);
const only=args.filter(a=>!a.startsWith('--'));
const M34=['m34-lang','m34-signin','m34-mic-off','m34-prep-wifi','m34-prep-space','m34-prep-resume','m34-ready','m34-set-lang','m34-set-voice','m34-set-look','m34-set-notif','m34-set-storage','m34-set-account','m34-set-delete','m34-set-about'];
const set=(args.find(a=>a.startsWith('--set='))||'').slice(6);
const S=only.length?only:set==='m34'?M34:['onboarding','memory','mic','mic-alert','prep-download','prep','prep-done','kb','kb-translate','kb-voice','chat-list','chat-thread','chat-voice'];
const D={se:{w:375,h:667,s:2},pm:{w:440,h:956,s:3}};
const themes=(args.find(a=>a.startsWith('--t='))||'--t=light,dark').slice(4).split(',');
const devs=(args.find(a=>a.startsWith('--d='))||'--d=se,pm').slice(4).split(',');
(async()=>{const b=await chromium.launch();
for(const d of devs){const ctx=await b.newContext({viewport:{width:D[d].w,height:D[d].h},deviceScaleFactor:D[d].s});const p=await ctx.newPage();
 for(const s of S)for(const t of themes){
  const u='file://'+path.resolve(__dirname,'..','app.html')+`?s=${s}&d=${d}&t=${t}&l=${lang}`;
  await p.goto(u);await p.evaluate(()=>document.fonts.ready);
  await p.addStyleTag({content:'*,*::before,*::after{animation-play-state:paused!important;animation-delay:-.6s!important}'});
  await p.waitForTimeout(120);
  const f=path.resolve(path.resolve(__dirname,'..'),out,`${s}--${d}--${t}${lang==='ru'?'':'--'+lang}.png`);
  await p.screenshot({path:f});console.log(f.split('/').slice(-2).join('/'));
 }await ctx.close()}
await b.close()})();
