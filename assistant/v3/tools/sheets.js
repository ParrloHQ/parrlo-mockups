// Листы M3.3: node tools/sheets.js → png-v4/sheet-m33-*.png
const {chromium}=require('playwright');const path=require('path');
const L=[['ob','pm','ru'],['ob','se','ru'],['kb','pm','ru'],['kb','se','ru'],['diff','pm','ru'],['ob','pm','es'],['ob','pm','en']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:1.5,viewport:{width:800,height:600}});
for(const [m,d,l] of L){await p.goto('file://'+path.resolve(__dirname,'..','sheet-m33.html')+`?m=${m}&d=${d}&l=${l}`);await p.evaluate(()=>document.fonts.ready);
 await p.waitForFunction(()=>[...document.images].every(i=>i.complete));
 const f=`png-v4/sheet-m33-${m}${m==='diff'?'':'-'+d}${l==='ru'?'':'-'+l}.png`;await p.locator('body').screenshot({path:path.resolve(__dirname,'..',f)});console.log(f)}
await b.close()})();
