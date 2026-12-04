// Замер зон нажатия: прямоугольник главной кнопки на экране → доли [x,y,w,h]. node tools/hot.js
const {chromium}=require('playwright');const path=require('path');
global.window={};require('../js/screens.js');
const SEL={'mic-alert':'.ios-al .p'};
(async()=>{const b=await chromium.launch();const r={};
 for(const d of [['pm',440,956],['se',375,667]]){const p=await b.newPage({viewport:{width:d[1],height:d[2]}});
  for(const s of window.SCREENS.filter(s=>s.next)){
   await p.goto('file://'+path.resolve(__dirname,'../../assistant/v3/app.html')+`?s=${s.key}&d=${d[0]}&t=light`);
   const q=SEL[s.key]||'.scr.on .btn';
   const v=await p.evaluate(q=>{const el=[...document.querySelectorAll(q)].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&!e.hidden&&getComputedStyle(e).visibility!=='hidden'});const e=el.find(e=>!e.closest('.ovl')||e.closest('.ovl').style.display!=='none');if(!e)return null;const r=e.getBoundingClientRect();return [r.x/innerWidth,r.y/innerHeight,r.width/innerWidth,r.height/innerHeight].map(n=>+n.toFixed(4))},q);
   (r[s.key]=r[s.key]||{})[d[0]]=v;}
  await p.close()}
 await b.close();console.log(JSON.stringify(r))})();
