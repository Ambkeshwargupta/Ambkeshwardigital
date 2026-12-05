import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Check, Command,
  Github, Instagram, Layers3, Menu, MoveUpRight, Play, Sparkles, X,
  Zap, Code2, Palette, Video, Globe2, Plus, Orbit
} from 'lucide-react';
import SignalScene from './SignalScene.jsx';

const projects = [
  {
    id: '01', name: 'OfferShield', category: 'TRUST / AI PRODUCT',
    description: 'A verification layer for the opportunities shaping early careers. Helping students look beyond a polished offer letter.',
    tags: ['AI', 'Verification', 'Product design'], link: 'https://github.com/Ambkeshwargupta/OfferShield',
    theme: 'shield', note: 'BUILT TO QUESTION THE UNQUESTIONED.'
  },
  {
    id: '02', name: 'OmniMedia', category: 'CREATIVE AI / PLATFORM',
    description: 'An AI-powered creative playground bringing multiple content tools into one expressive workflow.',
    tags: ['Generative AI', 'Creative tools', 'Platform'], link: 'https://omnimedia.allcognix.com/',
    theme: 'omni', note: 'ONE SPACE. MANY WAYS TO CREATE.'
  },
  {
    id: '03', name: 'FasalSathi AI', category: 'AGRI-TECH / INTELLIGENCE',
    description: 'Crop disease intelligence and weather-aware insights, designed to turn complex signals into useful decisions for the field.',
    tags: ['AI', 'Agriculture', 'SIH 2026'], link: 'https://newcoder355.github.io/fasal-sathi-/#language',
    theme: 'fasal', note: 'TECHNOLOGY WITH ITS FEET ON THE GROUND.'
  },
  {
    id: '04', name: 'PackWise AI', category: 'SUSTAINABILITY / SIH',
    description: 'A smarter approach to food-packaging recommendations, connecting practical needs with more thoughtful material choices.',
    tags: ['AI', 'Packaging', 'SIH 2026'], link: 'https://github.com/Ambkeshwargupta',
    theme: 'pack', note: 'A BETTER QUESTION FOR EVERY PACKAGE.'
  }
];

const disciplines = [
  { n: '01', icon: Code2, title: 'Build the thing.', text: 'AI products, prototypes, interfaces and experiments. From a rough question to something people can actually use.', label: 'PRODUCT / TECHNOLOGY' },
  { n: '02', icon: Video, title: 'Make it move.', text: 'Video storytelling, content systems and creative direction designed to earn attention, not interrupt it.', label: 'STORY / CONTENT' },
  { n: '03', icon: Palette, title: 'Make it matter.', text: 'Digital strategy, brand thinking and community-led growth with people at the centre.', label: 'GROWTH / COMMUNITY' }
];

const collaborators = ['Afthonia Lab', 'Xportlane', 'Evepaper', 'Schola Classes', 'iLearnings', 'Mentor Sir'];

function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const label = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia('(pointer:fine)').matches;
    if (!fine) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = e => { x = e.clientX; y = e.clientY; };
    const over = e => {
      const target = e.target.closest('a,button,[data-cursor]');
      if (target && ring.current) {
        ring.current.classList.add('is-active');
        if (label.current) label.current.textContent = target.dataset.cursor || (target.tagName === 'BUTTON' ? 'CLICK' : 'OPEN');
      }
    };
    const out = e => {
      if (e.target.closest('a,button,[data-cursor]') && !e.relatedTarget?.closest('a,button,[data-cursor]')) {
        ring.current?.classList.remove('is-active');
      }
    };
    const tick = () => {
      rx += (x - rx) * .17; ry += (y - ry) * .17;
      if (ring.current) ring.current.style.transform = 'translate3d(' + (rx - 23) + 'px,' + (ry - 23) + 'px,0)';
      if (dot.current) dot.current.style.transform = 'translate3d(' + (x - 3) + 'px,' + (y - 3) + 'px,0)';
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
    };
  }, []);
  return <><div className="cursor-dot" ref={dot}/><div className="cursor-ring" ref={ring}><span ref={label}>OPEN</span></div></>;
}

function Brand() {
  return <a className="brand" href="#top" aria-label="Ambkeshwar Gupta, back to top">
    <span className="brand-icon">A<span>✳</span></span>
    <span className="brand-text">AMBKESHWAR<br/>GUPTA<span className="brand-dot">®</span></span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['01', 'WORK', '#work'], ['02', 'PLAYGROUND', '#playground'], ['03', 'ABOUT', '#about'], ['04', 'CONTACT', '#contact']];
  return <header className="site-header">
    <Brand/>
    <nav className="nav-links">{links.map(([num, name, href]) => <a href={href} key={num}><small>{num}</small>{name}</a>)}</nav>
    <div className="header-end"><span className="live-pill"><i/> OPEN TO GOOD IDEAS</span><button className="menu-toggle" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
    <AnimatePresence>{open && <motion.div className="mobile-nav" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{links.map(([num,name,href]) => <a href={href} key={num} onClick={() => setOpen(false)}><small>{num}</small>{name}<ArrowUpRight/></a>)}</motion.div>}</AnimatePresence>
  </header>;
}

function Hero() {
  const [typed, setTyped] = useState(false);
  useEffect(() => { const t = setTimeout(() => setTyped(true), 300); return () => clearTimeout(t); }, []);
  return <section className="hero" id="top">
    <div className="hero-gridlines"/>
    <div className="hero-kicker"><span>INDEPENDENT MIND / DIGITAL PLAYGROUND</span><span>REWA, INDIA <b>↗</b> WORLDWIDE</span></div>
    <div className="hero-layout">
      <div className="hero-copy">
        <motion.div className="hero-role" initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:.25,duration:.7}}><span className="role-dash"/> CREATIVE TECHNOLOGIST · PRODUCT BUILDER</motion.div>
        <h1 aria-label="Ideas don't sit still"><span className="hero-line" data-text="IDEAS">IDEAS</span><span className="hero-line hero-line-outline" data-text="DON'T">DON'T</span><span className="hero-line hero-line-last"><i>SIT</i> <b>STILL<span>✳</span></b></span></h1>
        <motion.p className="hero-summary" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.8,duration:.7}}>I’m Ambkeshwar. I turn curiosity into <strong>products, stories and digital experiences</strong> — somewhere between technology, creativity and a very healthy disregard for “the usual way”.</motion.p>
        <motion.div className="hero-ctas" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:1,duration:.7}}>
          <a className="cta-acid" href="#work">EXPLORE THE WORK <ArrowDownRight size={18}/></a>
          <a className="cta-quiet" href="#about">GET TO KNOW ME <ArrowUpRight size={16}/></a>
        </motion.div>
      </div>
      <div className="hero-visual">
        <div className="visual-cross cross-one">+</div><div className="visual-cross cross-two">+</div>
        <div className="visual-stamp stamp-top">FIG 001 <i>—</i> FORM IN MOTION</div>
        <SignalScene/>
        <div className="visual-orbit-label orbit-left">THINK<br/>BEYOND.</div>
        <div className="visual-orbit-label orbit-right">MAKE<br/>REAL.</div>
        <div className="visual-caption"><span>AN INTERACTIVE STUDY</span><span>OF IDEAS TAKING SHAPE ↗</span></div>
      </div>
    </div>
    <div className="hero-footer"><span><i className="scroll-dot"/> SCROLL TO EXPLORE</span><div className="hero-scroll-track"><i/></div><span>PORTFOLIO / 2026</span></div>
    <div className="hero-side-label">SCROLL TO DISCOVER <b>↓</b></div>
    <div className="hero-index">AG—001</div>
  </section>;
}

function Ticker() {
  const words = ['THINK WEIRD', 'BUILD USEFUL', 'MAKE BEAUTIFUL', 'STAY CURIOUS'];
  return <div className="ticker" aria-label="Think weird, build useful, make beautiful, stay curious"><div className="ticker-track">{Array.from({length:4},(_,i)=><span key={i}>{words.map((w,j)=><React.Fragment key={w}>{w}<b>✳</b></React.Fragment>)}</span>)}</div></div>;
}

function ProjectVisual({theme}) {
  if (theme === 'shield') return <div className="project-visual visual-shield"><div className="shield-grid"/><div className="shield-orbit orbit-a"/><div className="shield-orbit orbit-b"/><div className="shield-object"><div className="shield-check"><Check/></div></div><div className="visual-word visual-word-left">TRUST<br/>IS A<br/><em>FEATURE.</em></div><span className="visual-micro">IDENTITY / SIGNAL / PROOF</span><div className="scanline"/></div>;
  if (theme === 'omni') return <div className="project-visual visual-omni"><div className="omni-sun"/><div className="omni-loop loop-a"/><div className="omni-loop loop-b"/><div className="omni-loop loop-c"/><div className="omni-core">✳</div><div className="visual-word visual-word-light">CREATE<br/>YOUR<br/><em>OWN RULES.</em></div><span className="visual-micro">CREATIVE SYSTEM / 001</span><div className="omni-label">OMNI<br/>MEDIA</div></div>;
  if (theme === 'fasal') return <div className="project-visual visual-fasal"><div className="fasal-sun"/><div className="fasal-mountain mountain-a"/><div className="fasal-mountain mountain-b"/><div className="field-lines">{Array.from({length:11},(_,i)=><i key={i}/>)}</div><div className="fasal-pin">↗</div><div className="visual-word">GROW<br/><em>FORWARD.</em></div><span className="visual-micro">FIELD INTELLIGENCE / 001</span></div>;
  return <div className="project-visual visual-pack"><div className="pack-orbit"/><div className="pack-box"><i/><b/><span/></div><div className="pack-leaf">✳</div><div className="visual-word">LESS<br/>WASTE.<br/><em>MORE THOUGHT.</em></div><span className="visual-micro">MATERIAL THINKING / 001</span></div>;
}

function ProjectCard({project,index}) {
  return <motion.article className={'project-card project-'+project.theme} initial={{opacity:0,y:70,rotate: index%2 ? 1.5 : -1.5}} whileInView={{opacity:1,y:0,rotate:0}} viewport={{once:true,amount:.14}} transition={{duration:.8,ease:[.2,.7,.2,1]}}>
    <a href={project.link} target="_blank" rel="noreferrer" className="project-link" data-cursor="VIEW CASE">
      <div className="project-topline"><span>{project.id} / 04</span><span>{project.category}</span><span className="project-arrow"><ArrowUpRight size={18}/></span></div>
      <ProjectVisual theme={project.theme}/>
      <div className="project-bottom">
        <div><h3>{project.name}<sup>↗</sup></h3><p>{project.description}</p></div>
        <div className="project-tags">{project.tags.map(t=><span key={t}>{t}</span>)}</div>
      </div>
      <div className="project-note">{project.note}</div>
    </a>
  </motion.article>;
}

function Work() {
  return <section className="work section-pad" id="work">
    <div className="section-topline"><span>01 / SELECTED WORK</span><span>A FEW THINGS OUT IN THE WORLD <ArrowDownRight size={15}/></span></div>
    <div className="work-heading"><h2>LESS TALK.<br/><em>MORE</em> <span>MAKING.</span></h2><p>Different problems. Different mediums. One consistent obsession: making the internet a more interesting place to be.</p></div>
    <div className="work-grid">{projects.map((p,i)=><ProjectCard key={p.id} project={p} index={i}/>)}</div>
    <div className="work-bottomline"><span>FOUR PROJECTS. MANY MORE QUESTIONS.</span><a href="https://github.com/Ambkeshwargupta" target="_blank" rel="noreferrer">OPEN THE GITHUB ARCHIVE <ArrowUpRight size={16}/></a></div>
  </section>;
}

function Playground() {
  return <section className="playground section-pad" id="playground">
    <div className="section-topline"><span>02 / THE PLAYGROUND</span><span>NOT JUST ONE THING. NEVER JUST ONE THING.</span></div>
    <div className="playground-intro"><h2>ONE BRAIN.<br/><em>THREE</em> <span>MODES.</span></h2><p>My favourite work happens at the intersections. The code, the craft, the conversation — all part of the same process.</p></div>
    <div className="discipline-grid">{disciplines.map(({n,icon:Icon,title,text,label},i)=><motion.article className={'discipline-card discipline-'+n} key={n} initial={{opacity:0,y:55}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.12,duration:.7}}><div className="discipline-meta"><span>{n} / 03</span><span>{label}</span></div><div className="discipline-art"><div className="discipline-art-ring ring-one"/><div className="discipline-art-ring ring-two"/><div className="discipline-icon"><Icon size={34}/></div><span className="discipline-art-word">{n==='01'?'BUILD':n==='02'?'STORY':'GROW'}</span></div><h3>{title}</h3><p>{text}</p><div className="discipline-foot"><span>AMBKESHWAR DIGITAL</span><ArrowUpRight size={17}/></div></motion.article>)}</div>
    <div className="voice-feature"><div className="voice-emblem"><span>HV</span><i>✳</i></div><div className="voice-copy"><span>AN INDEPENDENT MEDIA INITIATIVE</span><h3>HER VOICE<br/><em>Media.</em></h3><p>A space for women's voices, empowerment and conversations that deserve a bigger stage.</p></div><a href="https://www.instagram.com/her_voice_media/" target="_blank" rel="noreferrer" data-cursor="VISIT">VISIT THE CHANNEL <ArrowUpRight size={20}/></a><div className="voice-ghost">VOICE</div></div>
  </section>;
}

function About() {
  const skills = ['AI EXPERIMENTATION','PRODUCT THINKING','CREATIVE TECHNOLOGY','DIGITAL GROWTH','BRAND STORYTELLING','COMMUNITY BUILDING'];
  return <section className="about section-pad" id="about">
    <div className="section-topline"><span>03 / THE HUMAN BEHIND IT</span><span>STILL LEARNING. ALWAYS BUILDING.</span></div>
    <div className="about-layout">
      <div className="about-title"><span className="about-eyebrow">A LITTLE CONTEXT</span><h2>CURIOUS<br/>BY DEFAULT.<br/><em>BUILDER</em><br/>BY CHOICE.</h2><div className="about-asterisk">✳</div></div>
      <div className="about-body"><p className="about-lead">I like the space where a big idea meets its first working version.</p><p>I'm a multidisciplinary creator exploring AI-powered products, creative technology, digital marketing and community-led growth. I enjoy learning out loud, connecting unexpected dots and making ambitious ideas feel tangible.</p><p>Not here to collect buzzwords. Here to build, experiment, collaborate and keep getting better.</p><div className="skill-cloud">{skills.map((s,i)=><span key={s}><b>0{i+1}</b>{s}</span>)}</div><a className="about-link" href="https://github.com/Ambkeshwargupta" target="_blank" rel="noreferrer">A CLOSER LOOK AT MY WORK <ArrowUpRight size={17}/></a></div>
    </div>
    <div className="collab-strip"><div className="collab-intro"><span>LEARNING THROUGH COLLABORATION</span><p>Teams, brands and people I've worked with.</p></div><div className="collab-list">{collaborators.map((c,i)=><span key={c}>{c}{i!==collaborators.length-1&&<b>✳</b>}</span>)}</div></div>
    <div className="recognition-strip"><div className="recognition-symbol"><Layers3 size={25}/></div><div><span>HACKATHON / PROTOTYPE DEVELOPMENT / 2026</span><h3>Ideas tested beyond the screen.</h3><p>FasalSathi AI and PackWise AI — concepts developed for the SIH 2026 internal hackathon at SATI Vidisha.</p></div><span className="recognition-mark">SIH<br/>26</span></div>
  </section>;
}

function Contact() {
  return <section className="contact section-pad" id="contact">
    <div className="contact-topline"><span>04 / YOUR TURN</span><span>NO BORING BRIEFS, PLEASE.</span></div>
    <div className="contact-title"><span>GOT A</span><h2>GOOD<br/><em>WHAT IF?</em></h2><span className="contact-spark">✳</span></div>
    <div className="contact-bottom"><p>Have a project, a collaboration, an opportunity or a wonderfully strange idea? Let’s put something interesting into the world.</p><a href="https://github.com/Ambkeshwargupta" target="_blank" rel="noreferrer" className="contact-button" data-cursor="LET'S GO">LET'S MAKE IT HAPPEN <ArrowUpRight size={22}/></a></div>
    <div className="contact-orbit">GOOD<br/>THINGS<br/>HAPPEN<br/>HERE.</div>
  </section>;
}

function Footer() {
  return <footer className="footer"><div className="footer-top"><Brand/><div className="footer-socials"><a href="https://github.com/Ambkeshwargupta" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={13}/></a><a href="https://www.instagram.com/her_voice_media/" target="_blank" rel="noreferrer"><Instagram size={16}/> HER VOICE <ArrowUpRight size={13}/></a></div><a className="back-top" href="#top">BACK TO THE TOP ↑</a></div><div className="footer-bottom"><span>© 2026 AMBKESHWAR GUPTA</span><span>BUILT WITH CURIOSITY & TOO MANY TABS OPEN.</span><span>INDIA / 23.5° N</span></div></footer>;
}

function CommandPalette() {
  const [open,setOpen]=useState(false),[query,setQuery]=useState('');
  const items=useMemo(()=>[['Selected work','#work'],['Creative playground','#playground'],['About Ambkeshwar','#about'],['Start a conversation','#contact'],['GitHub profile','https://github.com/Ambkeshwargupta'],['HER VOICE Media','https://www.instagram.com/her_voice_media/']],[]);
  const filtered=items.filter(([t])=>t.toLowerCase().includes(query.toLowerCase()));
  useEffect(()=>{const fn=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(v=>!v)}if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn)},[]);
  useEffect(()=>{if(open)setQuery('')},[open]);
  return <><button className="quick-nav" onClick={()=>setOpen(true)} aria-label="Open quick navigation"><Command size={14}/><span>QUICK NAV</span><kbd>⌘ K</kbd></button><AnimatePresence>{open&&<motion.div className="palette-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setOpen(false)}><motion.div className="palette" initial={{y:22,scale:.96}} animate={{y:0,scale:1}} exit={{y:12,scale:.98}} onClick={e=>e.stopPropagation()}><div className="palette-heading"><span>WHERE TO?</span><kbd>ESC</kbd></div><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find your way around…"/>{filtered.map(([t,h])=><a href={h} key={t} onClick={()=>setOpen(false)}>{t}<ArrowUpRight size={16}/></a>)}{!filtered.length&&<p>No matches. Try another search.</p>}</motion.div></motion.div>}</AnimatePresence></>;
}

export default function App() {
  const {scrollYProgress}=useScroll();
  const progress=useSpring(scrollYProgress,{stiffness:110,damping:28,restDelta:.001});
  useEffect(()=>{
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduced)return;
    let lenis,raf,alive=true;
    import('lenis').then(({default:Lenis})=>{if(!alive)return;lenis=new Lenis({duration:1.15,smoothWheel:true,wheelMultiplier:.85});const frame=t=>{lenis?.raf(t);raf=requestAnimationFrame(frame)};raf=requestAnimationFrame(frame)});
    return()=>{alive=false;cancelAnimationFrame(raf);lenis?.destroy()};
  },[]);
  useEffect(()=>{
    const nodes=[...document.querySelectorAll('[data-reveal]')];
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{threshold:.14});
    nodes.forEach(n=>io.observe(n));return()=>io.disconnect();
  },[]);
  return <div className="site-shell"><div className="grain-overlay"/><motion.div className="reading-progress" style={{scaleX:progress}}/><Header/><main><Hero/><Ticker/><Work/><Playground/><About/><Contact/></main><Footer/><CommandPalette/><Cursor/></div>;
}
