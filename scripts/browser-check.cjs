const {chromium}=require('playwright-core');
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const base=process.env.PREVIEW_URL || 'http://127.0.0.1:4173/fikir-han-/';
const output=process.env.BROWSER_OUTPUT || '.qa';
fs.mkdirSync(output,{recursive:true});
const sizes=[[1920,1080],[1440,900],[1280,720],[768,1024],[390,844],[320,640]];
const roomIds=['ilim','hikmet','miras','maarif','cemiyet','estetik','iktisat','tabiat'];
const errors=[];
const results=[];
const wait=(page,selector)=>page.locator(selector).first().waitFor({timeout:8000});
async function assertWidth(page,name){
  const [doc,vp]=await page.evaluate(()=>[document.documentElement.scrollWidth, document.documentElement.clientWidth]);
  assert.ok(doc<=vp,name+' overflows by '+(doc-vp));
}
async function watch(page,label){
  page.on('pageerror',error=>errors.push(label+' '+error.message));
  page.on('console',entry=>{if(entry.type()==='error') errors.push(label+' '+entry.text())});
  page.on('response',resp=>{if(resp.status()>=400) errors.push(label+' '+resp.status()+' '+resp.url())});
}
async function snap(page,name){
  await page.evaluate(async()=>{await document.fonts.ready; await Promise.all([...document.images].filter(i=>i.complete&&i.naturalWidth).map(i=>i.decode().catch(()=>{})))});
  await page.screenshot({path:path.join(output,name+'.png'),animations:'disabled',timeout:10000});
}
async function main(){
  const browser=await chromium.launch({channel:'chrome'});
  try {
    for (const [width,height] of sizes){
      const mobile=width<=768;
      const page=await browser.newPage({viewport:{width,height}, isMobile:mobile, hasTouch:mobile});
      page.setDefaultTimeout(8500); await watch(page,width);
      await page.goto(base);
      await wait(page,'.journey h1');
      await page.locator('.journey-art img').evaluate(img=>img.decode());
      await assertWidth(page,'home '+width);
      assert.equal(await page.locator('main [data-chapter]').count(),5);
      await snap(page,'hero-'+width);
      if (mobile) {
        await page.locator('#menuBtn').click();
        assert.equal(await page.locator('#menuBtn').getAttribute('aria-expanded'),'true');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#menuBtn').getAttribute('aria-expanded'),'false');
      }
      await page.getByRole('link',{name:'Doğrudan odalara'}).click();
      await page.waitForFunction(()=>location.hash==='#odalar' && Math.abs(document.querySelector('#odalar').getBoundingClientRect().top-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')))<3);
      assert.equal(await page.locator('.room-index a').count(),8);
      await assertWidth(page,'rooms '+width);
      await page.goto(base+'#kulliyat');
      await wait(page,'.network');
      await page.waitForFunction(()=>Math.abs(document.querySelector('#kulliyat').getBoundingClientRect().top-parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')))<3);
      await assertWidth(page,'library '+width);
      assert.equal(await page.locator('.library .network-core strong').innerText(),'Su');
      assert.equal(await page.locator('.library .network-node').count(),8);
      if(width===1440||width===390)await snap(page,'kulliyat-'+width);
      await page.close();
      results.push(width+'×'+height+' açılış, hikâyeyi atlama, odalar, külliyat, yatay taşma');
    }
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    page.setDefaultTimeout(8500); await watch(page,'desktop flows');
    await page.goto(base);
    await wait(page,'.journey');
    await page.evaluate(()=>{document.querySelector('#quality').value='high'; document.querySelector('#quality').dispatchEvent(new Event('change'))});
    await page.mouse.move(1070,500);
    await page.waitForFunction(()=>Number(document.querySelector('.journey').style.getPropertyValue('--mx'))>0);
    await page.mouse.move(200,500);
    await page.waitForFunction(()=>Number(document.querySelector('.journey').style.getPropertyValue('--mx'))<0);
    await page.evaluate(()=>scrollTo(0,400));
    await page.waitForFunction(()=>Number(document.querySelector('.journey').style.getPropertyValue('--travel'))>.25);
    await page.locator('#esik').evaluate(el=>window.scrollTo(0,el.offsetTop+420));
    await page.waitForFunction(()=>Number(document.querySelector('.threshold').style.getPropertyValue('--open'))>.25);
    await page.goto(base+'#esik');
    await page.waitForFunction(()=>Math.abs(document.querySelector('#esik').getBoundingClientRect().top-82)<3);
    await page.locator('.threshold .scene-art img').evaluate(img=>img.decode());
    await snap(page,'esik-1440');
    await page.locator('#openDoor').click();
    await page.waitForFunction(()=>Number(document.querySelector('.threshold').style.getPropertyValue('--open'))>.12);
    await page.waitForFunction(()=>location.hash==='#avlu'&&Math.abs(document.querySelector('#avlu').getBoundingClientRect().top-82)<3);
    await page.locator('.courtyard .scene-art img').evaluate(img=>img.decode());
    await snap(page,'avlu-1440');
    await page.mouse.move(690,260);await page.mouse.down();await page.mouse.move(810,262,{steps:7});await page.mouse.up();
    await page.waitForFunction(()=>parseFloat(document.querySelector('.courtyard').style.getPropertyValue('--drag'))>0);
    assert.equal(await page.locator('.courtyard-doors a').count(),8);
    await page.locator('.courtyard-doors a[href="#oda/ilim"]').click();
    await wait(page,'.room-mast[data-room=ilim]');
    await page.locator('.room-mast img').evaluate(image=>image.decode());
    await snap(page,'ilim-1440');
    await page.goBack();
    await page.waitForFunction(()=>location.hash==='#avlu'&&!!document.querySelector('.courtyard'));
    await page.goForward();
    await wait(page,'.room-mast[data-room=ilim]');
    for(const room of roomIds) {
      await page.goto(base+'#oda/'+room);
      await wait(page,'.room-mast[data-room='+room+']');
      assert.equal(await page.locator('.room-body details').count(),3);
      assert.equal(await page.locator('.room-body .entry-list').first().locator('article').count(),6);
      await assertWidth(page,room);
    }
    await page.goto(base+'#oda/estetik/program-2');
    await wait(page,'#program-2[open]');
    await page.reload();
    await wait(page,'#program-2[open]');
    await page.keyboard.press('Control+k');
    await wait(page,'dialog[open]');
    await page.locator('#searchRoom').selectOption('estetik');
    assert.equal(await page.locator('#results a').count(),4);
    await page.locator('#query').fill('zzyzx');
    assert.equal(await page.locator('#results a').count(),0);
    await page.locator('#searchRoom').selectOption('');
    await page.locator('#query').fill('stratejik kimlik');
    await page.waitForFunction(()=>[...document.querySelectorAll('#results a')].some(a=>a.getAttribute('href').startsWith('#arşiv/')));
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog[open]').count(),0);
    await page.goto(base+'#ar%C5%9Fiv/4/11');
    await wait(page,'#src-4-11[open]');
    await page.reload();
    await wait(page,'#src-4-11[open]');
    for (const [id,count] of [[1,9],[2,9],[3,10],[4,15],[5,12]]) {
      await page.goto(base+'#arşiv/'+id);
      await page.waitForFunction(({id,count})=>document.querySelectorAll('[id^="src-'+id+'-"]').length===count,{id,count});
    }
    for (const route of ['felsefe','kitle','kimlik','bilgi','medya','kararlar','avlu/bulusmalar']) {
      await page.goto(base+'#'+route);
      await page.waitForFunction(expected=>document.body.dataset.page===expected&&!!document.querySelector('.legacy-page h1'),route.split('/')[0]);
      await assertWidth(page,route);
    }
    await page.goto(base+'#dosyalar/su');
    await wait(page,'.network');
    assert.equal(await page.locator('.network-core strong').innerText(),'Su');
    await page.locator('[data-node="2"]').click();
    assert.match(await page.locator('.network-detail').innerText(),/Anadolu’nun su medeniyeti/);
    await page.locator('.editorial-tabs a[href="#dosyalar/sehir"]').click();
    await page.waitForFunction(()=>document.querySelector('.network')?.dataset.topic==='sehir');
    await page.locator('[data-node="2"]').press('Enter');
    assert.match(await page.locator('.network-detail').innerText(),/Şehirler tarihî ve kültürel kimliklerini/);
    await page.goto(base+'#dosyalar/ai');
    await page.waitForURL(base+'#dosyalar/sehir');
    await wait(page,'.theme-notice');
    await page.goto(base+'#sahne/youtube/miras');
    await wait(page,'#mediaRoom');
    assert.equal(await page.locator('#mediaRoom').inputValue(),'miras');
    assert.equal(await page.locator('#planned article').count(),3);
    assert.match(await page.locator('#published').innerText(),/henüz doğrulanmış yayın yok/);
    assert.equal(await page.locator('iframe').count(),0);
    await page.locator('#mediaSearch').fill('zznotfound');
    assert.match(await page.locator('#planned').innerText(),/bulunamadı/);
    await page.goto(base+'#sahne/instagram');
    await wait(page,'#mediaFormat');
    await page.locator('#mediaFormat').selectOption('reels');
    assert.equal(await page.locator('#planned article').count(),1);
    assert.match(await page.locator('#planned').innerText(),/Reels/);
    await page.close();
    results.push('Masaüstü: kaydırma kamerası, kapı (kaydırma ve tıklama), parallax ve sürükleme yönü, 8 oda, geri/ileri, program ve kaynak bağlantılarında yenileme, 5 atlas ve 55 kaynak sayfası, önceki rotalar, arama, filtreler, bilgi ağı, medya');
    const isolated=await chromium.launch({channel:'chrome',args:['--disable-webgl','--disable-webgl2']});
    const lite=await isolated.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
    await watch(lite,'reduced and no webgl');
    await lite.goto(base);
    await wait(lite,'.journey');
    assert.equal(await lite.locator('html').getAttribute('data-quality'),'lite');
    await lite.waitForFunction(()=>document.querySelector('.journey-art img').currentSrc.endsWith('journey-640.webp'));
    assert.equal(await lite.evaluate(()=>!!document.createElement('canvas').getContext('webgl')),false);
    await lite.locator('#esik').evaluate(el=>el.scrollIntoView());
    assert.equal(await lite.locator('.portal').isVisible(),false);
    await lite.locator('#openDoor').click();
    await lite.waitForFunction(()=>location.hash==='#avlu');
    await wait(lite,'.courtyard-doors a');
    await assertWidth(lite,'lite');
    await isolated.close();
    results.push('Mobil Lite: prefers-reduced-motion, WebGL kapalı, kapı ve odalara erişim');
    assert.deepEqual(errors,[]);
    results.push('Yakalanan konsol, ağ ve JavaScript hatası: 0');
  } finally { await browser.close(); fs.writeFileSync(path.join(output,'browser-results.json'),JSON.stringify({results,errors},null,2)); }
  console.log(results.join('\n'));
}
main().catch(error=>{console.error(error);process.exitCode=1});
