import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowUp, ArrowUpRight, Instagram, Linkedin, Menu, MessageCircle, Plus, X } from 'lucide-react';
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

const cases = [
  {id:'01',name:'Dheeraj Jewellers',kind:'JEWELLERY / REWA',city:'REWA, MADHYA PRADESH',image:'dheeraj-jewellers.jpg',alt:'Archived Instagram profile capture for Dheeraj Jewellers, Rewa',instagram:'https://www.instagram.com/dheerajjewellersrewa/',intro:'Making a local jeweller easier to discover — and easier to trust.',problem:'The business needed a more consistent social presence that could answer everyday jewellery questions, show the work clearly and stay visible to local buyers.',work:['Gold and silver rate-led posts to give people a reason to return.','Educational reels that make product knowledge easier to understand.','Product showcases built around detail, trust and local relevance.']},
  {id:'02',name:'Priya Makeover',kind:'BEAUTY / JAWA',city:'JAWA, MADHYA PRADESH',image:'priya-makeover.jpg',alt:'Archived Instagram profile capture for Priya Makeover, Jawa',instagram:'https://www.instagram.com/priya_makerover_jawa/',intro:'Turning makeup work into a visible, recognisable beauty brand.',problem:'A skilled makeup artist needed to communicate her bridal work, build authority as an educator and give potential clients a clearer view of the studio.',work:['Bridal transformation reels and finished-look showcases.','Mehendi and occasion-led content with a strong visual point of view.','YouTube cross-posting to give useful content another route to discovery.']},
  {id:'03',name:'Rama Cloth Store',kind:'FASHION / RETAIL',city:'JAWA, MADHYA PRADESH',image:'rama-cloth-store.jpg',alt:'Archived Instagram profile capture for Rama Cloth Store, Jawa',instagram:'https://www.instagram.com/rama_cloth_store_jawa/',intro:'Giving a neighbourhood clothing store a stronger digital shop window.',problem:'The store had limited online visibility in a competitive local market. Product variety and in-store appeal needed to translate into content that people could act on.',work:['Saree and collection reels shaped around what customers want to see.','Price-reveal formats that make product discovery direct.','Walk-in calls to action that connect the feed with the physical store.']},
  {id:'04',name:'VK Jewellers',kind:'JEWELLERY / REWA',city:'REWA, MADHYA PRADESH',image:'vk-jewellers.jpg',alt:'Archived Instagram profile capture for VK Jewellers, Rewa',instagram:'https://www.instagram.com/vkjewellersrewa/',intro:'Making craftsmanship, customer confidence and product knowledge visible.',problem:'A premium jeweller needed to communicate trust and product expertise in a category where customers look for clarity before they enquire.',work:['Customer-review highlights to make social proof easier to find.','Product showcase reels focused on diamond, gold and gemstone details.','Education-led posts that give customers more context before a visit.']}
];


const archiveProjects = [
  {
    id:'01',category:'TECH',art:'field',kicker:'AGRI-TECH / SIH 2026',name:'FasalSathi AI',
    descriptor:'Crop intelligence, grounded in the field.',
    description:'An AI-assisted crop-disease and risk-assessment prototype that combines crop-image analysis with local weather and humidity context to help turn field signals into practical guidance.',
    tags:['AI / ML','Crop health','Weather context','SIH26131'],
    actions:[{label:'VIEW LIVE PROTOTYPE',href:'https://newcoder355.github.io/fasal-sathi-/#language'}]
  },
  {
    id:'02',category:'TECH',art:'pack',kicker:'FOOD-TECH / SIH 2026',name:'PackWise AI',
    descriptor:'Smarter packaging decisions, from the product outward.',
    description:'An intelligent food-packaging recommendation prototype. It considers food properties and storage conditions to compare material choices across protection, shelf life, cost and sustainability.',
    tags:['AI / ML','Food technology','Decision support','SIH26236'],
    actions:[{label:'VIEW LIVE PROTOTYPE',href:'https://newcoder355.github.io/SIH-PACKAGING-PROTOTYPE/'}]
  },
  {
    id:'03',category:'SOCIAL',art:'voice',kicker:'OWN BRAND / PODCAST MEDIA',name:'HER VOICE Media',
    descriptor:'A platform for stories that deserve a louder room.',
    description:'An independent media brand built around conversations on women’s mindset, careers and confidence — expressed through podcast clips, short-form video and editorial carousels across social platforms.',
    tags:['Brand building','Editorial content','Short-form video','Community'],
    actions:[{label:'VISIT INSTAGRAM',href:'https://www.instagram.com/her_voice_media/'}]
  },
  {
    id:'04',category:'SOCIAL',art:'fashion',kicker:'FASHION / ALGERIA',name:'Swan Elegant Clothes',
    descriptor:'A collection-led social presence with a clear route to enquiry.',
    description:'A fashion-brand content project centred on product drops, community trust, direct-message calls to action and transparent return-policy communication — designed around a DM-led buying journey.',
    tags:['Fashion','Product storytelling','DM-led sales','Community']
  },
  {
    id:'05',category:'SOCIAL',art:'fabric',kicker:'ABAYA / PERSONAL BRAND',name:'Rewa A&C · Marwa',
    descriptor:'Personal storytelling woven into the collection.',
    description:'A personal-brand and store hybrid shaped through blog-style posts, abaya lookbooks, collection drops and travel-led fashion content — balancing an authentic voice with product discovery.',
    tags:['Fashion','Personal branding','Lookbooks','Collection launches']
  },
  {
    id:'06',category:'VIDEO',art:'film',kicker:'VIDEO CONTENT / EDUCATION',name:'Mentor Sir',
    descriptor:'Long-form lessons, shortened without losing the story.',
    description:'YouTube Shorts and long-form edits created for a competitive-exam education platform, including GEM-series lessons, an Art & Culture episode and podcast-format content.',
    tags:['CapCut','YouTube Shorts','Long-form editing','Education'],
    actions:[{label:'VISIT MENTOR SIR',href:'https://www.mentorsir.com/'}],
    resourceLabel:'OPEN THE VIDEO INDEX',
    resources:[
      {label:'Short 01 · YouTube',href:'https://youtube.com/shorts/79ngKqXh-hs'},
      {label:'Short 02 · YouTube',href:'https://youtube.com/shorts/ecDZh-Gaypc'},
      {label:'Short 03 · YouTube',href:'https://youtube.com/shorts/szytL5j7FhE'},
      {label:'GEM Series · Video 01',href:'https://youtu.be/Madd3EIYf8E'},
      {label:'GEM Series · Video 02',href:'https://youtu.be/sUc2LkbZjF4'},
      {label:'GEM Series · Video 03',href:'https://youtu.be/EQTgNADqdBI'},
      {label:'Day 04 · Art & Culture',href:'https://www.youtube.com/watch?v=D2dw513G8pE'},
      {label:'GEM Series · Video 05',href:'https://youtu.be/fCSkuTA9_4M'}
    ]
  },
  {
    id:'07',category:'VIDEO',art:'brew',kicker:'ASSIGNMENT EDIT / BRAND REEL',name:'Brew',
    descriptor:'A short-form brand film with a deliberate hook and pace.',
    description:'A reel created during a brand-selection assignment, focusing on hook structure, CapCut editing, text overlays and visual pacing. The original portfolio notes that the brand had not published this edit.',
    tags:['Brand storytelling','CapCut','Hook structure','Reel editing'],
    actions:[{label:'WATCH THE EDIT',href:'https://drive.google.com/file/d/1RNAy16Uj4y1LVWbxKkJk-rpEYMCEMtfP/view'}],
    resources:[{label:'Brew · Brand destination',href:'https://www.brew.tv/in/collection/movies'}],
    resourceLabel:'BRAND DESTINATION'
  },
  {
    id:'08',category:'VIDEO',art:'horizon',kicker:'ASSIGNMENT EDIT / LUXURY TRAVEL',name:'Lux Travel Lifestyle',
    descriptor:'A cinematic edit shaped around the feeling of travel.',
    description:'A second assignment reel for a luxury travel-lifestyle brand, built to demonstrate cinematic editing, brand storytelling and a more premium visual rhythm.',
    tags:['Travel','Cinematic editing','Brand storytelling','Reels'],
    actions:[{label:'WATCH THE EDIT',href:'https://drive.google.com/file/d/1LNfO5bNKMnFnrE207YwdYQUC3ETHaCBl/view'}],
    resources:[{label:'Lux Travel & Life · Instagram',href:'https://www.instagram.com/luxtravelandlife/'}],
    resourceLabel:'BRAND DESTINATION'
  },
  {
    id:'09',category:'DESIGN',art:'design',kicker:'CANVA / CAMPAIGN CREATIVE',name:'Indianstree & Brand Concepts',
    descriptor:'A visual playground for brands with very different voices.',
    description:'A collection of ad concepts and brand creatives — from fast-moving consumer brands and technology names to Indianstree ethnic-wear posts. Each piece explores how layout, visual identity and copy work together.',
    tags:['Canva','Ad concepts','Visual identity','Fashion creative'],
    resourceLabel:'OPEN THE CANVA FILES',
    resources:[
      {label:'Canva creative file 01',href:'https://canva.link/46rmjv0cq2c7zt1'},
      {label:'Canva creative file 02',href:'https://canva.link/m28uotxjvyltety'},
      {label:'Canva creative file 03',href:'https://canva.link/870gcs81ik1ucjz'},
      {label:'Canva creative file 04',href:'https://canva.link/fanggx4pnvohleq'}
    ],
    highlightsLabel:'EXPLORE THE 11 CREATIVE CONCEPTS',
    highlights:[
      'Zomato · “Craving something?”',
      'Swiggy · “Hungry?”',
      'Blinkit · Groceries in minutes',
      'Apple · Think different',
      'Samsung · Galaxy S24 Ultra',
      'Nike · Just Do It',
      'Puma · Forever Faster',
      'Indianstree · Luxury aesthetic post',
      'Indianstree · New collection arrived',
      'Indianstree · New collection post',
      'Indianstree · Rich patterns post'
    ]
  },
  {
    id:'10',category:'STRATEGY',art:'research',kicker:'ED-TECH / MARKET RESEARCH',name:'Schola Classes',
    descriptor:'From posting announcements to communicating outcomes.',
    description:'An EdTech market-research and content-strategy project focused on student motivations, enrolment messaging and a shift toward aspirational, outcome-led communication.',
    tags:['Market research','EdTech','Content strategy','Campaign planning'],
    actions:[{label:'OPEN MARKET RESEARCH',href:'https://docs.google.com/document/d/14KjqfYJNNI6BWnWsDJkEJoQvbBpW-DmV/edit'}],
    resources:[{label:'Social media strategy & content plan',href:'https://docs.google.com/document/d/1nj909kHTuw0Me1aP4HBViD53PnODNde-/edit'}],
    resourceLabel:'OPEN THE CONTENT PLAN'
  },
  {
    id:'11',category:'STRATEGY',art:'workflow',kicker:'CONTENT SYSTEM / INTERNSHIP',name:'Evepaper',
    descriptor:'A more repeatable way to move from idea to publish.',
    description:'Content strategy and campaign-planning work, including AI-assisted ideation workflows, audience-format research and a consistent approach to social content production.',
    tags:['Content planning','AI-assisted workflow','Research','Campaigns'],
    actions:[{label:'OPEN PROJECT DOCUMENT',href:'https://docs.google.com/document/d/1stmGDs6-k8I6kLyWcuWERziOVYaJ9KHf/edit'}]
  },
  {
    id:'12',category:'STRATEGY',art:'calendar',kicker:'CAMPAIGN PLANNING / INTERNSHIP',name:'iLearnings',
    descriptor:'A calendar built around the audience, not just the date.',
    description:'Campaign-planning and content-calendar work across social channels, with attention to brand voice, audience retention, engagement themes and coordinated publishing.',
    tags:['Content calendar','Campaign planning','Social media','Audience retention'],
    actions:[{label:'OPEN PROJECT DOCUMENT',href:'https://docs.google.com/document/d/1ChcyCywTIqYV1VQuvSaMzev53jgRieeF/edit'}]
  },
  {
    id:'13',category:'STRATEGY',art:'strategy',kicker:'INDEPENDENT CONCEPT / D2C',name:'The Organic D2C Playbook',
    descriptor:'A launch strategy built around trust before transactions.',
    description:'A proposed organic-growth framework for a women’s D2C label: audience definition, three content pillars, short-form storytelling, community engagement and a clear path from discovery to enquiry.',
    tags:['D2C strategy','Audience research','Content pillars','Organic growth'],
    concept:true
  },
  {
    id:'14',category:'VIDEO',art:'edit',kicker:'VIDEO / SELECTED EDIT',name:'Additional Edited Video',
    descriptor:'A standalone sample of the editing and production workflow.',
    description:'An additional video created and edited to showcase short-form content production, pacing and CapCut editing craft.',
    tags:['Video editing','CapCut','Content production'],
    actions:[{label:'WATCH THE VIDEO',href:'https://drive.google.com/file/d/1RNAy16Uj4y1LVWbxKkJk-rpEYMCEMtfP/view'}]
  }
];

const fieldNotes = [
  {label:'HOOK RESEARCH',title:'Viral hook patterns',detail:'Shock openings, curiosity gaps and relatable triggers — three ways to earn the first moment of attention.'},
  {label:'LOCAL GROWTH',title:'The local-business playbook',detail:'Price reveals, product detail and timely updates can make a neighbourhood brand more useful to follow.'},
  {label:'AUDIENCE PSYCHOLOGY',title:'Why people follow local brands',detail:'Trust signals, customer stories and consistency help turn a social page into a reason to visit.'},
  {label:'AI WORKFLOW',title:'Human-led, AI-assisted creation',detail:'Use AI for starting points, then refine the angle, voice and visual until it feels right for the brand.'},
  {label:'BRAND BREAKDOWN',title:'What Schola Classes was missing',detail:'A content rethink from announcement-led posts toward student outcomes, belonging and behind-the-scenes teaching.'},
  {label:'REEL STRATEGY',title:'The first three seconds',detail:'A clear opening frame, movement and an early payoff make short-form storytelling easier to stay with.'}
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
  const links = [['01','Selected work','#work'],['02','Project archive','#projects'],['03','What I do','#services'],['04','The process','#process'],['05','About','#about'],['06','Start a project','#contact']];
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
    <nav className="desktop-nav" aria-label="Main navigation"><a href="#work">WORK</a><a href="#projects">PROJECTS</a><a href="#services">SERVICES</a><a href="#about">ABOUT</a></nav>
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
  const closeCase=useCallback(()=>setActive(null),[]);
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
    <div className="gallery-viewport" ref={viewport}><div className="gallery-track" ref={track}>{cases.map(item=><CasePanel key={item.id} item={item} onOpen={setActive}/>)}</div></div>
    <div className="section-shell gallery-bottom"><div className="gallery-progress"><i/></div><span>SELECT A PROJECT TO OPEN ITS CASE FILE</span></div>
    <AnimatePresence>{active&&<CaseStudy item={active} onClose={closeCase}/>}</AnimatePresence>
  </section>;
}


function ProjectArtwork({type}) {
  const drawings = {
    field:<><path d="M35 274 C135 202 206 204 300 145 S475 64 608 84"/><path d="M28 310 C139 231 220 238 316 177 S486 94 624 115"/><path d="M42 344 C150 263 235 272 332 210 S497 129 640 148"/><path d="M315 252 C283 221 283 187 309 159 C335 186 344 215 315 252Z"/><path d="M315 252 C349 219 380 212 409 226 C389 257 354 268 315 252Z"/><path d="M315 252 L315 300"/><circle cx="315" cy="154" r="72" opacity=".35"/></>,
    pack:<><path d="M220 74 L405 42 L539 115 L354 149Z"/><path d="M220 74 V266 L354 342 V149"/><path d="M354 149 L539 115 V302 L354 342"/><path d="M405 42 V135"/><path d="M258 113 L391 186 L506 164"/><path d="M258 160 L391 232 L506 210"/><path d="M258 207 L391 278 L506 255"/><path d="M117 96 H188 M117 125 H188 M117 154 H188" opacity=".5"/><path d="M90 236 H187 M90 265 H187" opacity=".5"/></>,
    voice:<><circle cx="320" cy="176" r="116"/><circle cx="320" cy="176" r="82" opacity=".55"/><circle cx="320" cy="176" r="48" opacity=".35"/><path d="M91 176 H184 L211 128 L251 225 L290 93 L326 259 L367 136 L400 210 L430 176 H548"/><path d="M320 292 V333 M268 334 H372"/></>,
    fashion:<><path d="M244 80 C259 109 277 125 320 127 C363 125 381 109 396 80 L453 121 L410 183 L384 165 L422 313 H218 L256 165 L230 183 L187 121Z"/><path d="M244 80 C270 58 294 52 320 52 C346 52 370 58 396 80"/><path d="M320 127 V311"/><path d="M255 192 C297 212 343 212 385 192"/><path d="M135 304 C194 270 231 257 264 250 M505 304 C446 270 409 257 376 250" opacity=".45"/></>,
    fabric:<><path d="M153 73 C250 100 245 177 338 174 C434 171 417 83 516 74"/><path d="M112 127 C222 158 232 247 333 243 C439 239 436 155 556 137"/><path d="M94 198 C209 226 234 306 339 306 C451 306 475 225 573 206"/><path d="M188 45 C212 116 184 159 142 177 M454 42 C432 115 458 156 500 180"/><path d="M319 62 C289 105 294 144 320 169 C346 144 351 105 319 62Z"/><path d="M319 169 V314"/></>,
    film:<><rect x="91" y="69" width="458" height="232" rx="4"/><path d="M91 112 H549 M91 258 H549"/><path d="M132 69 V112 M180 69 V112 M228 69 V112 M276 69 V112 M324 69 V112 M372 69 V112 M420 69 V112 M468 69 V112 M516 69 V112"/><path d="M132 258 V301 M180 258 V301 M228 258 V301 M276 258 V301 M324 258 V301 M372 258 V301 M420 258 V301 M468 258 V301 M516 258 V301"/><circle cx="320" cy="185" r="56"/><path d="M301 151 L357 185 L301 219Z"/></>,
    brew:<><circle cx="320" cy="183" r="124"/><path d="M218 132 H397 V245 C397 279 370 302 337 302 H280 C247 302 218 279 218 245Z"/><path d="M397 156 H430 C467 156 467 222 430 222 H397"/><path d="M256 103 C242 80 263 67 251 45 M311 103 C297 80 318 67 306 45 M365 103 C351 80 372 67 360 45"/><path d="M250 178 H367" opacity=".55"/><path d="M114 326 H525" opacity=".35"/></>,
    horizon:<><circle cx="436" cy="110" r="56"/><path d="M47 235 C137 178 200 182 280 232 C358 280 435 277 594 190"/><path d="M36 265 C150 209 222 216 296 258 C375 302 458 300 615 226"/><path d="M70 302 H577"/><path d="M123 174 L170 130 L216 174 M450 245 L500 199 L550 245"/><path d="M436 36 V10 M358 110 H332 M540 110 H514" opacity=".5"/></>,
    design:<><rect x="96" y="56" width="188" height="116"/><rect x="314" y="56" width="230" height="116"/><rect x="96" y="194" width="136" height="126"/><rect x="252" y="194" width="136" height="126"/><rect x="408" y="194" width="136" height="126"/><path d="M115 148 L156 87 L196 119 L243 78"/><circle cx="429" cy="112" r="36"/><path d="M314 144 H515 M116 293 H209 M272 293 H367 M428 293 H525"/><path d="M145 56 V172 M365 56 V172" opacity=".35"/></>,
    research:<><rect x="146" y="54" width="350" height="252" rx="2"/><path d="M184 102 H458 M184 143 H414 M184 184 H438 M184 225 H378"/><circle cx="449" cy="258" r="27"/><path d="M449 231 V285 M422 258 H476"/><path d="M103 100 H132 M103 142 H132 M103 184 H132 M103 226 H132"/></>,
    workflow:<><circle cx="173" cy="180" r="43"/><circle cx="320" cy="96" r="34"/><circle cx="469" cy="180" r="43"/><circle cx="320" cy="276" r="34"/><path d="M212 159 L288 116 M352 116 L430 159 M430 201 L352 255 M288 255 L212 201"/><path d="M160 180 H186 M320 77 V115 M451 180 H487 M320 257 V295"/><path d="M286 179 L319 151 L353 179 L319 209Z"/></>,
    calendar:<><rect x="132" y="64" width="378" height="244" rx="4"/><path d="M132 122 H510 M213 64 V122 M429 64 V122"/><path d="M196 159 H240 M281 159 H325 M366 159 H410 M196 201 H240 M281 201 H325 M366 201 H410 M196 243 H240 M281 243 H325 M366 243 H410"/><rect x="361" y="194" width="53" height="58" opacity=".45"/><path d="M182 42 V84 M460 42 V84"/></>,
    strategy:<><path d="M112 274 C166 274 175 214 230 214 H316 C375 214 372 136 431 136 H526"/><path d="M112 274 V101 H214 M230 214 V105 H316 M431 136 V65 H527"/><circle cx="112" cy="274" r="10"/><circle cx="230" cy="214" r="10"/><circle cx="431" cy="136" r="10"/><circle cx="526" cy="65" r="10"/><path d="M98 101 H214 M300 105 H316 M511 65 H540" opacity=".45"/></>,
    edit:<><rect x="103" y="72" width="434" height="218"/><path d="M103 121 H537 M103 241 H537"/><path d="M150 72 V121 M196 72 V121 M242 72 V121 M288 72 V121 M334 72 V121 M380 72 V121 M426 72 V121 M472 72 V121 M518 72 V121"/><path d="M150 241 V290 M196 241 V290 M242 241 V290 M288 241 V290 M334 241 V290 M380 241 V290 M426 241 V290 M472 241 V290 M518 241 V290"/><path d="M151 181 H243 L271 146 L300 217 L337 169 H488"/><circle cx="492" cy="181" r="18"/></>
  };
  return <svg className="archive-art-svg" viewBox="0 0 640 360" aria-hidden="true" focusable="false">
    <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">{drawings[type] || drawings.strategy}</g>
  </svg>;
}

function ProjectCard({item}) {
  return <article className={'archive-card archive-card-'+item.art} data-reveal>
    <div className="archive-art">
      <div className="archive-art-top"><span>{item.kicker}</span><span>{item.id} / 14</span></div>
      <ProjectArtwork type={item.art}/>
      <span className="archive-art-bottom">{item.descriptor}</span>
    </div>
    <div className="archive-card-copy">
      <div className="archive-card-meta"><span>{item.category} / SELECTED PROJECT</span>{item.concept&&<span className="archive-concept">CONCEPT</span>}</div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      <div className="archive-tags">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
      {item.highlights?.length>0&&<details className="archive-resources">
        <summary><span>{item.highlightsLabel||'EXPLORE THE WORK'}</span><ArrowUpRight size={13}/></summary>
        <div className="archive-highlight-list">{item.highlights.map((line,index)=><span key={line}><i>{String(index+1).padStart(2,'0')}</i>{line}</span>)}</div>
      </details>}
      {item.resources?.length>0&&<details className="archive-resources">
        <summary><span>{item.resourceLabel||'OPEN PROJECT RESOURCES'} <i>({item.resources.length})</i></span><ArrowUpRight size={13}/></summary>
        <div className="archive-resource-list">{item.resources.map((resource,index)=><a href={resource.href} key={resource.href+index} target="_blank" rel="noreferrer"><span>{resource.label}</span><ArrowUpRight size={12}/></a>)}</div>
      </details>}
      {item.actions?.length>0&&<div className="archive-actions">{item.actions.map(action=><a href={action.href} key={action.href} target="_blank" rel="noreferrer">{action.label}<ArrowUpRight size={13}/></a>)}</div>}
    </div>
  </article>;
}

function ProjectArchive() {
  const [filter,setFilter]=useState('ALL');
  const filters=[['ALL','ALL WORK'],['TECH','TECH'],['SOCIAL','SOCIAL'],['VIDEO','VIDEO'],['DESIGN','DESIGN'],['STRATEGY','STRATEGY']];
  const visible=filter==='ALL'?archiveProjects:archiveProjects.filter(item=>item.category===filter);
  return <section className="project-archive" id="projects">
    <div className="section-shell">
      <div className="section-kicker"><span>02 / PROJECT ARCHIVE</span><span>STRATEGY / TECHNOLOGY / CONTENT / DESIGN</span></div>
      <div className="archive-heading">
        <div><span className="section-overline">THE WORK BEYOND THE FEED</span><h2>Many forms.<br/><em>One point of view.</em></h2></div>
        <p>From software prototypes and brand platforms to edited films, campaign systems and visual experiments. A wider record of the work, with original project links and source material where available.</p>
      </div>
      <div className="archive-toolbar">
        <div className="archive-filters" role="group" aria-label="Filter projects by discipline">
          {filters.map(([key,label])=><button type="button" key={key} onClick={()=>setFilter(key)} aria-pressed={filter===key}>{label}</button>)}
        </div>
        <a className="archive-pages-link" href="https://drive.google.com/file/d/1tl3dpud61WA5s3bZjSYtR7EUuzUfhwv-/view" target="_blank" rel="noreferrer">OPEN SOCIAL PAGE ARCHIVE <ArrowUpRight size={13}/></a>
      </div>
      <div className="archive-grid" aria-live="polite">
        {visible.map(item=><ProjectCard item={item} key={item.id}/>)}
      </div>
      <div className="archive-footline"><span>{String(visible.length).padStart(2,'0')} PROJECTS IN VIEW</span><span>SELECT A RESOURCE TO EXPLORE THE ORIGINAL WORK <ArrowUpRight size={12}/></span></div>
      <div className="field-notes">
        <div className="field-notes-heading"><span className="section-overline">RESEARCH / OBSERVATIONS / EXPERIMENTS</span><h3>Notes from the work.</h3><p>Short strategic studies and creative principles developed alongside the projects.</p></div>
        <div className="field-notes-grid">{fieldNotes.map((note,index)=><article className="field-note" key={note.title}><span>{String(index+1).padStart(2,'0')} / {note.label}</span><h4>{note.title}</h4><p>{note.detail}</p></article>)}</div>
      </div>
    </div>
  </section>;
}

function Services() {
  return <section className="services-section section-shell" id="services">
    <div className="section-kicker"><span>03 / WHAT I DO</span><span>FOCUSED ON THE WORK THAT MOVES A BUSINESS</span></div>
    <div className="services-heading"><h2><span className="heading-line-wrap"><span className="heading-line">Make every</span></span><span className="heading-line-wrap"><em className="heading-line">touchpoint</em></span><span className="heading-line-wrap"><span className="heading-line">count.</span></span></h2><p>Not a list of buzzwords. A practical set of services for businesses that want a better presence online — and a clearer path from attention to enquiry.</p></div>
    <div className="services-list">{services.map(service=><div className="service-row" data-reveal key={service.n} tabIndex="0" data-cursor="EXPLORE"><span className="service-number">{service.n}</span><div className="service-main"><h3>{service.title}</h3><p>{service.detail}</p></div><span className="service-plus"><Plus size={17}/></span></div>)}</div>
    <div className="services-footnote"><span>STRATEGY BEFORE OUTPUT.</span><span>CLARITY BEFORE CONTENT.</span></div>
  </section>;
}

function Process() {
  return <section className="process-section" id="process"><div className="process-curtain process-curtain-left" aria-hidden="true"/><div className="process-curtain process-curtain-right" aria-hidden="true"/><div className="section-shell">
    <div className="section-kicker"><span>04 / THE PROCESS</span><span>THOUGHTFUL, CLEAR, REPEATABLE</span></div>
    <div className="process-heading"><h2><span className="heading-line-wrap"><span className="heading-line">Good work</span></span><span className="heading-line-wrap"><span className="heading-line">has a <em>rhythm.</em></span></span></h2><p>Small, deliberate steps. A shared understanding of what we are trying to do — and what success should look like.</p></div>
    <div className="process-list">{steps.map(([n,title,detail])=><div className="process-row" data-reveal key={n}><span className="process-number">{n}</span><h3>{title}</h3><p>{detail}</p><span className="process-mark">↗</span></div>)}</div>
  </div></section>;
}

function Experience() {
  return <section className="experience-section section-shell"><div className="section-kicker"><span>05 / EXPERIENCE</span><span>LEARNING BY DOING</span></div>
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
  return <section className="about-section section-shell" id="about"><div className="section-kicker"><span>06 / ABOUT</span><span>A PERSON, NOT A DECK</span></div>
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
  const submit=e=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const subject='Project enquiry — '+(data.get('business')||data.get('name')||'Ambkeshwar Digital');
    const body=['Name: '+data.get('name'),'Email: '+data.get('email'),'Business: '+(data.get('business')||'Not provided'),'','Project brief:',data.get('brief')].join('\n');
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
        <div className="form-row"><label>YOUR NAME<input name="name" autoComplete="name" required placeholder="Name"/></label><label>EMAIL ADDRESS<input name="email" type="email" autoComplete="email" required placeholder="you@business.com"/></label></div>
        <label>BUSINESS / BRAND<input name="business" autoComplete="organization" placeholder="Your brand"/></label>
        <label>WHAT DO YOU HAVE IN MIND?<textarea name="brief" rows="3" required placeholder="A few lines about the project, the challenge or the idea…"/></label>
        <button className="form-submit magnetic" data-magnetic type="submit">SEND THE BRIEF <ArrowUpRight size={17}/></button>
        <small className="form-note">This opens a pre-filled email in your mail app. Nothing is stored on this website.</small>
      </form>
    </div>
    <div className="contact-bottomline"><span>GOOD WORK STARTS WITH A GOOD CONVERSATION.</span><span>AMBKESHWAR DIGITAL <i>© 2026</i></span></div>
  </div></section>;
}

function Footer() {
  return <footer className="site-footer section-shell"><div className="footer-main"><BrandMark/><p>Thoughtful digital marketing<br/>for businesses worth noticing.</p>
    <div className="footer-socials"><a href="https://www.linkedin.com/in/ambkeshwargupta" target="_blank" rel="noreferrer"><Linkedin size={13}/> LINKEDIN <ArrowUpRight size={12}/></a></div>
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
    <main><Hero isSmall={isSmall} isReady={loaded}/><ProofStrip/><Marquee/><Work/><ProjectArchive/><Services/><Process/><Experience/><ReviewAndFaq/><About/><Contact/></main>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Request a free profile review on WhatsApp"><MessageCircle size={20}/><span>LET'S TALK</span></a>
    <Footer/>
  </div>;
}
