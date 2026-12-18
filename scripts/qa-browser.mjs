import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const root=process.cwd();
const baseURL='http://127.0.0.1:4173/Ambkeshwardigital/';
const outputDirectory=root+'/artifacts/qa';
const widths=[360,390,688,768,1033,1280,1920];
const results={viewports:[],keyboard:{},dialog:{},reducedMotion:{},visualMode:{},slow4G:{}};
await mkdir(outputDirectory,{recursive:true});
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'],{cwd:root,stdio:['ignore','pipe','pipe']});
let serverOutput='';
server.stdout.on('data',chunk=>{serverOutput+=chunk.toString();});
server.stderr.on('data',chunk=>{serverOutput+=chunk.toString();});
async function waitForServer(){
  const start=Date.now();
  while(Date.now()-start<30000){
    try{const response=await fetch(baseURL);if(response.ok)return;}catch{}
    await new Promise(resolve=>setTimeout(resolve,300));
  }
  throw new Error('Vite preview did not become ready. Output:\n'+serverOutput);
}
const browser=await chromium.launch({headless:true,args:['--disable-dev-shm-usage','--no-sandbox']});
try{
  await waitForServer();
  for(const width of widths){
    const context=await browser.newContext({viewport:{width,height:900},deviceScaleFactor:width<=390?2:1,isMobile:width<=390,hasTouch:width<=390,reducedMotion:'no-preference'});
    const page=await context.newPage();
    page.setDefaultTimeout(10000);
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(baseURL,{waitUntil:'domcontentloaded',timeout:60000});
    await page.locator('.hero h1').waitFor({state:'visible'});
    await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2500))]));
    await page.waitForTimeout(350);
    const layout=await page.evaluate(()=>({
      viewport:window.innerWidth,
      documentWidth:document.documentElement.scrollWidth,
      bodyWidth:document.body.scrollWidth,
      heroVisible:Boolean(document.querySelector('.hero h1')?.getBoundingClientRect().width),
      sections:['#work','#services','#process','#experience','#about','#skills','#archive','#credentials','#testimonials','#strategy','#creative','#notes','#contact'].map(id=>({id,count:document.querySelectorAll(id).length})),
      eagerImagesMissing:[...document.images].filter(img=>img.loading!=='lazy'&&(!img.complete||img.naturalWidth===0)).map(img=>img.currentSrc||img.src),
      canvasCount:document.querySelectorAll('canvas').length,
      initiativeCards:document.querySelectorAll('.initiative-row').length,
      projectInfoLayout:getComputedStyle(document.querySelector('.project-info')).display,
      titleInsideCard:(()=>{const title=document.querySelector('.project-info h3')?.getBoundingClientRect();const card=document.querySelector('.project-card')?.getBoundingClientRect();return Boolean(title&&card&&title.left>=card.left&&title.right<=card.right);})()
    }));
    assert.ok(layout.documentWidth<=width+1,width+'px viewport has horizontal overflow: '+layout.documentWidth);
    assert.equal(layout.initiativeCards,6,width+'px initiative cards are missing.');
    assert.equal(layout.projectInfoLayout,'flex',width+'px project metadata is not laid out in a row.');
    assert.ok(layout.titleInsideCard,width+'px project title overflowed its card.');
    assert.ok(layout.heroVisible,width+'px hero heading is not visible');
    assert.ok(layout.sections.every(section=>section.count===1),width+'px required sections are duplicated or missing');
    assert.deepEqual(layout.eagerImagesMissing,[],width+'px has a missing eager image');
    assert.equal(layout.canvasCount,0,'Editorial portfolio should not render a WebGL canvas.');
    assert.deepEqual(errors,[],width+'px JavaScript errors: '+errors.join('; '));
    await page.screenshot({path:outputDirectory+'/viewport-'+width+'.png',fullPage:false,animations:'disabled'});
    results.viewports.push({...layout,pageErrors:errors});
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('.menu-button').focus();
    await page.keyboard.press('Enter');
    const menu=page.locator('#site-navigation-dialog');
    await menu.waitFor({state:'visible'});
    await page.waitForFunction(()=>document.activeElement?.closest('#site-navigation-dialog')!==null);
    const focusedInside=await page.evaluate(()=>Boolean(document.activeElement?.closest('#site-navigation-dialog')));
    await page.keyboard.press('Shift+Tab');
    const wrappedFocusInside=await page.evaluate(()=>Boolean(document.activeElement?.closest('#site-navigation-dialog')));
    await page.keyboard.press('Escape');
    await menu.waitFor({state:'detached'});
    const focusReturned=await page.evaluate(()=>document.activeElement?.classList?.contains('menu-button')??false);
    assert.ok(focusedInside&&wrappedFocusInside&&focusReturned,'Mobile navigation keyboard focus management failed.');
    results.keyboard={focusedInside,wrappedFocusInside,focusReturned};
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    const firstCard=page.locator('.project-card-button').first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();
    const dialog=page.getByRole('dialog',{name:/Dheeraj Jewellers/i});
    await dialog.waitFor({state:'visible'});
    const state=await page.evaluate(()=>({
      bodyLocked:document.body.classList.contains('dialog-open'),
      scrollable:['auto','scroll'].includes(getComputedStyle(document.querySelector('.case-dialog')).overflowY),
      hasContent:document.querySelector('.case-dialog').scrollHeight>0
    }));
    assert.ok(state.bodyLocked&&state.scrollable&&state.hasContent,'Case dialog is not scrollable or background is not locked.');
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'detached'});
    results.dialog=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    const state=await page.evaluate(()=>({
      preference:matchMedia('(prefers-reduced-motion: reduce)').matches,
      heroAnimation:getComputedStyle(document.querySelector('.hero-scroll svg')).animationDuration,
      canvasCount:document.querySelectorAll('canvas').length
    }));
    assert.ok(state.preference,'Reduced-motion preference was not applied.');
    assert.ok(['1e-05s','0.00001s','0s'].includes(state.heroAnimation),'Reduced motion was not respected.');
    assert.equal(state.canvasCount,0);
    results.reducedMotion=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1280,height:900}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    results.visualMode=await page.evaluate(()=>({
      canvasCount:document.querySelectorAll('canvas').length,
      globalWorldCount:document.querySelectorAll('.global-world').length,
      editorialHero:Boolean(document.querySelector('.hero-content h1 em')),
      caseStudyCount:document.querySelectorAll('.project-image img').length,
      projectImageFit:getComputedStyle(document.querySelector('.project-image img')).objectFit
    }));
    assert.deepEqual(results.visualMode,{canvasCount:0,globalWorldCount:0,editorialHero:true,caseStudyCount:7,projectImageFit:'contain'});
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1033,height:900}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('#about').scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>document.querySelector('.about-photo-frame img')?.naturalWidth>0);
    const state=await page.evaluate(()=>{
      const main=document.querySelector('.about-main');
      const photo=document.querySelector('.about-photo-frame');
      const copy=document.querySelector('.about-copy');
      return {
        columns:getComputedStyle(main).gridTemplateColumns.split(' ').length,
        portraitLoaded:document.querySelector('.about-photo-frame img').naturalWidth>0,
        portraitWidth:Math.round(photo.getBoundingClientRect().width),
        copyWidth:Math.round(copy.getBoundingClientRect().width),
        skillPanels:document.querySelectorAll('.skill-panel').length,
        credentialCards:document.querySelectorAll('.credential-card').length
      };
    });
    assert.ok(state.columns===2&&state.portraitLoaded&&state.portraitWidth>250&&state.copyWidth>350,'Tablet About section lost its editorial two-column layout: '+JSON.stringify(state));
    assert.ok(state.skillPanels===4&&state.credentialCards===3,'Toolkit or credential sections are incomplete.');
    results.aboutLayout=state;
    await page.screenshot({path:outputDirectory+'/about-1033.png',fullPage:false,animations:'disabled'});
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('#about').scrollIntoViewIfNeeded();
    const state=await page.evaluate(()=>({
      columns:getComputedStyle(document.querySelector('.about-main')).gridTemplateColumns.split(' ').length,
      photoVisible:document.querySelector('.about-photo-frame').getBoundingClientRect().width>0,
      noOverflow:document.documentElement.scrollWidth<=window.innerWidth+1,
      skillPanels:document.querySelectorAll('.skill-panel').length,
      credentialCards:document.querySelectorAll('.credential-card').length
    }));
    assert.ok(state.columns===1&&state.photoVisible&&state.noOverflow,'Mobile About layout is broken: '+JSON.stringify(state));
    assert.ok(state.skillPanels===4&&state.credentialCards===3,'Mobile toolkit or credentials are missing.');
    results.aboutMobile=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
    const page=await context.newPage();
    await page.addInitScript(()=>{
      window.__labVitals={lcp:0,cls:0,longestEvent:0};
      try{
        new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__labVitals.lcp=entry.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
        new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__labVitals.cls+=entry.value;}).observe({type:'layout-shift',buffered:true});
        if(PerformanceObserver.supportedEntryTypes.includes('event'))new PerformanceObserver(list=>{for(const entry of list.getEntries())window.__labVitals.longestEvent=Math.max(window.__labVitals.longestEvent,entry.duration);}).observe({type:'event',buffered:true,durationThreshold:16});
      }catch{}
    });
    const cdp=await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:90000,connectionType:'cellular4g'});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    await page.goto(baseURL,{waitUntil:'domcontentloaded',timeout:60000});
    await page.locator('.hero h1').waitFor({state:'visible',timeout:20000});
    await page.waitForTimeout(3000);
    const vitals=await page.evaluate(()=>window.__labVitals);
    results.slow4G={network:'4G-like 1.6 Mbps down / 0.72 Mbps up / 150 ms RTT',cpuThrottle:'4x slowdown',labLCPms:Math.round(vitals.lcp),labCLS:Number(vitals.cls.toFixed(4)),longestObservedEventMs:Math.round(vitals.longestEvent)};
    await context.close();
  }
  await writeFile(outputDirectory+'/qa-results.json',JSON.stringify(results,null,2));
  console.log(JSON.stringify(results,null,2));
}finally{await browser.close();server.kill('SIGTERM');}
