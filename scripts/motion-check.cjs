const {chromium}=require('playwright-core');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const path=require('node:path');
const base=process.env.PREVIEW_URL || 'http://127.0.0.1:4173/fikir-han-/';
const out=process.env.BROWSER_OUTPUT || '.qa/motion';
const size={width:1440,height:900};
const launch={channel:'chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-webgl']};
fs.mkdirSync(out,{recursive:true});
const snap=(page,name)=>page.screenshot({path:path.join(out,name+'.png')});
const open=(page,hash,selector)=>page.goto(base+hash).then(()=>page.locator(selector).first().waitFor());
const rendered=(page,effect)=>page.locator('canvas[data-effect="'+effect+'"]:not([hidden])').waitFor({timeout:15000});
async function activate(page, selector, v){ await page.waitForFunction(({selector,v})=>Math.abs(document.querySelector(selector).getBoundingClientRect().top-v)<4,{selector,v}); }
async function scenario(browser,{record=false}={}){
 const context=await browser.newContext({viewport:size,...(record?{recordVideo:{dir:path.join(out,'video'),size:{width:960,height:600}}}:{})});
 await context.addInitScript(()=>localStorage.setItem('fikir-hani-quality','high'));
 const p=await context.newPage();
 p.setDefaultTimeout(12500);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
 try {
 await open(p,'','.journey h1');
 await rendered(p,'depth');
 await p.evaluate(()=>document.fonts.ready);
 await snap(p,'yolculuk-1440');
 const perf=await p.evaluate(async()=>{
   const times=[];
   await new Promise(resolve=>{
    function frame(now){
      times.push(now);
      if(now-times[0]>=1700)resolve();else requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
   });
   const intervals=times.slice(1).map((t,i)=>t-times[i]).sort((a,b)=>a-b);
   return {count:intervals.length,medianMs:intervals[Math.floor(intervals.length*.5)],p95Ms:intervals[Math.floor(intervals.length*.95)],
     pixelWidth:document.querySelector('canvas').width,pixelHeight:document.querySelector('canvas').height,
     transfer:performance.getEntriesByType('resource').filter(r=>r.name.includes('/assets/')).reduce((sum,r)=>sum+r.transferSize,0)};
 });
 console.log('High Journey sample '+JSON.stringify(perf));
 await p.mouse.move(1100,340,{steps:10});
 await p.waitForFunction(()=>parseFloat(document.querySelector('.journey').style.getPropertyValue('--mx'))>.1);
 await p.mouse.move(230,330,{steps:10});
 await p.waitForFunction(()=>parseFloat(document.querySelector('.journey').style.getPropertyValue('--mx'))<-.1);
 await p.mouse.wheel(0,290);
 await p.waitForFunction(()=>parseFloat(document.querySelector('.journey').style.getPropertyValue('--travel'))>.15);
 if(record)await p.waitForTimeout(450);
 await p.getByRole('link',{name:'Yolculuğa başla'}).click();
 await activate(p,'#esik',82);
 await p.locator('.portal-knocker').hover();
 await p.locator('.motion-cursor').filter({hasText:'Aç'}).waitFor();
 await p.locator('.portal-knocker').click();
 await p.waitForFunction(()=>Number(document.querySelector('.threshold').style.getPropertyValue('--open'))>.34);

 await rendered(p,'passage');
 await p.waitForURL(base+'#avlu');
 await rendered(p,'courtyard');
 const mark=p.locator('.door-0 .door-marker');
 const before=await mark.boundingBox();
 await p.mouse.move(680,260); await p.mouse.down(); await p.mouse.move(765,260,{steps:8}); await p.mouse.up();
 await p.waitForFunction(()=>parseFloat(document.querySelector('.courtyard').style.getPropertyValue('--drag'))>12);
 assert.ok((await mark.boundingBox()).x>before.x+10);
 await p.locator('.door-2').hover();
 await p.locator('.courtyard-reading').waitFor();
 await snap(p,'avlu-1440');
 await p.locator('.door-2').click();
 await rendered(p,'ebru');
 await p.waitForFunction(()=>document.documentElement.dataset.motionTransition==='ebru');
 await p.locator('.room-mast[data-room=miras]').waitFor();
 await p.waitForFunction(()=>!document.documentElement.dataset.motionTransition);
 await p.goto(base+'#oda/hikmet');
 await rendered(p,'ebru');
 await p.goto(base+'#oda/tabiat');
 await p.locator('.room-mast[data-room=tabiat]').waitFor();
 await p.goBack();
 await p.locator('.room-mast[data-room=hikmet]').waitFor();
 await p.goForward();
 await p.locator('.room-mast[data-room=tabiat]').waitFor();
 if(record)await p.waitForTimeout(550);
 await open(p,'#ana','.journey');
 await rendered(p,'depth');
 for(let i=0;i<2;i++){
   assert.equal(await p.locator('.motion-canvas').count(),1);
   const off=await p.locator('.motion-canvas').evaluate(canvas=>{
    const gl=canvas.getContext('webgl'); const extension=gl.getExtension('WEBGL_lose_context');
    window.__testLost=extension;
    extension.loseContext();
    return !!extension;
   });
   assert.ok(off);
   await p.waitForFunction(()=>document.documentElement.dataset.motionRenderer==='css');
   await p.locator('.motion-canvas').waitFor({state:'hidden'});
   await p.goto(base+'#esik');
   await p.locator('#openDoor').press('Enter');
   await p.waitForURL(base+'#avlu');
   await p.evaluate(()=>window.__testLost.restoreContext());
   await rendered(p,'courtyard');
 }
 await open(p,'#kulliyat','.library .network');
 await p.locator('.library [data-network-theme=sehir]').click();
 await p.locator('.library [data-node="7"]').press('Enter');
 assert.match(await p.locator('.library .network-detail p').innerText(),/insan sağlığını ve doğal çevreyi/);
 await snap(p,'kulliyat-1440');
 await open(p,'#mimari','.architecture-page');
 await p.locator('#architecture-expand').click();
 await p.locator('[data-layer-select=tree]').click();
 assert.match(await p.locator('#architecture-detail').innerText(),/Ağacın kökleri/);
 await snap(p,'mimari-1440');
 assert.deepEqual(errors,[]);
 fs.writeFileSync(path.join(out,'perf.json'),JSON.stringify(perf,null,2));
 console.log('WebGL, passage, Ebru, hızlı rota, geri/ileri, iki kayıp/geri yükleme ve mimari katman geçti');
 }finally{
  await context.close();
  if(record){const saved=await p.video()?.path(); if(saved)fs.copyFileSync(saved,path.join(out,'yasayan-han.webm'));}
 }
}
(async()=>{
 const browser=await chromium.launch(launch);
 try{await scenario(browser,{record:process.env.MOTION_VIDEO==='1'});}finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
