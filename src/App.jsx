import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowUp, ArrowUpRight, Github, Instagram, Linkedin, Menu, MessageCircle, Plus, X } from 'lucide-react';
import { MOTION, EASE } from './motion.js';

gsap.registerPlugin(ScrollTrigger);
const SilkScene = lazy(() => import('./SilkScene.jsx'));
const media = file => import.meta.env.BASE_URL + 'media/' + file;
const mediaSrcSet = (file,format) => {
  const extension = file.lastIndexOf('.');
  const stem = extension >= 0 ? file.slice(0,extension) : file;
  return [360,640].map(width => import.meta.env.BASE_URL + 'media/' + stem + '-' + width + '.' + format + ' ' + width + 'w').join(', ');
};
const whatsapp = 'https://wa.me/918109669064?text=Hi%20Ambkeshwar%2C%20I%27d%20like%20to%20discuss%20a%20project.';
const contactApi = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

const cases = [
  {id:'01',name:'Dheeraj Jewellers',kind:'JEWELLERY / REWA',city:'REWA, MADHYA PRADESH',image:'dheeraj-jewellers.jpg',alt:'Archived Instagram profile capture for Dheeraj Jewellers, Rewa',instagram:'https://www.instagram.com/dheerajjewellersrewa/',intro:'Making a local jeweller easier to discover — and easier to trust.',problem:'The business needed a more consistent social presence that could answer everyday jewellery questions, show the work clearly and stay visible to local buyers.',work:['Gold and silver rate-led posts to give people a reason to return.','Educational reels that make product knowledge easier to understand.','Product showcases built around detail, trust and local relevance.']},
  {id:'02',name:'Priya Makeover',kind:'BEAUTY / JAWA',city:'JAWA, MADHYA PRADESH',image:'priya-makeover.jpg',alt:'Archived Instagram profile capture for Priya Makeover, Jawa',instagram:'https://www.instagram.com/priya_makerover_jawa/',intro:'Turning makeup work into a visible, recognisable beauty brand.',problem:'A skilled makeup artist needed to communicate her bridal work, build authority as an educator and give potential clients a clearer view of the studio.',work:['Bridal transformation reels and finished-look showcases.','Mehendi and occasion-led content with a strong visual point of view.','YouTube cross-posting to give useful content another route to discovery.']},
  {id:'03',name:'Rama Cloth Store',kind:'FASHION / RETAIL',city:'JAWA, MADHYA PRADESH',image:'rama-cloth-store.jpg',alt:'Archived Instagram profile capture for Rama Cloth Store, Jawa',instagram:'https://www.instagram.com/rama_cloth_store_jawa/',intro:'Giving a neighbourhood clothing store a stronger digital shop window.',problem:'The store had limited online visibility in a competitive local market. Product variety and in-store appeal needed to translate into content that people could act on.',work:['Saree and collection reels shaped around what customers want to see.','Price-reveal formats that make product discovery direct.','Walk-in calls to action that connect the feed with the physical store.']},
  {id:'04',name:'VK Jewellers',kind:'JEWELLERY / REWA',city:'REWA, MADHYA PRADESH',image:'vk-jewellers.jpg',alt:'Archived Instagram profile capture for VK Jewellers, Rewa',instagram:'https://www.instagram.com/vkjewellersrewa/',intro:'Making craftsmanship, customer confidence and product knowledge visible.',problem:'A premium jeweller needed to communicate trust and product expertise in a category where customers look for clarity before they enquire.',work:['Customer-review highlights to make social proof easier to find.','Product showcase reels focused on diamond, gold and gemstone details.','Education-led posts that give customers more context before a visit.']}
];

const services = [
  {n:'01',title:'Social media strategy',detail:'A clear point of view, a useful content rhythm and a page that gives people a reason to stay.'},
  {n:'02',title:'Content & short-form video',detail:'Reels, product stories and edits shaped for how people actually watch and discover.'},
  {n:'03',title:'Brand presence & design',detail:'A more recognisable visual language across posts, campaigns and everyday touchpoints.'},
  {n:'04',title:'Campaigns & organic growth',detail:'Practical campaigns, sharper calls to action and learning from what the audience does.'}
];
const steps = [
  ['01','Listen','Understand the business, customers, offer and local context before making anything.'],
  ['02','Position','Find the message, content themes and visual direction worth repeating.'],
  ['03','Create','Produce the content, publish with intent and make the next action clear.'],
  ['04','Learn','Review the response, keep what works and improve what does not.']
];

function Preloader({onComplete}) {
  const node = useRef(null);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paths = node.current ? node.current.querySelectorAll('path') : [];
    const tl = gsap.timeline({onComplete});
    tl.fromTo(paths,{strokeDashoffset:230,opacity:.4},{strokeDashoffset:0,opacity:1,duration:reduced?MOTION.duration.instant:MOTION.duration.preloaderDraw,stagger:reduced?0:MOTION.stagger.tight,ease:EASE.inOut})
      .fromTo('.loader-caption',{autoAlpha:0,y:7},{autoAlpha:1,y:0,duration:reduced?MOTION.duration.instant:MOTION.duration.quick,ease:EASE.out},'-=.12')
      .to(node.current,{yPercent:-101,duration:reduced?MOTION.duration.instant:MOTION.duration.preloaderExit,ease:EASE.inOut},'+=.12');
    return () => tl.kill();
  },[onComplete]);
  return <div className="preloader" ref={node} role="status" aria-label="Loading Ambkeshwar Digital">
    <svg className="loader-monogram" viewBox="0 0 190 112" aria-hidden="true"><path d="M12 91 L55 16 L98 91 M31 59 H79"/><path d="M172 38 C163 22 149 16 133 18 C108 20 94 38 94 59 C94 81 110 96 133 96 C148 96 160 90 168 80 V61 H139"/></svg>
    <span className="loader-caption">AMBKESHWAR DIGITAL <i>—</i> REWA, INDIA</span>
  </div>;
}

function BrandMark() {
  return <a className="brand-mark" href="#top" aria-label="Ambkeshwar Digital home"><svg className="brand-monogram" viewBox="0 0 190 112" aria-hidden="true"><path d="M12 91 L55 16 L98 91 M31 59 H79"/><path d="M172 38 C163 22 149 16 133 18 C108 20 94 38 94 59 C94 81 110 96 133 96 C148 96 160 90 168 80 V61 H139"/></svg><span className="brand-name">AMBKESHWAR<br/>DIGITAL</span></a>;
}

function MenuOverlay({onClose}) {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panel=useRef(null);
  const links = [['01','Selected work','#work'],['02','What I do','#services'],['03','The process','#process'],['04','About','#about'],['05','Start a project','#contact']];
  useEffect(()=>{
    const previous=document.activeElement;
    const focusable=()=>Array.from(panel.current?.querySelectorAll('a[href],button:not([disabled])')||[]);
    const first=focusable()[0];
    const focusFrame=requestAnimationFrame(()=>first?.focus());
    const trap=e=>{
      if(e.key!=='Tab')return;
      const nodes=focusable();if(!nodes.length)return;
      const firstNode=nodes[0],lastNode=nodes[nodes.length-1];
      if(e.shiftKey&&document.activeElement===firstNode){e.preventDefault();lastNode.focus();}
      else if(!e.shiftKey&&document.activeElement===lastNode){e.preventDefault();firstNode.focus();}
    };
    window.addEventListener('keydown',trap);
    return()=>{cancelAnimationFrame(focusFrame);window.removeEventListener('keydown',trap);if(previous&&typeof previous.focus==='function')previous.focus();};
  },[]);
  return <motion.div ref={panel} id="site-navigation-dialog" className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation" data-lenis-prevent initial={reduced?false:{clipPath:'inset(0 0 100% 0)'}} animate={{clipPath:'inset(0 0 0% 0)'}} exit={{clipPath:'inset(0 0 100% 0)'}} transition={{duration:reduced?MOTION.duration.instant:MOTION.duration.menu,ease:EASE.curtain}}>
    <div className="menu-overlay-top"><BrandMark/><button onClick={onClose} aria-label="Close navigation"><X size={22}/></button></div>
    <nav className="menu-overlay-links">{links.map(([n,label,href])=><a href={href} key={n} onClick={onClose}><small>{n}</small><span>{label}</span><ArrowUpRight/></a>)}</nav>
    <div className="menu-overlay-foot"><span>AMBKESHWAR DIGITAL</span><span>STRATEGY / CONTENT / GROWTH</span></div>
  </motion.div>;
}

function Header() {
  const [menu,setMenu] = useState(false);
  useEffect(() => {
    const key = e => {if(e.key==='Escape')setMenu(false);};
    window.addEventListener('keydown',key);
    document.body.classList.toggle('menu-open',menu);
    return () => {window.removeEventListener('keydown',key);document.body.classList.remove('menu-open');};
  },[menu]);
  return <header className="site-header">
    <BrandMark/>
    <nav className="desktop-nav" aria-label="Main navigation"><a href="#work">WORK</a><a href="#services">SERVICES</a><a href="#about">ABOUT</a></nav>
    <div className="header-actions"><a className="header-contact" href="#contact">START A PROJECT <ArrowUpRight size={14}/></a><button className="menu-button" onClick={()=>setMenu(true)} aria-expanded={menu} aria-controls="site-navigation-dialog" aria-label="Open full-screen navigation"><span>MENU</span><i><span/><span/></i></button></div>
    <AnimatePresence>{menu&&<MenuOverlay onClose={()=>setMenu(false)}/>}</AnimatePresence>
  </header>;
}

function Cursor() {
  const ring=useRef(null),dot=useRef(null),text=useRef(null);
  useEffect(()=>{
    if(!window.matchMedia('(pointer:fine)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let x=-80,y=-80,rx=-80,ry=-80,raf=0;
    const move=e=>{x=e.clientX;y=e.clientY;};
    const over=e=>{const t=e.target.closest('a,button,[data-cursor]');if(!t)return;ring.current?.classList.add('is-active');if(text.current)text.current.textContent=t.dataset.cursor||'OPEN';};
    const out=e=>{if(e.target.closest('a,button,[data-cursor]')&&!e.relatedTarget?.closest('a,button,[data-cursor]'))ring.current?.classList.remove('is-active');};
    const tick=()=>{rx+=(x-rx)*.16;ry+=(y-ry)*.16;if(ring.current)ring.current.style.transform='translate3d('+(rx-22)+'px,'+(ry-22)+'px,0)';if(dot.current)dot.current.style.transform='translate3d('+(x-2.5)+'px,'+(y-2.5)+'px,0)';raf=requestAnimationFrame(tick);};
    window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerover',over);document.addEventListener('pointerout',out);tick();
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('pointermove',move);document.removeEventListener('pointerover',over);document.removeEventListener('pointerout',out);};
  },[]);
  return <><div className="cursor-dot" ref={dot}/><div className="cursor-ring" ref={ring}><span ref={text}>OPEN</span></div></>;
}

function DeferredSilk() {
  const [ready,setReady]=useState(false);
  useEffect(()=>{
    let timer=0;
    let idle=0;
    const load=()=>setReady(true);
    if(typeof window.requestIdleCallback==='function') {
      idle=window.requestIdleCallback(load,{timeout:1800});
    } else {
      timer=window.setTimeout(load,360);
    }
    return()=>{
      if(idle&&typeof window.cancelIdleCallback==='function')window.cancelIdleCallback(idle);
      if(timer)window.clearTimeout(timer);
    };
  },[]);
  if(!ready)return <div className="silk-fallback" aria-hidden="true"/>;
  return <Suspense fallback={<div className="silk-fallback" aria-hidden="true"/>}><SilkScene/></Suspense>;
}

function Hero({isSmall,isReady}) {
  const a=useRef(null),b=useRef(null),c=useRef(null),copy=useRef(null),actions=useRef(null);
  useEffect(()=>{
    if(!isReady)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tl=gsap.timeline({defaults:{ease:EASE.out}});
    tl.fromTo([a.current,b.current,c.current],{yPercent:112,opacity:0},{yPercent:0,opacity:1,duration:reduced?MOTION.duration.instant:MOTION.duration.heroLine,stagger:reduced?0:MOTION.stagger.base})
      .fromTo(copy.current,{y:24,opacity:0},{y:0,opacity:1,duration:reduced?MOTION.duration.instant:MOTION.duration.section},'-.35')
      .fromTo(actions.current,{y:15,opacity:0},{y:0,opacity:1,duration:reduced?MOTION.duration.instant:MOTION.duration.base},'-.35');
    return()=>tl.kill();
  },[isReady]);
  return <section className="hero" id="top">
    <div className="hero-topline"><span>AMBKESHWAR DIGITAL <b>—</b> DIGITAL MARKETING</span><span>REWA, MADHYA PRADESH <b>·</b> INDIA</span></div>
    <div className="hero-main">
      <div className="hero-copy">
        <div className="hero-eyebrow"><i/> STRATEGY / SOCIAL / STORYTELLING</div>
        <h1><span className="hero-line"><span ref={a}>I make local brands</span></span><span className="hero-line"><span ref={b}>impossible to</span></span><span className="hero-line hero-line-last"><span ref={c}>scroll <em>past.</em></span></span></h1>
        <p className="hero-description" ref={copy}>I help local businesses turn attention into action with <strong>clear strategy, thoughtful content and a stronger social presence.</strong></p>
        <div className="hero-actions" ref={actions}><a className="button button-gold magnetic" data-magnetic href="#work">SEE THE WORK <ArrowDownRight size={17}/></a><a className="button button-text magnetic" data-magnetic href="#contact">START A PROJECT <ArrowUpRight size={16}/></a></div>
      </div>
      <div className="hero-silk-wrap" aria-label="Abstract liquid silk artwork">
        {isSmall?<div className="silk-mobile-fallback" aria-hidden="true"/>:isReady?<DeferredSilk/>:<div className="silk-fallback" aria-hidden="true"/>}
        <div className="silk-curtain silk-curtain-left" aria-hidden="true"/><div className="silk-curtain silk-curtain-right" aria-hidden="true"/><div className="silk-caption"><span>FIG. 01</span><span>FORM / LIGHT / MOVEMENT</span></div><div className="silk-side-note">A MORE CONSIDERED KIND OF ATTENTION</div>
      </div>
    </div>
    <div className="hero-footline"><span><i className="scroll-indicator"/> SCROLL TO EXPLORE</span><span className="hero-rule"><i/></span><span>INDEPENDENT PRACTICE <b>© 2026</b></span></div><span className="hero-vertical">AMBKESHWAR / DIGITAL</span>
  </section>;
}

function ProofStrip() {
  const disciplines=[
    ['01','JEWELLERY','Product stories, trust and local discovery.'],
    ['02','BEAUTY','Finished looks, education and occasion-led content.'],
    ['03','FASHION','Collection-led storytelling and store discovery.'],
    ['04','LOCAL RETAIL','Clearer social pages and practical calls to action.']
  ];
  return <section className="proof-strip" aria-label="Areas represented in selected work">
    <div className="proof-heading"><span>THE WORK, IN CONTEXT</span><span>SELECTED BUSINESS CATEGORIES</span></div>
    <div className="proof-grid">{disciplines.map(([number,title,detail])=><div className="proof-item" key={number}><strong>{title}</strong><span>{detail}</span></div>)}</div>
    <p className="proof-note">Performance figures are not shown until a source and reporting period can be confirmed.</p>
  </section>;
}

function Marquee() {
  const section=useRef(null),track=useRef(null);
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const ctx=gsap.context(()=>{
      gsap.to(track.current,{xPercent:-34,ease:'none',scrollTrigger:{trigger:section.current,start:'top bottom',end:'bottom top',scrub:MOTION.scroll.marquee}});
    },section);
    return()=>ctx.revert();
  },[]);
  const words=['STRATEGY','CONTENT','REELS','GROWTH'];
  return <section className="editorial-marquee" ref={section} aria-label="Strategy, content, reels and growth">
    <div className="marquee-track" ref={track}>{[...words,...words].map((word,index)=><span key={word+index}>{word}<i> / </i></span>)}</div>
  </section>;
}

function CasePanel({item,onOpen}) {
  const updateSpot=e=>{if(e.pointerType!=='mouse')return;const card=e.currentTarget.closest('.case-panel');if(!card)return;const rect=card.getBoundingClientRect();card.style.setProperty('--spot-x',(e.clientX-rect.left)+'px');card.style.setProperty('--spot-y',(e.clientY-rect.top)+'px');};
  const clearSpot=e=>{const card=e.currentTarget.closest('.case-panel');if(card){card.style.removeProperty('--spot-x');card.style.removeProperty('--spot-y');}};
  return <article className="case-panel">
    <button className="case-panel-trigger" onClick={()=>onOpen(item)} onPointerMove={updateSpot} onPointerLeave={clearSpot} data-cursor="OPEN CASE" aria-label={'Open '+item.name+' case study'}>
      <div className="case-topline"><span>{item.id} / 04</span><span>{item.kind}</span><span className="case-index-arrow"><ArrowUpRight size={17}/></span></div>
      <div className="case-panel-body"><div className="case-copy"><span className="case-city">{item.city}</span><h3>{item.name}</h3><p>{item.intro}</p><span className="case-open">VIEW CASE STUDY <ArrowUpRight size={15}/></span></div>
        <div className="case-image-stage"><span className="case-chapter" aria-hidden="true">{item.id}</span><div className="case-image-rule"/><picture className="responsive-media"><source type="image/avif" srcSet={mediaSrcSet(item.image,"avif")} sizes="(max-width: 899px) 42vw, 34vw"/><source type="image/webp" srcSet={mediaSrcSet(item.image,"webp")} sizes="(max-width: 899px) 42vw, 34vw"/><motion.img layoutId={`case-image-${item.id}`} transition={{layout:{duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches?MOTION.duration.instant:MOTION.duration.modal,ease:EASE.modal}}} src={media(item.image)} alt={item.alt} loading="lazy" decoding="async"/></picture><span className="case-image-caption">PROFILE CAPTURE / PORTFOLIO ARCHIVE</span></div>
      </div>
      <div className="case-footline"><span>STRATEGY &amp; CONTENT</span><span>OPEN THE STORY <ArrowUpRight size={13}/></span></div>
    </button>
  </article>;
}

function CaseStudy({item,onClose}) {
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const closeButton=useRef(null);
  const dialog=useRef(null);
  useEffect(()=>{
    const previous=document.activeElement;
    document.body.classList.add('dialog-open');
    closeButton.current?.focus();
    const key=e=>{
      if(e.key==='Escape'){onClose();return;}
      if(e.key==='Tab'){
        const nodes=dialog.current?.querySelectorAll('a[href],button:not([disabled]),input,textarea,[tabindex]:not([tabindex="-1"])');
        const list=nodes?Array.from(nodes).filter(el=>!el.hasAttribute('hidden')):[];
        if(!list.length)return;
        const first=list[0],last=list[list.length-1];
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    };
    window.addEventListener('keydown',key);
    return()=>{document.body.classList.remove('dialog-open');window.removeEventListener('keydown',key);if(previous&&typeof previous.focus==='function')previous.focus();};
  },[onClose]);
  return <motion.div className="case-overlay" initial={reduced?false:{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?MOTION.duration.instant:MOTION.duration.modal}} onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <motion.section ref={dialog} className="case-dialog" role="dialog" aria-modal="true" aria-labelledby="case-dialog-title" tabIndex={-1} data-lenis-prevent initial={reduced?false:{y:42,opacity:0}} animate={{y:0,opacity:1}} exit={{y:reduced?0:25,opacity:0}} transition={{duration:reduced?MOTION.duration.instant:MOTION.duration.modal,ease:EASE.modal}}>
      <div className="case-dialog-head"><span>CASE FILE / {item.id}</span><button ref={closeButton} onClick={onClose} aria-label="Close case study"><X size={19}/><span>CLOSE</span></button></div>
      <div className="case-dialog-main">
        <div className="case-dialog-image"><picture className="responsive-media"><source type="image/avif" srcSet={mediaSrcSet(item.image,"avif")} sizes="(max-width: 899px) 90vw, 42vw"/><source type="image/webp" srcSet={mediaSrcSet(item.image,"webp")} sizes="(max-width: 899px) 90vw, 42vw"/><motion.img layoutId={`case-image-${item.id}`} transition={{layout:{duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches?MOTION.duration.instant:MOTION.duration.modal,ease:EASE.modal}}} src={media(item.image)} alt={item.alt} decoding="async"/></picture><span>ARCHIVED PROFILE VISUAL</span></div>
        <div className="case-dialog-copy">
          <span className="case-dialog-kicker">{item.kind} <i>—</i> {item.city}</span><h2 id="case-dialog-title">{item.name}</h2><p className="case-dialog-intro">{item.intro}</p>
          <div className="case-story-row"><span>01 / THE PROBLEM</span><p>{item.problem}</p></div>
          <div className="case-story-row"><span>02 / WHAT I DID</span><ul>{item.work.map(line=><li key={line}>{line}</li>)}</ul></div>
          {item.result&&<div className="case-story-row case-result"><span>03 / THE RESULT</span><p>{item.result}</p>{item.resultNote&&<small>{item.resultNote}</small>}</div>}
          <a className="case-live-link" href={item.instagram} target="_blank" rel="noreferrer">VISIT THE INSTAGRAM PAGE <ArrowUpRight size={16}/></a>
        </div>
      </div>
      <div className="case-dialog-foot"><span>AMBKESHWAR DIGITAL</span><span>SELECTED WORK / 2026</span><button onClick={onClose}><ArrowLeft size={14}/> BACK TO THE GALLERY</button></div>
    </motion.section>
  </motion.div>;
}

function Work() {
  const section=useRef(null),viewport=useRef(null),track=useRef(null);
  const [active,setActive]=useState(null);
  const [projectItems,setProjectItems]=useState(cases);
  const closeCase=useCallback(()=>setActive(null),[]);
  useEffect(()=>{
    if(!contactApi)return;
    let cancelled=false;
    fetch(contactApi+'/api/projects')
      .then(response=>{if(!response.ok)throw new Error('Project API unavailable');return response.json();})
      .then(payload=>{if(!cancelled&&Array.isArray(payload.projects)&&payload.projects.length)setProjectItems(payload.projects);})
      .catch(()=>{});
    return()=>{cancelled=true;};
  },[]);
  useEffect(()=>{
    const desktop=window.matchMedia('(min-width: 900px)').matches;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(!desktop||reduced||!section.current||!viewport.current||!track.current)return;
    const ctx=gsap.context(()=>{
      const distance=()=>Math.max(0,track.current.scrollWidth-viewport.current.clientWidth);
      const tween=gsap.to(track.current,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:viewport.current,start:'top top+=86',end:()=>'+='+distance(),pin:viewport.current,scrub:MOTION.scroll.gallery,invalidateOnRefresh:true,onUpdate:self=>{const fill=section.current.querySelector('.gallery-progress i');if(fill)gsap.set(fill,{scaleX:self.progress});}}});
      gsap.utils.toArray('.case-panel').forEach(panel=>gsap.fromTo(panel,{rotateY:2.5,scale:.975},{rotateY:0,scale:1,ease:'none',scrollTrigger:{trigger:panel,containerAnimation:tween,start:'left 88%',end:'center 54%',scrub:true}}));
      gsap.utils.toArray('.case-image-stage img').forEach(img=>gsap.fromTo(img,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:MOTION.duration.reveal,ease:EASE.inOut,scrollTrigger:{trigger:img.closest('.case-panel'),containerAnimation:tween,start:'left 88%',once:true}}));
    },section);
    const refresh=()=>ScrollTrigger.refresh();
    window.addEventListener('load',refresh);
    const timer=window.setTimeout(refresh,700);
    return()=>{window.clearTimeout(timer);window.removeEventListener('load',refresh);ctx.revert();};
  },[]);
  return <section className="work-section" id="work" ref={section}>
    <div className="section-shell"><div className="section-kicker"><span>01 / SELECTED WORK</span><span>REAL BUSINESSES. REAL CREATIVE WORK.</span></div>
      <div className="work-heading"><div><span className="section-overline">A LOCAL POINT OF VIEW</span><h2><span className="heading-line-wrap"><span className="heading-line">Work that</span></span><span className="heading-line-wrap"><em className="heading-line">gets noticed.</em></span></h2></div><p>Four businesses. Four different audiences. The same starting point: understand what makes the business worth choosing, then make that visible.</p></div>
      <div className="gallery-caption"><span>THE BRAND ARCHIVE <i>—</i> 01—04</span><span>SCROLL TO MOVE THROUGH THE WORK <ArrowDown size={13}/></span></div>
    </div>
    <div className="gallery-viewport" ref={viewport}><div className="gallery-track" ref={track}>{projectItems.map(item=><CasePanel key={item.id} item={item} onOpen={setActive}/>)}</div></div>
    <div className="section-shell gallery-bottom"><div className="gallery-progress"><i/></div><span>SELECT A PROJECT TO OPEN ITS CASE FILE</span></div>
    <AnimatePresence>{active&&<CaseStudy item={active} onClose={closeCase}/>}</AnimatePresence>
  </section>;
}

function Services() {
  return <section className="services-section section-shell" id="services">
    <div className="section-kicker"><span>02 / WHAT I DO</span><span>FOCUSED ON THE WORK THAT MOVES A BUSINESS</span></div>
    <div className="services-heading"><h2><span className="heading-line-wrap"><span className="heading-line">Make every</span></span><span className="heading-line-wrap"><em className="heading-line">touchpoint</em></span><span className="heading-line-wrap"><span className="heading-line">count.</span></span></h2><p>Not a list of buzzwords. A practical set of services for businesses that want a better presence online — and a clearer path from attention to enquiry.</p></div>
    <div className="services-list">{services.map(service=><div className="service-row" data-reveal key={service.n} tabIndex="0" data-cursor="EXPLORE"><span className="service-number">{service.n}</span><div className="service-main"><h3>{service.title}</h3><p>{service.detail}</p></div><span className="service-plus"><Plus size={17}/></span></div>)}</div>
    <div className="services-footnote"><span>STRATEGY BEFORE OUTPUT.</span><span>CLARITY BEFORE CONTENT.</span></div>
  </section>;
}

function Process() {
  return <section className="process-section" id="process"><div className="process-curtain process-curtain-left" aria-hidden="true"/><div className="process-curtain process-curtain-right" aria-hidden="true"/><div className="section-shell">
    <div className="section-kicker"><span>03 / THE PROCESS</span><span>THOUGHTFUL, CLEAR, REPEATABLE</span></div>
    <div className="process-heading"><h2><span className="heading-line-wrap"><span className="heading-line">Good work</span></span><span className="heading-line-wrap"><span className="heading-line">has a <em>rhythm.</em></span></span></h2><p>Small, deliberate steps. A shared understanding of what we are trying to do — and what success should look like.</p></div>
    <div className="process-list">{steps.map(([n,title,detail])=><div className="process-row" data-reveal key={n}><span className="process-number">{n}</span><h3>{title}</h3><p>{detail}</p><span className="process-mark">↗</span></div>)}</div>
  </div></section>;
}

function Experience() {
  return <section className="experience-section section-shell"><div className="section-kicker"><span>04 / EXPERIENCE</span><span>LEARNING BY DOING</span></div>
    <div className="experience-heading"><h2><span className="heading-line-wrap"><span className="heading-line">Where I’ve</span></span><span className="heading-line-wrap"><em className="heading-line">worked.</em></span></h2><p>Marketing work shaped by real briefs, teams and the need to communicate with people clearly.</p></div>
    <div className="experience-list">
      <div className="experience-row" data-reveal><span>01</span><div><h3>Afthonia Lab</h3><p>Marketing Intern</p></div><span className="experience-kind">DIGITAL CONTENT / MARKETING</span><span className="experience-arrow">↗</span></div>
      <div className="experience-row" data-reveal><span>02</span><div><h3>Jarurat Care</h3><p>Sales &amp; Marketing Intern</p></div><span className="experience-kind">SALES / MARKETING</span><span className="experience-arrow">↗</span></div>
    </div>
  </section>;
}

function ReviewAndFaq() {
  const questions=[
    ['What can you help with?','Social media strategy, content direction, short-form video, brand communication and organic campaigns.'],
    ['How long does a project take?','It depends on the scope, the amount of content and the approval process. I will outline the timing before work begins.'],
    ['How do we start?','Send your business profile and tell me what you want to improve. We can begin with a short conversation.']
  ];
  return <section className="review-faq section-shell" id="profile-review">
    <div className="review-band"><div><span className="section-overline">A FIRST LOOK, WITHOUT A FEE</span><h2>Could your profile be doing more?</h2><p>Get a free profile review. I will look at how your business comes across online and share a few practical places to start.</p></div><a className="button button-gold" href={whatsapp} target="_blank" rel="noreferrer">REQUEST A FREE REVIEW <ArrowUpRight size={16}/></a></div>
    <div className="faq-wrap"><div className="faq-heading"><span className="section-overline">A FEW THINGS TO KNOW</span><h3>Before we begin.</h3></div><div className="faq-list">{questions.map(([question,answer],index)=><details className="faq-item" key={question}><summary><span>0{index+1}</span>{question}<Plus size={16}/></summary><p>{answer}</p></details>)}</div></div>
  </section>;
}

function About() {
  return <section className="about-section section-shell" id="about"><div className="section-kicker"><span>05 / ABOUT</span><span>A PERSON, NOT A DECK</span></div>
    <div className="about-grid">
      <div className="about-photo-wrap"><div className="about-photo-frame"><picture className="responsive-media"><source type="image/avif" srcSet={mediaSrcSet('ambkeshwar-portrait.jpg',"avif")} sizes="(max-width: 899px) 72vw, 32vw"/><source type="image/webp" srcSet={mediaSrcSet('ambkeshwar-portrait.jpg',"webp")} sizes="(max-width: 899px) 72vw, 32vw"/><img src={media('ambkeshwar-portrait.jpg')} alt="Portrait of Ambkeshwar Gupta" loading="lazy" decoding="async"/></picture><span className="about-light-pass" aria-hidden="true"/></div><span className="about-photo-caption">AMBKESHWAR GUPTA <i>—</i> REWA, INDIA</span><span className="about-photo-index">AG / 01</span></div>
      <div className="about-copy" data-reveal><span className="section-overline">THE THINKING BEHIND THE WORK</span><h2><span className="heading-line-wrap"><span className="heading-line">I care about</span></span><span className="heading-line-wrap"><span className="heading-line">how a brand</span></span><span className="heading-line-wrap"><em className="heading-line">shows up.</em></span></h2>
        <p className="about-lead">I’m Ambkeshwar — a digital marketer based in Madhya Pradesh.</p>
        <p>I work with local businesses to make their online presence clearer, more consistent and more interesting to the people they want to reach. That means understanding the business first, building a useful content direction, and making the work feel like it belongs to the brand.</p>
        <p>I believe good marketing should look considered, sound human and give people a reason to take the next step.</p>
        <a className="about-link" href="https://www.linkedin.com/in/ambkeshwargupta" target="_blank" rel="noreferrer">MORE ABOUT ME ON LINKEDIN <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </section>;
}

function Contact() {
  const [status,setStatus]=useState('');
  const [sending,setSending]=useState(false);
  const submit=async e=>{
    e.preventDefault();
    if(sending)return;
    const form=e.currentTarget;
    const data=new FormData(form);
    if(data.get('website')){
      form.reset();
      setStatus('Thank you — your message has been received.');
      return;
    }
    const payload={name:data.get('name'),email:data.get('email'),business:data.get('business'),brief:data.get('brief'),website:data.get('website')};
    const subject='Project enquiry — '+(payload.business||payload.name||'Ambkeshwar Digital');
    const body=['Name: '+payload.name,'Email: '+payload.email,'Business: '+(payload.business||'Not provided'),'','Project brief:',payload.brief].join('\\n');
    if(contactApi){
      setSending(true);
      setStatus('Sending your brief…');
      try{
        const response=await fetch(contactApi+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
        const result=await response.json().catch(()=>({}));
        if(!response.ok)throw new Error(result.message||'The contact service is unavailable.');
        form.reset();
        setStatus('Thank you — your brief has been sent. I’ll be in touch soon.');
        return;
      }catch(error){
        setStatus('The online form is unavailable right now. Opening an email draft as a backup.');
      }finally{
        setSending(false);
      }
    }else{
      setStatus('Opening a pre-filled email draft in your mail app…');
    }
    window.location.href='mailto:official.ambkeshwargupta@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  };
  return <section className="contact-section" id="contact"><div className="contact-inner section-shell">
    <div className="section-kicker"><span>06 / START A PROJECT</span><span>REWA, MADHYA PRADESH / AVAILABLE TO WORK</span></div>
    <div className="contact-title"><span>HAVE SOMETHING</span><h2><span className="heading-line-wrap"><span className="heading-line">Let’s make</span></span><span className="heading-line-wrap"><em className="heading-line">it unforgettable.</em></span></h2><span className="contact-star">✳</span></div>
    <div className="contact-grid">
      <div className="contact-direct" data-reveal><p>Tell me what you’re building, where the brand is now and what you’d like to change. We can start with a conversation.</p>
        <a className="contact-method" href={whatsapp} target="_blank" rel="noreferrer"><span>WHATSAPP</span><strong>+91 81096 69064</strong><ArrowUpRight size={18}/></a>
        <a className="contact-method" href="mailto:official.ambkeshwargupta@gmail.com"><span>EMAIL</span><strong>official.ambkeshwargupta@gmail.com</strong><ArrowUpRight size={18}/></a>
      </div>
      <form className="contact-form" data-reveal onSubmit={submit}>
        <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <div className="form-row"><label>YOUR NAME<input name="name" autoComplete="name" required placeholder="Name"/></label><label>EMAIL ADDRESS<input name="email" type="email" autoComplete="email" required placeholder="you@business.com"/></label></div>
        <label>BUSINESS / BRAND<input name="business" autoComplete="organization" placeholder="Your brand"/></label>
        <label>WHAT DO YOU HAVE IN MIND?<textarea name="brief" rows="3" required placeholder="A few lines about the project, the challenge or the idea…"/></label>
        <button className="form-submit magnetic" data-magnetic type="submit" disabled={sending}>{sending?'SENDING…':'SEND THE BRIEF'} <ArrowUpRight size={17}/></button>
        <p className="form-status" role="status" aria-live="polite">{status}</p>
        <small className="form-note">{contactApi?'Messages are sent securely through the portfolio contact service.':'This opens a pre-filled email in your mail app. No message is stored on this website.'}</small>
      </form>
    </div>
    <div className="contact-bottomline"><span>GOOD WORK STARTS WITH A GOOD CONVERSATION.</span><span>AMBKESHWAR DIGITAL <i>© 2026</i></span></div>
  </div></section>;
}

function Footer() {
  return <footer className="site-footer section-shell"><div className="footer-main"><BrandMark/><p>Thoughtful digital marketing<br/>for businesses worth noticing.</p>
    <nav className="footer-socials" aria-label="Social profiles">
      <a href="https://x.com/ambkeshwargupta" target="_blank" rel="noreferrer" aria-label="Ambkeshwar Gupta on X"><span className="social-x-mark" aria-hidden="true">𝕏</span><span>X</span><ArrowUpRight size={12}/></a>
      <a href="https://github.com/ambkeshwargupta" target="_blank" rel="noreferrer" aria-label="Ambkeshwar Gupta on GitHub"><Github size={13}/> GITHUB <ArrowUpRight size={12}/></a>
      <a href="https://www.instagram.com/ambkeshwargupta/" target="_blank" rel="noreferrer" aria-label="Ambkeshwar Gupta on Instagram"><Instagram size={13}/> INSTAGRAM <ArrowUpRight size={12}/></a>
      <a href="https://www.linkedin.com/in/ambkeshwargupta" target="_blank" rel="noreferrer" aria-label="Ambkeshwar Gupta on LinkedIn"><Linkedin size={13}/> LINKEDIN <ArrowUpRight size={12}/></a>
    </nav>
    <a className="back-top" href="#top">BACK TO TOP <ArrowUp size={14}/></a>
  </div><div className="footer-legal"><span>© 2026 AMBKESHWAR GUPTA</span><span>BUILT WITH CARE IN MADHYA PRADESH, INDIA</span><span>AMBKESHWAR DIGITAL</span></div></footer>;
}

function MagneticButtons() {
  useEffect(()=>{
    if(!window.matchMedia('(pointer:fine)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const cleanups=gsap.utils.toArray('[data-magnetic]').map(el=>{
      const move=e=>{const r=el.getBoundingClientRect();const dx=e.clientX-r.left-r.width/2;const dy=e.clientY-r.top-r.height/2;gsap.to(el,{x:dx*.11,y:dy*.13,duration:MOTION.duration.base,ease:EASE.out});};
      const leave=()=>gsap.to(el,{x:0,y:0,duration:MOTION.duration.long,ease:EASE.elastic});
      el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave);
      return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);gsap.killTweensOf(el);};
    });
    return()=>cleanups.forEach(fn=>fn());
  },[]);
  return null;
}

function MotionOrchestrator() {
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const desktopGallery=window.matchMedia('(min-width: 900px)').matches;
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.fromTo(el,{y:28,autoAlpha:0},{y:0,autoAlpha:1,duration:MOTION.duration.section,ease:EASE.out,scrollTrigger:{trigger:el,start:'top 89%',once:true}}));
      if(desktopGallery){
        gsap.to('.silk-curtain-left,.silk-curtain-right',{scaleX:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:MOTION.scroll.curtain}});
        gsap.fromTo('.process-curtain-left,.process-curtain-right',{scaleX:1},{scaleX:0,ease:'none',scrollTrigger:{trigger:'.process-section',start:'top 76%',end:'top 30%',scrub:MOTION.scroll.curtain}});
        gsap.fromTo('.contact-title h2',{letterSpacing:'-.05em'},{letterSpacing:'-.018em',ease:'none',scrollTrigger:{trigger:'.contact-title',start:'top 88%',end:'bottom 25%',scrub:MOTION.scroll.marquee}});
      }
      gsap.fromTo('.about-light-pass',{xPercent:-125,opacity:0},{xPercent:125,opacity:.8,duration:MOTION.duration.reveal,ease:EASE.inOut,scrollTrigger:{trigger:'.about-photo-frame',start:'top 86%',once:true}});
      const processList=document.querySelector('.process-list');
      if(processList){gsap.to(processList,{ '--process-progress':1,ease:'none',scrollTrigger:{trigger:processList,start:'top 78%',end:'bottom 68%',scrub:true}});gsap.utils.toArray('.process-row').forEach(row=>gsap.fromTo(row,{color:'rgba(11,10,9,.48)'},{color:'#0B0A09',duration:MOTION.duration.base,ease:EASE.out,scrollTrigger:{trigger:row,start:'top 78%',once:true}}));}
      gsap.utils.toArray('.heading-line').forEach(line=>gsap.fromTo(line,{yPercent:112},{yPercent:0,duration:MOTION.duration.heading,ease:EASE.curtain,scrollTrigger:{trigger:line.closest('h2'),start:'top 88%',once:true}}));
      gsap.utils.toArray('.line-reveal').forEach(el=>gsap.fromTo(el,{yPercent:105},{yPercent:0,duration:MOTION.duration.heading,ease:EASE.curtain,scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
      gsap.utils.toArray('.about-photo-frame img').forEach(img=>gsap.fromTo(img,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:MOTION.duration.reveal,ease:EASE.inOut,scrollTrigger:{trigger:img,start:'top 86%',once:true}}));
      if(!desktopGallery)gsap.utils.toArray('.case-image-stage img').forEach(img=>gsap.fromTo(img,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:MOTION.duration.reveal,ease:EASE.inOut,scrollTrigger:{trigger:img,start:'top 88%',once:true}}));
      gsap.utils.toArray('.image-wipe img').forEach(img=>gsap.fromTo(img,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:MOTION.duration.reveal,ease:EASE.inOut,scrollTrigger:{trigger:img,start:'top 86%',once:true}}));
      gsap.utils.toArray('.rule-draw').forEach(rule=>gsap.fromTo(rule,{scaleX:0},{scaleX:1,duration:MOTION.duration.ruleDraw,ease:EASE.inOut,scrollTrigger:{trigger:rule,start:'top 90%',once:true}}));
    });
    return()=>ctx.revert();
  },[]);
  return null;
}

function SmoothScroll() {
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    let lenis,active=true,ticker,observer;
    const isLocked=()=>document.body.classList.contains('menu-open')||document.body.classList.contains('dialog-open');
    const syncLock=()=>{if(!lenis)return;if(isLocked())lenis.stop();else lenis.start();};
    import('lenis').then(({default:Lenis})=>{
      if(!active)return;
      lenis=new Lenis({
        duration:MOTION.duration.scroll,
        smoothWheel:true,
        wheelMultiplier:.9,
        touchMultiplier:1.05,
        anchors:true,
        stopInertiaOnNavigate:true,
        prevent:node=>Boolean(node?.closest?.('[data-lenis-prevent]'))
      });
      lenis.on('scroll',ScrollTrigger.update);
      ticker=time=>lenis?.raf(time*1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      syncLock();
      observer=new MutationObserver(syncLock);
      observer.observe(document.body,{attributes:true,attributeFilter:['class']});
    });
    return()=>{
      active=false;
      observer?.disconnect();
      if(ticker)gsap.ticker.remove(ticker);
      lenis?.destroy();
    };
  },[]);
  return null;
}

function PageProgress() {
  const bar=useRef(null);
  useEffect(()=>{
    let frame=0;
    const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const root=document.documentElement;const max=Math.max(1,root.scrollHeight-window.innerHeight);const progress=Math.min(1,Math.max(0,window.scrollY/max));if(bar.current)bar.current.style.transform='scaleX('+progress+')';});};
    window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update,{passive:true});update();
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[]);
  return <div className="page-progress" aria-hidden="true"><i ref={bar}/></div>;
}

export default function App() {
  const [loaded,setLoaded]=useState(()=>{try{return sessionStorage.getItem('ambkeshwar-intro-seen')==='1';}catch{return false;}}),[isSmall,setIsSmall]=useState(()=>window.matchMedia('(max-width: 899px)').matches);
  const complete=useCallback(()=>{try{sessionStorage.setItem('ambkeshwar-intro-seen','1');}catch{}setLoaded(true);},[]);
  useEffect(()=>{
    const root=document.documentElement;
    Object.entries(MOTION.duration).forEach(([name,value])=>{
      const cssName=name.replace(/[A-Z]/g,letter=>'-'+letter.toLowerCase());
      root.style.setProperty('--motion-'+cssName,(value*1000)+'ms');
    });
    root.style.setProperty('--ease-editorial',EASE.css);
    root.style.setProperty('--ease-standard',EASE.standard);
    root.style.setProperty('--ease-soft',EASE.soft);
    root.style.setProperty('--ease-smooth',EASE.smooth);
  },[]);
  useEffect(()=>{
    const query=window.matchMedia('(max-width: 899px)');
    const update=()=>setIsSmall(query.matches);
    update();query.addEventListener?.('change',update);
    return()=>query.removeEventListener?.('change',update);
  },[]);
  return <div className="site-root">
    {!loaded&&<Preloader onComplete={complete}/>}
    <SmoothScroll/><MotionOrchestrator/><MagneticButtons/>
    <div className="film-grain" aria-hidden="true"/><PageProgress/><Cursor/><Header/>
    <main><Hero isSmall={isSmall} isReady={loaded}/><ProofStrip/><Marquee/><Work/><Services/><Process/><Experience/><ReviewAndFaq/><About/><Contact/></main>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Request a free profile review on WhatsApp"><MessageCircle size={20}/><span>LET'S TALK</span></a>
    <Footer/>
  </div>;
}
