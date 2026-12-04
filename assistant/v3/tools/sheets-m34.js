// Листы M3.4: node tools/sheets-m34.js → png-v4/sheet-m34-*.png (после node tools/shoot.js --set=m34 и --l=es|en --out=png-v4/i18n)
const {chromium}=require('playwright');const path=require('path');
const L=[['ob','pm','ru'],['ob','se','ru'],['set','pm','ru'],['set','se','ru'],['ob','pm','es'],['ob','pm','en'],['set','pm','es'],['set','pm','en']];
(async()=>{const b=await chromium.launch();const p=await b.newPage({deviceScaleFactor:1.5,viewport:{width:800,height:600}});
for(const [m,d,l] of L){await p.goto('file://'+path.resolve(__dirname,'..','sheet-m34.html')+`?m=${m}&d=${d}&l=${l}`);await p.evaluate(()=>document.fonts.ready);
 await p.waitForFunction(()=>[...document.images].every(i=>i.complete));
 const f=`png-v4/sheet-m34-${m}-${d}${l==='ru'?'':'-'+l}.png`;await p.locator('body').screenshot({path:path.resolve(__dirname,'..',f)});console.log(f)}
await b.close()})();
