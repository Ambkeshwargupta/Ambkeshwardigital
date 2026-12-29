import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

const root=process.cwd();
const baseURL='http://127.0.0.1:4173/Ambkeshwardigital/';
const outputDirectory=root+'/artifacts/qa';
const viewports=[[360,800],[390,844],[688,900],[768,900],[1033,900],[1280,800],[1440,900],[1920,1080]];
const results={viewports:[],keyboard:{},caseStudy:{},reducedMotion:{},about:{},assets:{}};
await mkdir(outputDirectory,{recursive:true});
const viteEntry=root+'/node_modules/vite/bin/vite.js';
const server=spawn(process.execPath,[viteEntry,'preview','--host','127.0.0.1','--port','4173','--strictPort'],{cwd:root,stdio:['ignore','pipe','pipe']});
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
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
  await waitForServer();
  for(const [width,height] of viewports){
    const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:width<=390?2:1,isMobile:width<=390,hasTouch:width<=390,reducedMotion:'no-preference'});
    const page=await context.newPage();
    page.setDefaultTimeout(12000);
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(baseURL,{waitUntil:'domcontentloaded',timeout:60000});
    await page.locator('.hero h1').waitFor({state:'visible'});
    if(width>760)await page.locator('.hero-carousel').hover();
    await page.evaluate(()=>Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,2500))]));
    await page.evaluate(()=>{for(const img of document.images)img.loading='eager';});
    await page.waitForFunction(()=>[...document.images].every(img=>img.complete&&img.naturalWidth>0),{timeout:20000}).catch(()=>{});
    const layout=await page.evaluate(()=>({
      viewport:window.innerWidth,
      viewportHeight:window.innerHeight,
      documentWidth:document.documentElement.scrollWidth,
      bodyWidth:document.body.scrollWidth,
      heroVisible:Boolean(document.querySelector('.hero h1')?.getBoundingClientRect().width),
      heroCarouselCount:document.querySelectorAll('.hero-carousel').length,
      heroMainFrames:document.querySelectorAll('.hero-slide-frame').length,
      heroSlides:document.querySelectorAll('.hero-carousel-dots button').length,
      heroSidePreviews:[...document.querySelectorAll('.hero-slide-preview')].filter(el=>getComputedStyle(el).display!=='none').length,
      portraitStageRatio:(document.querySelector('.hero-slide-frame')?.getBoundingClientRect().width||0)/Math.max(1,document.querySelector('.hero-carousel')?.getBoundingClientRect().width||0),
      heroEnergyRings:document.querySelectorAll('.hero-energy-ring').length,
      heroEnergyStreaks:document.querySelectorAll('.hero-energy-streak').length,
      heroEnergyCore:Boolean(document.querySelector('.hero-energy-core')),
      heroEnergyParticles:Boolean(document.querySelector('.hero-energy-particles')),
      heroNebulaGradient:getComputedStyle(document.querySelector('.hero-atmosphere'),'::before').backgroundImage,
      heroBeamGradient:getComputedStyle(document.querySelector('.hero-atmosphere'),'::after').backgroundImage,
      heroAtmosphereInsideStage:Boolean(document.querySelector('.hero-atmosphere')?.closest('.hero-carousel')),
      heroAtmosphereCanvasCount:document.querySelectorAll('.hero-carousel .hero-atmosphere-canvas').length,
      heroRibbonFallbackVisible:getComputedStyle(document.querySelector('.hero-ribbon-fallback')||document.body).display==='block',
      heroInitialPortrait:document.querySelector('.hero-slide-image')?.getAttribute('src')||'',
      sections:['#work','#products','#capabilities','#approach','#experience','#campus','#about','#toolkit','#now','#archive','#credentials','#testimonials','#strategy','#creative','#contact'].map(id=>({id,count:document.querySelectorAll(id).length})),
      missingImages:[...document.images].filter(img=>!img.complete||img.naturalWidth===0).map(img=>img.currentSrc||img.src),
      responsivePictureCount:document.querySelectorAll('picture.responsive-media').length,
      responsiveWebpSources:[...document.querySelectorAll('picture.responsive-media source[type="image/webp"]')].filter(source=>source.srcset.includes('-w')).length,
      responsiveImagesUsingWebp:[...document.images].filter(img=>img.currentSrc.includes('-w')&&img.currentSrc.endsWith('.webp')).length,
      projectCount:document.querySelectorAll('.project-card').length,
      projectGridColumns:getComputedStyle(document.querySelector('.work-section .project-grid')||document.body).gridTemplateColumns.split(' ').filter(Boolean).length,
      firstProjectCardWidth:Math.round(document.querySelector('.work-section .project-card')?.offsetWidth||0),
      projectCardGridColumns:getComputedStyle(document.querySelector('.work-section .project-card')||document.body).gridTemplateColumns.split(' ').filter(Boolean).length,
      projectPhones:document.querySelectorAll('.project-device').length,
      projectProfileImages:document.querySelectorAll('.project-device-screen img').length,
      instagramProfileLinks:document.querySelectorAll('.project-instagram-link').length,
      profileScreenshotFit:getComputedStyle(document.querySelector('.project-device-screen img')||document.body).objectFit,
      profilePhoneAspect:getComputedStyle(document.querySelector('.project-device')||document.body).aspectRatio,
      productCount:document.querySelectorAll('.product-card').length,
      companyProductCards:document.querySelectorAll('.product-group-company .product-card').length,
      portfolioProjectCards:document.querySelectorAll('.product-group-portfolio .product-card').length,
      companyOwnershipLabels:document.querySelectorAll('.product-group-company .product-contribution-tag').length,
      productRoleNote:document.querySelector('.product-role-note')?.textContent||'',
      allcognixExperience:[...document.querySelectorAll('.experience-detail h3')].some(el=>el.textContent.trim()==='Allcognix'),
      productPreviews:document.querySelectorAll('.product-preview').length,
      productHomeLinks:document.querySelectorAll('.product-open-link').length,
      productPreviewLinks:document.querySelectorAll('.product-preview-link').length,
      documentRows:document.querySelectorAll('.document-row').length,
      documentThumbnails:document.querySelectorAll('.document-thumb img').length,
      documentThumbnailLabels:document.querySelectorAll('.document-thumb-label').length,
      documentOriginalLinks:document.querySelectorAll('.document-row[href]').length,
      uniqueDocumentThumbnailSources:new Set([...document.querySelectorAll('.document-thumb img')].map(img=>img.currentSrc||img.src)).size,
      documentThumbnailFit:getComputedStyle(document.querySelector('.document-thumb img')||document.body).objectFit,
      toolkitNodes:document.querySelectorAll('.constellation-node').length,
      toolkitActiveNode:document.querySelector('.constellation-node.is-active')?.textContent.trim()||'',
      toolkitDetail:document.querySelector('.constellation-detail h3')?.textContent.trim()||'',
      approachCards:document.querySelectorAll('.approach-card').length,
      approachVisuals:document.querySelectorAll('.approach-visual svg').length,
      credentials:document.querySelectorAll('.credential-card').length,
      experienceBrands:document.querySelectorAll('.experience-brand-lockup').length,
      experienceBrandVisuals:document.querySelectorAll('.experience-brand-lockup img,.experience-brand-lockup .experience-brand-wordmark').length,
      certificationItems:document.querySelectorAll('.learning-card').length,
      credentialLearningNotes:document.querySelectorAll('.learning-card-takeaway p').length,
      certificationGroups:document.querySelectorAll('.learning-provider-group').length,
      credentialThumbnails:document.querySelectorAll('.learning-card-visual').length,
      officialBadgeImages:document.querySelectorAll('.learning-badge-image').length,
      courseRecordPanels:document.querySelectorAll('.learning-badge-fallback:not([style*="display: none"])').length,
      issuerBadgeLinks:document.querySelectorAll('.learning-card-foot-actions a').length,
      badgeImageFit:getComputedStyle(document.querySelector('.learning-badge-image')||document.body).objectFit,
      badgeImageAltCount:[...document.querySelectorAll('.learning-badge-image')].filter(img=>Boolean(img.alt)).length,
      credentialVisualNotes:document.querySelectorAll('.learning-visual-note').length,
      providerEvidenceButtons:document.querySelectorAll('.learning-provider-action button').length,
      mongodbLearningCards:document.querySelectorAll('.learning-provider-1 .learning-card').length,
      googleCloudLearningCards:document.querySelectorAll('.learning-provider-2 .learning-card').length,
      legacyScreenshotCrops:document.querySelectorAll('.learning-evidence-crop').length,
      providerLayoutColumns:getComputedStyle(document.querySelector('.learning-grid'))?.gridTemplateColumns.split(' ').length||0,
      providerGroupColumns:getComputedStyle(document.querySelector('.certification-groups'))?.gridTemplateColumns.split(' ').length||0,
      learningCardDisplay:getComputedStyle(document.querySelector('.learning-card')||document.body).display,
      learningCardCopyWidth:Math.round(document.querySelector('.learning-card-copy')?.getBoundingClientRect().width||0),
      learningCardVisualWidth:Math.round(document.querySelector('.learning-card-visual')?.getBoundingClientRect().width||0),
      approachCopyRight:document.querySelector('.approach-intro>p')?.getBoundingClientRect().right??0,
      campusPrograms:document.querySelectorAll('.campus-card').length,
      nowProjectCards:document.querySelectorAll('.now-project-card').length,
      nowLearningLanes:document.querySelectorAll('.now-lane').length,
      nowGithubPanel:document.querySelectorAll('.now-github-panel').length,
      campusProofs:document.querySelectorAll('.campus-proof-image .campus-email-preview').length,
      orientationProof:document.querySelectorAll('.campus-extra-image .campus-email-preview').length,
      campusOrientation:document.querySelectorAll('.campus-extra').length,
      campusEmailVariants:[...document.querySelectorAll('.campus-proof-image .campus-email-preview')].map(el=>[...el.classList].find(name=>name.startsWith('campus-email-'))||'').length,
      heroAtmosphereCanvasCount:document.querySelectorAll('.hero-atmosphere-canvas').length,
      projectReelTrackDisplay:getComputedStyle(document.querySelector('.project-reel-viewport .project-grid')||document.querySelector('.project-grid')||document.body).display,
      projectReelPinned:Boolean(document.querySelector('[data-project-reel]')?.parentElement?.classList.contains('pin-spacer')),
      heroCanvasWidth:document.querySelector('.hero-atmosphere-canvas')?.width||0,
      heroCanvasHeight:document.querySelector('.hero-atmosphere-canvas')?.height||0,
      lightTextContrast:(()=>{
        const ratio=(foreground,background)=>{
          const channel=value=>{const v=value/255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
          const luminance=color=>{const values=color.match(/\d+(?:\.\d+)?/g)?.map(Number)||[0,0,0];return .2126*channel(values[0])+.7152*channel(values[1])+.0722*channel(values[2]);};
          const a=luminance(foreground),b=luminance(background),high=Math.max(a,b),low=Math.min(a,b);
          return Number(((high+.05)/(low+.05)).toFixed(2));
        };
        const samples=[
          ['intro','.intro-bottom p','rgb(255, 255, 255)'],
          ['product','.product-card-copy > p','rgb(255, 255, 255)'],
          ['capability','.capability-card p','rgb(248, 250, 252)'],
          ['experience','.experience-intro > p','rgb(238, 243, 248)'],
          ['about','.about-copy p','rgb(255, 255, 255)'],
          ['archive','.document-copy p','rgb(248, 250, 252)'],
          ['strategy','.strategy-row p','rgb(255, 255, 255)'],
          ['creative','.creative-section .section-heading > p','rgb(241, 245, 249)'],
          ['contact','.contact-heading > p','rgb(248, 250, 252)']
        ];
        return samples.map(([name,selector,bg])=>{
          const element=document.querySelector(selector);
          return {name,ratio:element?ratio(getComputedStyle(element).color,bg):null};
        });
      })(),
      canvasCount:document.querySelectorAll('canvas:not(.hero-atmosphere-canvas)').length
    }));
    assert.ok(layout.documentWidth<=width+1,width+'px viewport has horizontal overflow: '+layout.documentWidth);
    assert.ok(layout.heroVisible,width+'px hero heading is not visible');
    assert.equal(layout.heroCarouselCount,1,width+'px hero highlights carousel is missing.');
    assert.equal(layout.heroMainFrames,1,width+'px hero highlight frame is missing.');
    assert.equal(layout.heroSlides,7,width+'px hero highlight navigation is incomplete.');
    assert.equal(layout.heroSidePreviews,width<=760?1:2,width+'px responsive supporting project previews are incorrect.');
    if(width>1100)assert.ok(layout.portraitStageRatio>=.38&&layout.portraitStageRatio<=.44,width+'px portrait frame is outside its intended stage proportion: '+layout.portraitStageRatio.toFixed(3));
    assert.equal(layout.heroEnergyRings,0,width+'px generic orbital rings should stay out of the bespoke hero composition.');
    assert.equal(layout.heroEnergyStreaks,0,width+'px generic energy streaks should stay out of the bespoke hero composition.');
    assert.ok(!layout.heroEnergyCore&&!layout.heroEnergyParticles,width+'px generic energy decorations should stay out of the bespoke hero composition.');
    assert.ok(layout.heroNebulaGradient.includes('radial-gradient'),width+'px controlled local stage illumination is missing.');
    assert.ok(layout.heroBeamGradient.includes('radial-gradient'),width+'px restrained stage lighting layer is missing.');
    assert.ok(layout.heroAtmosphereInsideStage&&layout.heroAtmosphereCanvasCount===1,width+'px WebGL sculpture is not bounded to the showcase stage.');
    assert.equal(layout.heroRibbonFallbackVisible,width<=760,width+'px static ribbon fallback visibility is incorrect.');
    assert.ok(layout.heroInitialPortrait?.includes('ambkeshwar-portrait.webp'),width+'px supplied portrait is not the opening hero image.');
    assert.ok(layout.sections.every(section=>section.count===1),width+'px required sections are duplicated or missing');
    assert.equal(layout.nowProjectCards,2,width+'px Now & Next project cards are missing.');
    assert.equal(layout.nowLearningLanes,3,width+'px Now & Next learning/community lanes are incomplete.');
    assert.equal(layout.nowGithubPanel,1,width+'px public GitHub repository panel is missing.');
    assert.equal(layout.projectCount,7,width+'px selected projects are missing.');
    assert.equal(layout.projectGridColumns,width>1240?2:1,width+'px selected work grid column count is incorrect.');
    assert.ok(layout.firstProjectCardWidth>(width>1240?450:width>580?500:250),width+'px project cards are still compressed: '+layout.firstProjectCardWidth+'px.');
    assert.equal(layout.projectCardGridColumns,width<=580?1:2,width+'px project image/copy split is incorrect.');
    assert.equal(layout.projectPhones,7,width+'px original Instagram profile device previews are missing.');
    assert.equal(layout.projectProfileImages,7,width+'px complete Instagram profile screenshots are missing.');
    const contourAsset=await page.evaluate(async()=>{
      const background=getComputedStyle(document.querySelector('.hero-contours')).backgroundImage;
      const url=background.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
      if(!url)return {url:null,ok:false};
      const response=await fetch(url);
      return {url,ok:response.ok,contentType:response.headers.get('content-type')};
    });
    assert.ok(contourAsset.ok&&contourAsset.contentType?.includes('image/svg+xml'),width+'px contour SVG failed to load: '+JSON.stringify(contourAsset));
    results.assets.contourLines=contourAsset;
    assert.equal(layout.instagramProfileLinks,7,width+'px direct Instagram profile links are missing.');
    assert.equal(layout.profileScreenshotFit,'contain',width+'px profile screenshot is cropped instead of fully visible.');
    assert.equal(layout.productCount,6,width+'px product projects are missing.');
    assert.equal(layout.companyProductCards,2,width+'px Allcognix products must be grouped separately.');
    assert.equal(layout.portfolioProjectCards,4,width+'px portfolio prototypes must be grouped separately.');
    assert.equal(layout.companyOwnershipLabels,2,width+'px Allcognix product ownership labels are missing.');
    assert.ok(layout.productRoleNote.toLowerCase().includes('sales & marketing intern')&&layout.productRoleNote.toLowerCase().includes('omnimedia subscriptions'),width+'px product marketing role note is missing or inaccurate.');
    assert.ok(layout.allcognixExperience,width+'px Allcognix Sales & Marketing experience is missing.');
    assert.equal(layout.productPreviews,6,width+'px product homepage previews are missing.');
    assert.equal(layout.productHomeLinks,6,width+'px direct project homepage links are missing.');
    assert.equal(layout.productPreviewLinks,6,width+'px clickable homepage previews are missing.');
    assert.equal(layout.documentRows,6,width+'px archive documents are missing.');
    assert.equal(layout.documentThumbnails,6,width+'px editorial archive thumbnails are missing.');
    assert.equal(layout.documentThumbnailLabels,6,width+'px editorial preview labels are missing.');
    assert.equal(layout.documentOriginalLinks,6,width+'px original document links are missing.');
    assert.equal(layout.uniqueDocumentThumbnailSources,6,width+'px archive entries do not have distinct images.');
    assert.equal(layout.documentThumbnailFit,'cover',width+'px archive photos are not filling their preview frames.');
    assert.equal(layout.toolkitNodes,7,width+'px interactive skill constellation is incomplete.');
    assert.ok(layout.toolkitActiveNode&&layout.toolkitDetail,width+'px skill constellation has no active detail.');
    const seoNode=page.locator('.constellation-node').filter({hasText:'SEO'});
    await seoNode.scrollIntoViewIfNeeded();
    await seoNode.click();
    assert.equal(await page.locator('.constellation-detail h3').textContent(),'SEO',width+'px skill node did not update its detail panel.');
    await page.evaluate(()=>window.scrollTo(0,0));
    assert.equal(layout.approachCards,4,width+'px approach steps are missing.');
    assert.equal(layout.approachVisuals,4,width+'px illustrated approach visuals are missing.');
    assert.equal(layout.credentials,3,width+'px professional appointment records are missing.');
    assert.equal(layout.experienceBrands,7,width+'px experience brand panels are missing.');
    assert.equal(layout.experienceBrandVisuals,7,width+'px experience brand logos or wordmarks are missing.');
    assert.equal(layout.certificationItems,18,width+'px individual learning records are missing.');
    assert.equal(layout.credentialLearningNotes,18,width+'px learning takeaways are missing.');
    assert.equal(layout.certificationGroups,2,width+'px provider groups are missing.');
    assert.equal(layout.credentialThumbnails,18,width+'px credential image panels are missing.');
    assert.equal(layout.officialBadgeImages,15,width+'px exact issuer badge images are missing.');
    assert.equal(layout.courseRecordPanels,3,width+'px clearly labelled non-image course records are missing.');
    assert.equal(layout.issuerBadgeLinks,18,width+'px direct issuer/course links are missing.');
    assert.equal(layout.badgeImageFit,'contain',width+'px issuer badge artwork is cropped or stretched.');
    assert.equal(layout.badgeImageAltCount,15,width+'px issuer badge images need accessible descriptions.');
    assert.equal(layout.credentialVisualNotes,2,width+'px credential artwork disclosure notes are missing.');
    assert.equal(layout.providerEvidenceButtons,2,width+'px original provider evidence controls are missing.');
    assert.equal(layout.mongodbLearningCards,8,width+'px MongoDB records are missing.');
    assert.equal(layout.googleCloudLearningCards,10,width+'px Google Cloud records are missing.');
    assert.equal(layout.legacyScreenshotCrops,0,width+'px still uses repeated full-page screenshot crops.');
    assert.equal(layout.providerGroupColumns,1,width+'px learning providers must stack vertically.');
    assert.equal(layout.learningCardDisplay,'flex',width+'px credential cards are not using the intended image-over-copy layout.');
    assert.ok(layout.learningCardCopyWidth>160,width+'px learning card text area is too narrow: '+layout.learningCardCopyWidth);
    assert.equal(layout.providerLayoutColumns,width<=580?1:width<=1100?2:width<=1360?3:4,width+'px credential grid columns are incorrect.');
    assert.ok(layout.approachCopyRight<=width-12,width+'px approach copy is clipped at the right edge: '+layout.approachCopyRight);
    assert.equal(layout.campusPrograms,4,width+'px campus selection cards are missing.');
    assert.equal(layout.campusProofs,4,width+'px crisp campus email previews are missing.');
    assert.equal(layout.orientationProof,1,width+'px crisp Careers360 selection preview is missing.');
    assert.equal(layout.campusOrientation,1,width+'px Careers360 selection explanation is missing.');
    assert.equal(layout.campusEmailVariants,4,width+'px campus email preview variants are missing.');
    assert.deepEqual(layout.missingImages,[],width+'px has missing portfolio images.');
    assert.ok(layout.responsivePictureCount>=12,width+'px responsive media wrappers are missing: '+layout.responsivePictureCount);
    assert.equal(layout.responsiveWebpSources,layout.responsivePictureCount,width+'px some images do not have responsive WebP sources.');
    assert.ok(layout.responsiveImagesUsingWebp>=1,width+'px browser is not selecting any optimised WebP media.');
    assert.equal(layout.canvasCount,0,'Portfolio should not load an unapproved canvas.');
    assert.equal(layout.heroAtmosphereCanvasCount,1,width+'px interactive hero atmosphere is missing.');
    assert.equal(layout.projectReelTrackDisplay,'grid',width+'px work gallery should remain in native grid flow.');
    assert.equal(layout.projectReelPinned,false,width+'px work gallery unexpectedly pins the page.');
    if(width>=1100){assert.ok(layout.heroCanvasWidth<=1100&&layout.heroCanvasHeight<=660,width+'px hero shader is rendering above its capped resolution.');}
    assert.ok(layout.lightTextContrast.every(sample=>sample.ratio!==null&&sample.ratio>=4.5),width+'px light-surface text contrast is below WCAG AA: '+JSON.stringify(layout.lightTextContrast));
    assert.deepEqual(errors,[],width+'px JavaScript errors: '+errors.join('; '));
    await page.screenshot({path:outputDirectory+'/viewport-'+width+'.png',fullPage:false,animations:'disabled'});
    results.viewports.push(layout);
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1280,height:900}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    const dots=page.locator('.hero-carousel-dots button');
    assert.equal(await dots.count(),7,'Hero highlight carousel should contain seven slides.');
    await page.waitForFunction(()=>document.querySelector('.hero-slide-image')?.naturalWidth>0);
    const first=await page.evaluate(()=>({
      src:document.querySelector('.hero-slide-image')?.getAttribute('src')||'',
      title:document.querySelector('.hero-carousel-caption h3')?.textContent||''
    }));
    assert.ok(first.src.includes('ambkeshwar-portrait.webp')&&first.title==='Ambkeshwar Gupta','The supplied portrait should be the opening slide.');
    await dots.nth(1).click();
    await page.waitForFunction(()=>document.querySelector('.hero-slide-image')?.getAttribute('src')?.includes('dheeraj-jewellers-profile.jpg')&&document.querySelector('.hero-slide-image')?.naturalWidth>0);
    const second=await page.locator('.hero-carousel-caption h3').textContent();
    assert.equal(second,'Dheeraj Jewellers','Hero dot navigation did not show the selected brand highlight.');
    await page.locator('.hero-slide-preview-next').click();
    await page.waitForFunction(()=>document.querySelector('.hero-slide-image')?.getAttribute('src')?.includes('rama-cloth-store-profile.jpg'));
    const third=await page.locator('.hero-carousel-caption h3').textContent();
    assert.equal(third,'Rama Cloth Store','Next-highlight preview did not advance the carousel.');
    results.heroCarousel={slides:await dots.count(),firstTitle:first.title,secondTitle:second,thirdTitle:third,portraitSrc:first.src};
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1280,height:900}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('.learning-provider-1 .learning-provider-action button').click();
    const dialog=page.getByRole('dialog',{name:/MongoDB · Original LinkedIn learning record/i});
    await dialog.waitFor({state:'visible'});
    const state=await page.evaluate(()=>({
      heading:document.querySelector('.lightbox-caption h3')?.textContent||'',
      previewVisible:Boolean(document.querySelector('.lightbox-image .credential-proof-preview')),
      recordCount:document.querySelectorAll('.lightbox-image .credential-proof-row').length,
      originalExpandable:Boolean(document.querySelector('.lightbox-image .credential-proof-original summary')),
      clearlyLabelled:document.querySelector('.lightbox-image .credential-proof-note')?.textContent.includes('NOT A LINKEDIN SCREENSHOT')||false
    }));
    assert.ok(state.heading.includes('MongoDB')&&state.previewVisible&&state.recordCount===8&&state.originalExpandable&&state.clearlyLabelled,'MongoDB readable credential reference preview failed.');
    await page.locator('.credential-proof-original summary').click();
    await page.waitForFunction(()=>document.querySelector('.credential-proof-original img')?.naturalWidth>0);
    const originalImageLoaded=await page.evaluate(()=>document.querySelector('.credential-proof-original img')?.naturalWidth>0);
    assert.ok(originalImageLoaded,'Unmodified original MongoDB LinkedIn screenshot could not be opened.');
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'detached'});
    results.credentialEvidence={...state,originalImageLoaded};
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('.menu-toggle').focus();
    await page.keyboard.press('Enter');
    const menu=page.locator('#mobile-navigation');
    await menu.waitFor({state:'visible'});
    await page.waitForFunction(()=>document.activeElement?.closest('#mobile-navigation')!==null);
    const focusedInside=await page.evaluate(()=>Boolean(document.activeElement?.closest('#mobile-navigation')));
    await page.keyboard.press('Shift+Tab');
    const wrappedFocusInside=await page.evaluate(()=>Boolean(document.activeElement?.closest('#mobile-navigation')));
    await page.keyboard.press('Escape');
    await menu.waitFor({state:'detached'});
    const focusReturned=await page.evaluate(()=>document.activeElement?.classList?.contains('menu-toggle')??false);
    assert.ok(focusedInside&&wrappedFocusInside&&focusReturned,'Mobile navigation keyboard focus management failed.');
    results.keyboard={focusedInside,wrappedFocusInside,focusReturned};
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('.project-visual').first().scrollIntoViewIfNeeded();
    await page.locator('.project-visual').first().click();
    const dialog=page.getByRole('dialog',{name:/Dheeraj Jewellers case study/i});
    await dialog.waitFor({state:'visible'});
    await page.waitForFunction(()=>Boolean(document.activeElement?.closest('.case-modal')));
    const state=await page.evaluate(()=>({
      bodyLocked:document.body.classList.contains('modal-open'),
      modalVisible:document.querySelector('.case-modal')?.getBoundingClientRect().width>0,
      hasContent:document.querySelector('.case-modal')?.scrollHeight>0,
      focusInside:Boolean(document.activeElement?.closest('.case-modal'))
    }));
    assert.ok(state.bodyLocked&&state.modalVisible&&state.hasContent&&state.focusInside,'Project case study modal failed to open accessibly.');
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'detached'});
    results.caseStudy=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    const state=await page.evaluate(()=>({
      preference:matchMedia('(prefers-reduced-motion: reduce)').matches,
      marqueeAnimation:getComputedStyle(document.querySelector('.marquee-track')).animationDuration,
      heroAtmosphere:document.querySelectorAll('.hero-atmosphere-canvas').length===1,
      ribbonFallback:getComputedStyle(document.querySelector('.hero-ribbon-fallback')).display==='block',
      canvasCount:document.querySelectorAll('canvas:not(.hero-atmosphere-canvas)').length
    }));
    assert.ok(state.preference,'Reduced-motion preference was not applied.');
    assert.ok(['1e-05s','0.00001s','0s'].includes(state.marqueeAnimation),'Reduced motion was not respected.');
    assert.equal(state.canvasCount,0);
    assert.ok(state.ribbonFallback,'Reduced-motion static ribbon fallback is missing.');
    results.reducedMotion=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1033,height:900}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('#about').scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>document.querySelector('.about-collage-frame img')?.naturalWidth>0);
    const state=await page.evaluate(()=>({
      columns:getComputedStyle(document.querySelector('.about-layout')).gridTemplateColumns.split(' ').length,
      visualLoaded:document.querySelector('.about-collage-frame img').naturalWidth>0,
      visualWidth:Math.round(document.querySelector('.about-collage-frame').getBoundingClientRect().width)
    }));
    assert.ok(state.columns===2&&state.visualLoaded&&state.visualWidth>=245,'Tablet About layout failed: '+JSON.stringify(state));
    results.about.tablet=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('#about').scrollIntoViewIfNeeded();
    const state=await page.evaluate(()=>({
      columns:getComputedStyle(document.querySelector('.about-layout')).gridTemplateColumns.split(' ').length,
      visualVisible:document.querySelector('.about-collage-frame').getBoundingClientRect().width>0,
      noOverflow:document.documentElement.scrollWidth<=window.innerWidth+1
    }));
    assert.ok(state.columns===1&&state.visualVisible&&state.noOverflow,'Mobile About layout failed: '+JSON.stringify(state));
    results.about.mobile=state;
    await context.close();
  }
  {
    const context=await browser.newContext({viewport:{width:1280,height:900}});
    const page=await context.newPage();
    await page.goto(baseURL,{waitUntil:'domcontentloaded'});
    await page.locator('.desktop-nav a[href$="/work"]').click();
    await page.waitForURL(url=>url.pathname.endsWith('/Ambkeshwardigital/work'));
    await page.locator('.work-section').waitFor({state:'visible'});
    assert.equal(await page.locator('.product-section').count(),0,'Work route should open as a dedicated page.');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('.work-section').waitFor({state:'visible'});
    await page.locator('.desktop-nav a[href$="/products"]').click();
    await page.waitForURL(url=>url.pathname.endsWith('/Ambkeshwardigital/products'));
    await page.locator('.product-section').waitFor({state:'visible'});
    assert.equal(await page.locator('.work-section').count(),0,'Products route should open as a dedicated page.');
    await page.locator('.desktop-nav a[href$="/now"]').click();
    await page.waitForURL(url=>url.pathname.endsWith('/Ambkeshwardigital/now'));
    await page.locator('.now-section').waitFor({state:'visible'});
    assert.equal(await page.locator('.now-project-card').count(),2,'Now route project cards are missing.');
    assert.equal(await page.locator('.work-section').count(),0,'Now route should open as a dedicated page.');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('.now-section').waitFor({state:'visible'});
    await page.goBack();
    await page.waitForURL(url=>url.pathname.endsWith('/Ambkeshwardigital/products'));
    await page.locator('.product-section').waitFor({state:'visible'});
    results.multiPageRoutes={
      workPath:'/Ambkeshwardigital/work',
      productsPath:'/Ambkeshwardigital/products',
      nowPath:'/Ambkeshwardigital/now',
      directRefresh:true,
      browserBack:true,
      isolatedPageContent:true
    };
    await context.close();
  }
  await writeFile(outputDirectory+'/qa-results.json',JSON.stringify(results,null,2));
  console.log(JSON.stringify(results,null,2));
}finally{await browser.close();server.kill('SIGTERM');}
