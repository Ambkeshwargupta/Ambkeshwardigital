
import React,{useEffect,useRef,useState} from 'react';
import mediaVariants from './generated-media.json';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowDown,ArrowRight,ArrowUpRight,ArrowLeft,Menu,X,Instagram,Linkedin,Github,Mail,MessageCircle,Download,Play,ExternalLink,Compass,Target,Clapperboard,TrendingUp,Users,BookOpen,Palette,Search,Quote,ChevronRight,Database,Gauge,RefreshCw,Layers,GitBranch,Table2,Network,Cloud,ShieldCheck,Globe,Bot,Languages,Mic,Eye,Sparkles,Server,CornerDownLeft,Copy} from 'lucide-react';
gsap.registerPlugin(ScrollTrigger);

const media=file=>import.meta.env.BASE_URL+'media/'+file;
const responsiveMediaSet=file=>{
const variants=mediaVariants[file]||[];
return variants.map(variant=>media(variant.src)+' '+variant.width+'w').join(', ');
};
function Img({file,alt,className='',loading='lazy',sizes='(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 720px',innerRef,fetchPriority,style}){
const srcSet=responsiveMediaSet(file);
const image=<img ref={innerRef} className={className} src={media(file)} alt={alt} loading={loading} decoding="async" fetchPriority={fetchPriority} style={style}/>;
return srcSet?<picture className="responsive-media"><source type="image/webp" srcSet={srcSet} sizes={sizes}/>{image}</picture>:image;
}
const resumeUrl=import.meta.env.BASE_URL+'Ambkeshwar_Gupta_Resume.docx';
const apiBase=(import.meta.env.VITE_API_BASE_URL||'').replace(/\/+$/,'');
const email='official.ambkeshwargupta@gmail.com';
const whatsapp='https://wa.me/918109669064?text=Hi%20Ambkeshwar%2C%20I%27d%20like%20to%20discuss%20a%20project.';

const projects=[
{id:'01',slug:'dheeraj-jewellers',name:'Dheeraj Jewellers',category:'Retail & Jewellery',sector:'JEWELLERY · REWA',city:'Rewa, Madhya Pradesh',image:'brands/dheeraj-jewellers-profile.jpg',alt:'Dheeraj Jewellers Instagram profile and content grid',instagram:'https://www.instagram.com/dheerajjewellersrewa/',summary:'A clearer digital shop window for a local jewellery business.',result:'510+ followers · original portfolio capture',role:'Social media management · Content planning',challenge:'A local jeweller needed a more useful social presence that could build familiarity and help customers discover the store and its products.',direction:'Product-led storytelling paired with practical gold and silver information, jewellery education and recognisable local context.',work:['Gold and silver rate-led posts that give people a reason to return.','Educational reels that make product knowledge easier to understand.','Product showcases built around detail, trust and local relevance.']},
{id:'02',slug:'rama-cloth-store',name:'Rama Cloth Store',category:'Retail & Fashion',sector:'FASHION · RETAIL',city:'Jawa, Madhya Pradesh',image:'brands/rama-cloth-store-profile.jpg',alt:'Rama Cloth Store Instagram profile and content grid',instagram:'https://www.instagram.com/rama_cloth_store_jawa/',summary:'A neighbourhood store turned into a more active digital storefront.',result:'4K+ followers · original portfolio capture',role:'Content planning · Reels · Page management',challenge:'A small-town clothing store needed to make its collection easier to discover and give people useful reasons to visit the physical store.',direction:'Collection-led reels, price-reveal formats and direct walk-in prompts that connect the social feed with the store.',work:['Saree and collection reels shaped around what customers want to see.','Price-reveal formats that make product discovery direct.','Walk-in calls to action connecting the feed with the store.']},
{id:'03',slug:'priya-makeover',name:'Priya Makeover',category:'Beauty & Personal Brand',sector:'BEAUTY · JAWA',city:'Jawa, Madhya Pradesh',image:'brands/priya-makeover-profile.jpg',alt:'Priya Makeover Instagram profile and content grid',instagram:'https://www.instagram.com/priya_makerover_jawa/',summary:'Making a makeup artist’s work, expertise and personality easier to discover.',result:'3.5K+ followers · original portfolio capture',role:'Social media · Bridal content · Short-form video',challenge:'A makeup artist needed to attract bridal enquiries while building credibility as a service provider and educator.',direction:'Let the work lead through bridal transformations, finished looks, occasion-led content and useful education.',work:['Bridal transformation reels and finished-look showcases.','Mehendi and occasion-led content with a strong visual point of view.','YouTube cross-posting to give useful content another route to discovery.']},
{id:'04',slug:'vk-jewellers',name:'VK Jewellers',category:'Retail & Jewellery',sector:'JEWELLERY · REWA',city:'Rewa, Madhya Pradesh',image:'brands/vk-jewellers-profile.jpg',alt:'VK Jewellers Instagram profile and content grid',instagram:'https://www.instagram.com/vkjewellersrewa/',summary:'Bringing product detail, customer confidence and education into the feed.',result:'1.3K+ followers · original portfolio capture',role:'Content strategy · Product showcases · Social proof',challenge:'A premium jeweller needed stronger visibility in a trust-driven category where customers value detail, product knowledge and reassurance.',direction:'Balance product presentation with helpful context, customer reviews and clear education around diamond, gold and gemstone details.',work:['Customer-review highlights to make social proof easier to find.','Product showcase reels focused on diamond, gold and gemstone details.','Education-led posts giving customers more context before a visit.']},
{id:'05',slug:'swan-elegant-clothes',name:'Swan Elegant Clothes',category:'Fashion & Retail',sector:'FASHION · INTERNATIONAL',city:'Algeria',image:'brands/swan-elegant-clothes-profile.jpg',alt:'Swan Elegant Clothes Instagram profile and content grid',instagram:'https://www.instagram.com/swan_elegant_clothes/',summary:'A more confident social shopfront for an independent fashion label.',result:'4.1K+ followers · original portfolio capture',role:'Social media strategy · Content planning · Organic growth',challenge:'An independent fashion brand needed to build audience trust and a clearer route from product discovery to direct-message orders.',direction:'Product drops, community-first content and practical buying information that make it easier to enquire and order.',work:['Product drop and collection-led posts.','Community trust content and direct-message calls to action.','Return-policy transparency to reduce buying hesitation.']},
{id:'06',slug:'rewa-ac',name:'Rewa A&C',category:'Fashion & Personal Brand',sector:'FASHION · PERSONAL BRAND',city:'Independent brand growth',image:'brands/rewa-ac-profile.jpg',alt:'Rewa A&C Instagram profile and content grid',instagram:'https://www.instagram.com/rewa.a_c/',summary:'Giving a personal brand and store hybrid a more human content identity.',result:'5.8K+ followers · original portfolio capture',role:'Content direction · Product storytelling · Community',challenge:'A personal brand and fashion store needed a presence that felt authentic while still supporting collection discovery and sales.',direction:'Mix blog-style personal posts with collection drops, abaya lookbooks and travel-led product storytelling.',work:['Personal, editorial-style posts to build familiarity.','Collection drops and abaya lookbooks.','Product storytelling tied to travel and discovery.']},
{id:'07',slug:'her-voice-media',name:'HER VOICE Media',category:'Creator & Media',sector:'OWN MEDIA · CREATOR PLATFORM',city:'Independent media project',image:'creator/her-voice-media.jpg',alt:'HER VOICE Media Instagram profile and content grid',instagram:'https://www.instagram.com/her_voice_media/',summary:'An independent media space for conversations around women, work and confidence.',result:'2.4K+ views in 30 days · original portfolio capture',role:'Editorial direction · Content planning · Creator distribution',challenge:'A new media property needed a recognisable editorial direction and a repeatable publishing rhythm across social platforms.',direction:'A podcast-inspired content mix across Instagram, Threads and YouTube, using short clips, carousels and conversation-led posts.',work:['Editorial direction and daily content planning.','Short-form clips, carousels and podcast-style conversations.','Organic distribution and creator-led sharing.']}
];

const productProjects=[
{n:'01',key:'omni',owner:'Allcognix',ownership:'company-product',name:'OmniMedia',type:'ALLCOGNIX · CREATOR PLATFORM',host:'omnimedia.allcognix.com',detail:'An AI-powered creative platform bringing image, video, motion, avatar and audio tools into one creator workflow.',stack:'IMAGE STUDIO · VIDEO STUDIO · AVATAR & VOICE · STORY',href:'https://omnimedia.allcognix.com/',action:'OPEN OFFICIAL PRODUCT'},
{n:'02',key:'cogni',owner:'Allcognix',ownership:'company-product',name:'CogniCloud',type:'ALLCOGNIX · ENTERPRISE AI',host:'cognicloud.allcognix.com',detail:'An enterprise AI platform connecting data, knowledge, models, agents, vision and deployment in one coordinated ecosystem.',stack:'DATA STUDIO · KNOWLEDGE · MODEL · AGENT · VISION · DEPLOY',href:'https://cognicloud.allcognix.com/',action:'OPEN OFFICIAL PRODUCT'},
{n:'01',key:'shield',ownership:'portfolio-project',name:'OfferShield',type:'TRUST & VERIFICATION',host:'ambkeshwargupta.github.io / OfferShield',detail:'An India-first due-diligence workspace helping students examine company identity, recruiter communication and offer terms with source-aware evidence.',stack:'COMPANY RESEARCH · OFFER REVIEW · PUBLIC RECORDS',href:'https://ambkeshwargupta.github.io/OfferShield/',sourceHref:'https://github.com/Ambkeshwargupta/OfferShield',action:'OPEN HOMEPAGE'},
{n:'02',key:'fasal',ownership:'portfolio-project',name:'FasalSathi AI',type:'AGRICULTURE · SIH 2026',host:'ambkeshwargupta.github.io / FASALSATHI',detail:'A tomato-focused crop assistant combining photo assessments, location-based disease weather forecasts and saved field records.',stack:'TOMATO PHOTO SCAN · WEATHER RISK · FIELD RECORDS',href:'https://ambkeshwargupta.github.io/FASALSATHI/',sourceHref:'https://github.com/Ambkeshwargupta/FASALSATHI',action:'OPEN APP'},
{n:'03',key:'pack',ownership:'portfolio-project',name:'PACKWISE',type:'FOOD PACKAGING · SIH 2026',host:'newcoder355.github.io / SIH-PACKAGING-PROTOTYPE',detail:'A packaging decision-support prototype that compares food properties and storage conditions to explain suitable material options.',stack:'FOOD PROFILES · BARRIER NEEDS · MATERIAL COMPARISON',href:'https://newcoder355.github.io/SIH-PACKAGING-PROTOTYPE/',sourceHref:'https://github.com/newcoder355/SIH-PACKAGING-PROTOTYPE',action:'OPEN PROTOTYPE'},
{n:'04',key:'vayu',ownership:'portfolio-project',name:'VayuGuard',type:'AIR QUALITY · PROMPTWARS',host:'ambkeshwargupta.github.io / SwachhVayu-AI',detail:'A bilingual city-air desk turning modelled air-quality outlooks into clearer daily choices, local routines and practical guidance.',stack:'CITY AIR · FORECAST · DAILY PLANNER · ENGLISH / HINDI',href:'https://ambkeshwargupta.github.io/SwachhVayu-AI/',sourceHref:'https://github.com/Ambkeshwargupta/SwachhVayu-AI',action:'OPEN APP'}
];

const roles=[
{n:'01',domain:'PRODUCT / GO-TO-MARKET',org:'Allcognix',logoFallback:'ALLCOGNIX',logoLabel:'AI PRODUCTS & TECHNOLOGY',logoClass:'allcognix-wordmark',role:'Sales & Marketing Intern',period:'CURRENT',focus:'OmniMedia promotion · Product positioning · Subscription sales support'},
{n:'02',domain:'B2B / SAAS',org:'Xportlane',logoFallback:'XPORTLANE',logoLabel:'GLOBAL SOURCING',logoClass:'xportlane-wordmark',role:'Business Development & B2B SaaS Marketing · Part-time',period:'JUN 2026 — PRESENT',focus:'International trade · Global sourcing · LinkedIn marketing'},
{n:'03',domain:'DIGITAL GROWTH',org:'Afthonia Lab Pvt. Ltd.',logo:'https://pbs.twimg.com/profile_images/1087954872794791937/vsWHAYVo_400x400.jpg',logoAlt:'Afthonia Lab official brand logo',logoClass:'afthonia-logo',role:'Digital Marketing Intern · LinkedIn Growth',period:'16 JUN — 11 SEP 2026',focus:'Supported LinkedIn page growth'},
{n:'04',domain:'CREATOR / VIDEO',org:'Mentor Sir · YouTube',logoFallback:'m|s',logoLabel:'MENTOR SIR · YOUTUBE',logoClass:'mentorsir-wordmark',role:'Content Creator & Video Editing Intern',period:'JUN — JUL 2026',focus:'Supported YouTube channel growth'},
{n:'05',domain:'MARKETING / AI',org:'EvePaper',logo:'https://pbs.twimg.com/profile_images/1369884497827794944/N4kt058N.jpg',logoAlt:'EvePaper official brand logo',logoClass:'evepaper-logo',role:'Marketing & Research Intern',period:'13 APR — 13 JUL 2026',focus:'Built AI-assisted workflows that reduced ideation time by ~70%'},
{n:'06',domain:'EDUCATION / SOCIAL',org:'iLearnings',logo:'https://www.ilearningscareer.com/logo.jpg',logoAlt:'iLearnings official brand logo',logoClass:'ilearnings-logo',role:'Digital Marketing Intern',period:'MAY — JUL 2026',focus:'Social content and promotional campaign support'},
{n:'07',domain:'EDTECH / RESEARCH',org:'Schola Classes',logo:'https://scholaclasses.com/company/scholaclasseswhite.svg',logoAlt:'Schola Classes official brand logo',logoClass:'schola-logo',role:'Social Media & Outreach Intern',period:'APR — JUN 2026',focus:'Produced a 30-page EdTech market research report'}
];

const skills=[
{n:'01',title:'Marketing & growth',items:['Social media strategy','Content planning','LinkedIn marketing','SEO fundamentals','Market research','B2B outreach']},
{n:'02',title:'Creative production',items:['Canva','CapCut','VN Editor','Short-form video','Reels & carousels','AI-assisted content']},
{n:'03',title:'Technology & AI',items:['JavaScript','React & Vite','Node.js','Cloudflare','Supabase','Gemini API']},
{n:'04',title:'Research & communication',items:['Audience research','Competitor analysis','Campaign planning','Brand storytelling','Content writing','Business development']}
];
const constellation=[
{name:'Digital Marketing',x:18,y:29,desc:'Audience-led brand growth, social strategy and LinkedIn marketing.',tools:['Social media strategy','LinkedIn marketing','Market research']},
{name:'SEO',x:47,y:13,desc:'Search visibility grounded in SEO fundamentals.',tools:['SEO fundamentals']},
{name:'Content Strategy',x:77,y:27,desc:'Plan useful content and shape a clear story across formats.',tools:['Content planning','Short-form video','Reels & carousels','Brand storytelling','Content writing']},
{name:'Business Development',x:84,y:70,desc:'Research markets and build practical B2B outreach.',tools:['B2B outreach','Competitor analysis','Business development']},
{name:'AI Tools',x:52,y:86,desc:'Apply AI tools in content work and product workflows.',tools:['Gemini API','AI-assisted content']},
{name:'Automation',x:20,y:70,desc:'Built AI-assisted workflows at EvePaper that reduced ideation time by about 70%.',tools:['AI-assisted workflows','Campaign planning']},
{name:'Creative Technology',x:51,y:49,desc:'Build and connect practical web, cloud and database experiences.',tools:['JavaScript','React & Vite','Node.js','Cloudflare','Supabase']}
];

const archive=[
{n:'01',kind:'MARKET RESEARCH · 30 PAGES',title:'Ed-Tech Market Research',description:'Six high-impact trends and three campaign directions prepared for Schola Classes.',image:'archive/market-research.webp',imageUrl:'https://images.unsplash.com/photo-1773597996495-ec88cdf63384?auto=format&fit=crop&w=1100&q=82',imageSource:'UNSPLASH',alt:'Editorial still life of an open education research report with charts and campus photography.',href:'https://docs.google.com/document/d/14KjqfYJNNI6BWnWsDJkEJoQvbBpW-DmV/edit',action:'Open report'},
{n:'02',kind:'CAMPAIGN DOCUMENT',title:'EvePaper · Content & Campaign Planning',description:'Content strategy and campaign planning documentation from the marketing internship.',image:'archive/evepaper-planning.webp',imageUrl:'https://images.unsplash.com/photo-1690733546457-029606fbc0e6?auto=format&fit=crop&w=1100&q=82',imageSource:'UNSPLASH',alt:'Campaign moodboard and content planning papers with material swatches and a brass pen.',href:'https://docs.google.com/document/d/1stmGDs6-k8I6kLyWcuWERziOVYaJ9KHf/edit',action:'Open document'},
{n:'03',kind:'CAMPAIGN DOCUMENT',title:'iLearnings · Content Calendar',description:'Campaign planning and content calendar documentation for social channels.',image:'archive/ilearnings-calendar.webp',imageUrl:'https://images.unsplash.com/photo-1676287569661-5f2836a91c64?auto=format&fit=crop&w=1100&q=82',imageSource:'UNSPLASH',alt:'Sunlit editorial content calendar notebook with muted colour markers and desk objects.',href:'https://docs.google.com/document/d/1ChcyCywTIqYV1VQuvSaMzev53jgRieeF/edit',action:'Open document'},
{n:'04',kind:'SOCIAL STRATEGY',title:'Schola Classes · Content Plan',description:'Social media strategy and content planning work for an education-focused brand.',image:'archive/schola-content-plan.webp',imageUrl:'https://coohom-biz-sg-s3.coohom.com/ins/static/case/proceso-diseno-interior-maqueta-planos-1775038178156744700.jpg',imageSource:'EDITORIAL PHOTO',alt:'Architectural education moodboard with a model building and an open planning notebook.',href:'https://docs.google.com/document/d/1nj909kHTuw0Me1aP4HBViD53PnODNde-/edit',action:'Open document'},
{n:'05',kind:'PORTFOLIO ARCHIVE',title:'Managed Pages · Growth Portfolio',description:'A collection of profile captures showing the pages, content and reported results.',image:'archive/managed-pages.webp',imageUrl:'https://images.unsplash.com/photo-1782727518728-1e40b653eec4?auto=format&fit=crop&w=1100&q=82',imageSource:'UNSPLASH',alt:'Curated portfolio of photographic content cards arranged on textured paper.',href:'https://drive.google.com/file/d/1tl3dpud61WA5s3bZjSYtR7EUuzUfhwv-/view',action:'View portfolio'},
{n:'06',kind:'VIDEO EDITING',title:'Short-form Video · Edited Work',description:'A selected video edit demonstrating pacing, structure and content production.',image:'archive/video-editing.webp',imageUrl:'https://images.unsplash.com/photo-1758553173287-513ad13280b6?auto=format&fit=crop&w=1100&q=82',imageSource:'UNSPLASH',alt:'Video editing workstation with a cinema camera, preview monitor and multitrack timeline.',href:'https://drive.google.com/file/d/1RNAy16Uj4y1LVWbxKkJk-rpEYMCEMtfP/view',action:'Watch video'}
];

const creative=[
{n:'01',brand:'Brew',title:'Brand reel',type:'SHORT-FORM EDIT',image:'creative/brew-brand-reel.jpg',href:'https://drive.google.com/file/d/1LNfO5bNKMnFnrE207YwdYQUC3ETHaCBl/view'},
{n:'02',brand:'Lux Travel',title:'Lifestyle reel',type:'BRAND STORY EDIT',image:'creative/lux-travel-reel.jpg',href:'https://drive.google.com/file/d/1RNAy16Uj4y1LVWbxKkJk-rpEYMCEMtfP/view'},
{n:'03',brand:'HER VOICE',title:'Editorial carousel',type:'EDITORIAL CONTENT',image:'creator/her-voice-carousel.jpg',href:'https://www.instagram.com/her_voice_media/'}
];

const certifications=[
{n:'01',provider:'MongoDB',period:'DEC 2026',title:'Building RAG Apps Using MongoDB',area:'RETRIEVAL & RAG',learning:'Explored how a document database can support retrieval-augmented generation, connecting stored information with AI responses grounded in relevant context.'},
{n:'02',provider:'MongoDB',period:'DEC 2026',title:'Building AI-Powered Search with MongoDB Vector Search',area:'VECTOR SEARCH',learning:'Learned the role of vector embeddings in semantic search, helping an application retrieve results by meaning rather than depending only on exact keywords.'},
{n:'03',provider:'MongoDB',period:'DEC 2026',title:'MongoDB Indexing Design Fundamentals',area:'DATABASE DESIGN',learning:'Understood how indexes help a database find records efficiently, and why index design is an important part of query performance.'},
{n:'04',provider:'MongoDB',period:'DEC 2026',title:'CRUD Operations in MongoDB',area:'DATABASE FUNDAMENTALS',learning:'Worked through the four basic data operations — create, read, update and delete — that applications use to manage documents.'},
{n:'05',provider:'MongoDB',period:'DEC 2026',title:'MongoDB Advanced Schema Design Patterns and Anti-patterns Skill Badge',area:'ADVANCED SCHEMA DESIGN',learning:'Studied advanced document-model design choices and how schema anti-patterns can introduce unnecessary complexity or make applications harder to maintain.'},
{n:'06',provider:'MongoDB',period:'DEC 2026',title:'MongoDB Schema Design Patterns and Anti-patterns Skill Badge',area:'SCHEMA DESIGN',learning:'Built an understanding of how schema structure should reflect the way an application works with its data, while recognising patterns that can become difficult to manage.'},
{n:'07',provider:'MongoDB',period:'DEC 2026',title:'From Relational Model (SQL) to MongoDB Document Model',area:'DATA MODELLING',learning:'Compared relational tables with document-based data modelling and learned how the same information can be organised for a document database.'},
{n:'08',provider:'MongoDB',period:'DEC 2026',title:'MongoDB Overview: Core Concepts and Architecture',area:'DATABASE FOUNDATIONS',learning:'Built a foundation in MongoDB’s document-oriented approach, its core database concepts and the architectural role a database plays in an application.'},
{n:'09',provider:'Google Cloud',period:'NOV 2026',title:'Store, Process, and Manage Data on Google Cloud - Console',area:'CLOUD DATA',learning:'Learned the basic workflow for storing, processing and managing data through the Google Cloud console.'},
{n:'10',provider:'Google Cloud',period:'NOV 2026',title:'Configure Service Accounts and IAM Roles for Google Cloud',area:'IDENTITY & ACCESS',learning:'Understood how service accounts represent applications and how IAM roles control which cloud resources an identity can access.'},
{n:'11',provider:'Google Cloud',period:'NOV 2026',title:'Build a Website on Google Cloud',area:'CLOUD DEVELOPMENT',learning:'Explored the basic steps involved in preparing and deploying a website on Google Cloud infrastructure.'},
{n:'12',provider:'Google Cloud',period:'NOV 2026',title:'Explore Generative AI in Agent Platform',area:'GENERATIVE AI',learning:'Explored how generative AI can be used within agent-based experiences and how an AI platform can bring models and application workflows together.'},
{n:'13',provider:'Google Cloud',period:'NOV 2026',title:'Implement Speech and Language Solutions with Pre-trained APIs',area:'SPEECH & LANGUAGE AI',learning:'Learned how pre-trained APIs can add speech and language capabilities to applications without having to train a model from scratch.'},
{n:'14',provider:'Google Cloud',period:'NOV 2026',title:'Using the Google Cloud Speech API',area:'SPEECH AI',learning:'Explored how the Speech API can turn audio into text that an application can process and use.'},
{n:'15',provider:'Google Cloud',period:'NOV 2026',title:'Analyze Images with the Cloud Vision API',area:'COMPUTER VISION',learning:'Learned how a computer-vision API can analyse image content and return useful visual information to an application.'},
{n:'16',provider:'Google Cloud',period:'NOV 2026',title:'Develop AI-Powered Prototypes in Google AI Studio',area:'AI PROTOTYPING',learning:'Practised turning an AI idea into an early working prototype and exploring model behaviour through Google AI Studio.'},
{n:'17',provider:'Google Cloud',period:'NOV 2026',title:'Create Your First Gemini Enterprise Application',area:'GEMINI / ENTERPRISE AI',learning:'Explored the foundations of creating an enterprise-oriented application powered by Gemini.'},
{n:'18',provider:'Google Cloud',period:'NOV 2026',title:'The Basics of Google Cloud Compute',area:'CLOUD COMPUTE',learning:'Built a foundation in cloud compute — the infrastructure resources used to run websites, applications and other workloads.'}
];

const credentials=[
{n:'01',name:'iLearnings',role:'Offer Letter · Digital Marketing Intern',image:'credentials/ilearnings-letter.jpg',href:'https://www.linkedin.com/company/ilearningscareer/posts/?feedView=all'},
{n:'02',name:'EvePaper',role:'Letter of Appointment · Research & Promotions Intern',image:'credentials/evepaper-letter.jpg',href:'https://www.linkedin.com/company/evepaper/'},
{n:'03',name:'Schola Classes',role:'Appointment Letter · Marketing Intern',image:'credentials/schola-letter.jpg',href:'https://www.linkedin.com/company/schola-classes/posts/?feedView=all'}
];

const designWorks=[
{n:'01',brand:'Zomato',title:'Craving something?',image:'designs/zomato-concept.jpg'},
{n:'02',brand:'Swiggy',title:'Hungry?',image:'designs/swiggy-concept.jpg'},
{n:'03',brand:'Blinkit',title:'Groceries in minutes',image:'designs/blinkit-concept.jpg'},
{n:'04',brand:'Apple',title:'Think different',image:'designs/apple-concept.jpg'},
{n:'05',brand:'Samsung',title:'Galaxy S24 Ultra',image:'designs/samsung-concept.jpg'},
{n:'06',brand:'Nike',title:'Just Do It',image:'designs/nike-concept.jpg'},
{n:'07',brand:'Puma',title:'Forever Faster',image:'designs/puma-concept.jpg'}
];

const testimonials=[
{quote:'Ambkeshwar brought a sharp understanding of content hooks and audience psychology to our campaigns. Our Instagram engagement improved noticeably within the first month.',person:'Marketing Lead',org:'Schola Classes',context:'Internship supervisor'},
{quote:'The reels he edited were scroll-stopping. He understands what works on Instagram — pacing, hooks and text overlays. We saw a real bump in reach and new customer enquiries.',person:'Business Owner',org:'Rama Cloth Store · Jawa',context:'Instagram page client'},
{quote:'He built AI-assisted workflows that cut ideation time and helped the team move faster without losing direction.',person:'Content Team',org:'EvePaper',context:'Internship feedback'}
];

const notes=[
{n:'01',topic:'HOOKS & OPENINGS',title:'The first frame has a job.',copy:'A short-form video needs a clear opening idea. A useful question, an unexpected detail or a recognisable problem gives the viewer a reason to stay.'},
{n:'02',topic:'LOCAL RETAIL',title:'Make value easy to see.',copy:'A product post becomes more useful when it answers practical questions: price, material, availability, location and what makes the item worth a visit.'},
{n:'03',topic:'AUDIENCE TRUST',title:'Consistency creates familiarity.',copy:'A clear profile, honest product information, real customer feedback and timely replies make a small business feel easier to approach.'},
{n:'04',topic:'EDUCATION MARKETING',title:'Show the outcome, not only the announcement.',copy:'Students and parents want to picture progress. Student stories, teaching moments and useful guidance often say more than another batch-start graphic.'},
{n:'05',topic:'CONTENT SYSTEMS',title:'Give every post a purpose.',copy:'Discovery, reassurance and action are different jobs. A strong content calendar gives each format a role instead of asking every post to do everything.'},
{n:'06',topic:'BRAND VOICE',title:'Sound like a person, not a brochure.',copy:'Specific details, natural language and a recognisable point of view make a brand feel more trustworthy than generic promotional copy.'}
];

const strategy=[
['01','The brief','A new women’s fashion label has good products but little social visibility, limited customer proof and no budget for paid media.'],
['02','The audience','Value-conscious buyers who want to see how an item looks, what it costs, how it is delivered and whether the seller is trustworthy.'],
['03','The content mix','Trust: customer stories and product details. Desire: styled looks and collection edits. Action: price clarity, availability and direct enquiry routes.'],
['04','The short-form structure','Lead with a recognisable problem or product detail. Show the item in context. End with one clear next step instead of stacking multiple calls to action.'],
['05','The community loop','Reply to questions, feature genuine customers, use story polls to learn what people need and turn repeated questions into useful posts.'],
['06','What to measure','Profile visits, saves, qualified DMs, product questions, repeat visits and the number of enquiries that progress to an order.']
];


const routeBase = import.meta.env.BASE_URL || '/';
const portfolioRoutePaths = ['/','/work','/products','/capabilities','/experience','/about','/archive','/campus','/toolkit','/credentials','/testimonials','/strategy','/creative','/contact'];
const portfolioRouteMeta = {
  '/': { title: 'Ambkeshwar Gupta — Brand Strategy, Content & Creative Growth', description: 'Ambkeshwar Gupta — digital marketing, brand growth, creative technology and selected work.' },
  '/work': { title: 'Selected Work | Ambkeshwar Digital', description: 'Brand and creator case studies, social media work, content direction and reported profile snapshots.' },
  '/products': { title: 'Products & Projects | Ambkeshwar Digital', description: 'OmniMedia, CogniCloud and independent software and prototype projects.' },
  '/capabilities': { title: 'Capabilities | Ambkeshwar Digital', description: 'Marketing strategy, content, creative direction, growth, research and practical technology.' },
  '/experience': { title: 'Experience | Ambkeshwar Digital', description: 'Internships and hands-on experience across product marketing, business development, content and research.' },
  '/about': { title: 'About Ambkeshwar | Ambkeshwar Digital', description: 'Background, education, point of view and the work behind Ambkeshwar Digital.' },
  '/archive': { title: 'The Archive | Ambkeshwar Digital', description: 'Selected creative work, research, campaign documents and supporting material.' },
  '/campus': { title: 'Campus & Community | Ambkeshwar Digital', description: 'Campus ambassador selections, student programmes and community activity.' },
  '/toolkit': { title: 'Toolkit | Ambkeshwar Digital', description: 'Marketing, SEO, content strategy, AI tools and creative technology disciplines.' },
  '/credentials': { title: 'Credentials | Ambkeshwar Digital', description: 'Learning records and credentials across MongoDB and Google Cloud.' },
  '/testimonials': { title: 'Testimonials | Ambkeshwar Digital', description: 'Feedback and collaboration notes from previous work.' },
  '/strategy': { title: 'Strategy Exercise | Ambkeshwar Digital', description: 'An illustrative organic growth strategy for a fashion label.' },
  '/creative': { title: 'Creative Practice | Ambkeshwar Digital', description: 'Independent visual concepts and brand design studies.' },
  '/contact': { title: 'Contact | Ambkeshwar Digital', description: 'Start a project or conversation with Ambkeshwar Gupta.' }
};
function routeHref(path = '/') {
  const value = String(path || '/');
  if (value === '/') return routeBase;
  return routeBase + (value.startsWith('/') ? value.slice(1) : value);
}
function normalisePortfolioPath(pathname) {
  let path = pathname || '/';
  if (routeBase !== '/' && path.startsWith(routeBase)) path = '/' + path.slice(routeBase.length);
  if (!path.startsWith('/')) path = '/' + path;
  while (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path;
}
function resolvePortfolioRoute(pathname) {
  const path = normalisePortfolioPath(pathname);
  return portfolioRoutePaths.includes(path) ? path : '/';
}
function readInitialPortfolioRoute() {
  const url = new URL(window.location.href);
  const redirect = url.searchParams.get('route');
  if (redirect && redirect.startsWith('/')) {
    const targetRoute = new URL(redirect, window.location.origin);
    const destination = routeHref(targetRoute.pathname) + targetRoute.search + targetRoute.hash;
    const target = new URL(destination, window.location.origin);
    window.history.replaceState({}, '', target.pathname + target.search + target.hash);
    return resolvePortfolioRoute(target.pathname);
  }
  return resolvePortfolioRoute(window.location.pathname);
}
function navigatePortfolio(path) {
  const destination = new URL(routeHref(path), window.location.origin);
  if (destination.pathname !== window.location.pathname) {
    window.history.pushState({}, '', destination.pathname);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
}
function usePortfolioRoute() {
  const [route, setRoute] = useState(readInitialPortfolioRoute);
  useEffect(() => {
    const update = () => {
      setRoute(resolvePortfolioRoute(window.location.pathname));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    const intercept = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null;
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const raw = anchor.getAttribute('href') || '';
      if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:')) return;
      let destination;
      try { destination = new URL(anchor.href, window.location.href); } catch { return; }
      if (destination.origin !== window.location.origin) return;
      if (routeBase !== '/' && !destination.pathname.startsWith(routeBase)) return;
      const next = normalisePortfolioPath(destination.pathname);
      if (!portfolioRoutePaths.includes(next)) return;
      event.preventDefault();
      window.history.pushState({}, '', destination.pathname + destination.search + destination.hash);
      setRoute(next);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', update);
    document.addEventListener('click', intercept);
    return () => {
      window.removeEventListener('popstate', update);
      document.removeEventListener('click', intercept);
    };
  }, []);
  useEffect(() => {
    const meta = portfolioRouteMeta[route] || portfolioRouteMeta['/'];
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', meta.description);
  }, [route]);
  return route;
}
function Mark() {
  return (
    <a className="wordmark" href={routeHref('/')} aria-label="Ambkeshwar Digital home">
      <span className="wordmark-symbol">A<span>G</span></span>
      <span className="wordmark-name"><b>AMBKESHWAR</b><small>DIGITAL / 2026</small></span>
    </a>
  );
}
function Eyebrow({children,dark=false}){return <span className={'eyebrow'+(dark?' eyebrow-light':'')}><i/>{children}</span>;}

function IntroLoader(){const [show,setShow]=useState(!sessionStorage.getItem('ag-intro-seen'));useEffect(()=>{if(!show)return;const timer=setTimeout(()=>{setShow(false);sessionStorage.setItem('ag-intro-seen','1');},850);return()=>clearTimeout(timer);},[show]);if(!show)return null;return <div className="intro-loader" aria-hidden="true"><div className="loader-mark">A<span>G</span></div><div className="loader-meta"><span>AMBKESHWAR DIGITAL</span><span>REWA · INDIA</span></div><div className="loader-track"><i/></div></div>;}

function CustomCursor(){
useEffect(()=>{
const finePointer=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!finePointer||reducedMotion)return;
const cursor=document.querySelector('.custom-cursor');
const trail=document.querySelector('.cursor-trail');
if(!cursor||!trail)return;
const label=cursor.querySelector('.cursor-label');
const moveX=gsap.quickTo(cursor,'x',{duration:.16,ease:'power3.out'});
const moveY=gsap.quickTo(cursor,'y',{duration:.16,ease:'power3.out'});
const trailX=gsap.quickTo(trail,'x',{duration:.38,ease:'power3.out'});
const trailY=gsap.quickTo(trail,'y',{duration:.38,ease:'power3.out'});
let visible=false;
let activeTarget=null;
const onMove=e=>{
moveX(e.clientX);moveY(e.clientY);trailX(e.clientX);trailY(e.clientY);
if(!visible){gsap.to([cursor,trail],{autoAlpha:1,duration:.22,overwrite:true});visible=true;}
};
const enter=e=>{
const target=e.target.closest?.('[data-cursor]');
const interactive=e.target.closest?.('a,button,[role="button"]');
if(target){
if(target===activeTarget)return;
activeTarget=target;
cursor.classList.remove('is-link');
trail.classList.remove('is-link');
cursor.classList.add('is-active');
trail.classList.add('is-active');
label.textContent=target.dataset.cursor||'VIEW';
gsap.fromTo(label,{y:5,scale:.88},{y:0,scale:1,duration:.22,ease:'power3.out',overwrite:true});
return;
}
if(interactive){
if(interactive===activeTarget)return;
activeTarget=interactive;
cursor.classList.remove('is-active');
trail.classList.remove('is-active');
cursor.classList.add('is-link');
trail.classList.add('is-link');
label.textContent='';
return;
}
activeTarget=null;
cursor.classList.remove('is-active','is-link');
trail.classList.remove('is-active','is-link');
label.textContent='';
};
const leave=e=>{
const from=e.target?.closest?.('[data-cursor],a,button,[role="button"]');
const to=e.relatedTarget?.closest?.('[data-cursor],a,button,[role="button"]');
if(from&&from===to)return;
if(!to){
activeTarget=null;
cursor.classList.remove('is-active','is-link');
trail.classList.remove('is-active','is-link');
label.textContent='';
}else{
enter({target:e.relatedTarget});
}
};
const down=()=>{cursor.classList.add('is-pressed');trail.classList.add('is-pressed');};
const up=()=>{cursor.classList.remove('is-pressed');trail.classList.remove('is-pressed');};
window.addEventListener('pointermove',onMove,{passive:true});
document.addEventListener('pointerover',enter);
document.addEventListener('pointerout',leave);
window.addEventListener('pointerdown',down);
window.addEventListener('pointerup',up);
return()=>{
window.removeEventListener('pointermove',onMove);
document.removeEventListener('pointerover',enter);
document.removeEventListener('pointerout',leave);
window.removeEventListener('pointerdown',down);
window.removeEventListener('pointerup',up);
gsap.killTweensOf([cursor,trail,label]);
};
},[]);
return <><div className="cursor-trail" aria-hidden="true"/><div className="custom-cursor" aria-hidden="true"><span className="cursor-ring"/><span className="cursor-label"/></div></>;
}

function ReadingLine(){const ref=useRef(null);useEffect(()=>{const update=()=>{const root=document.documentElement;const value=window.scrollY/Math.max(1,root.scrollHeight-window.innerHeight);if(ref.current)ref.current.style.transform='scaleX('+Math.max(0,Math.min(1,value))+')';};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update);},[]);return <div className="reading-line"><i ref={ref}/></div>;}

function Header({ route }) {
  const [open, setOpen] = useState(false);
  const drawer = useRef(null);
  const nav = [
    ['Work', '/work'],
    ['Products', '/products'],
    ['Capabilities', '/capabilities'],
    ['Experience', '/experience'],
    ['About', '/about'],
    ['Archive', '/archive']
  ];
  const extraNav = [
    ['Creative practice', '/creative'],
    ['Campus & community', '/campus'],
    ['Toolkit', '/toolkit'],
    ['Credentials', '/credentials'],
    ['Testimonials', '/testimonials'],
    ['Strategy exercise', '/strategy'],
    ['Contact', '/contact']
  ];

  useEffect(() => {
    setOpen(false);
  }, [route]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const links = () => Array.from(drawer.current?.querySelectorAll('a[href],button') || []);
    const frame = requestAnimationFrame(() => links()[0]?.focus());
    const onKeyDown = event => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key === 'Tab') {
        const list = links();
        if (!list.length) return;
        if (event.shiftKey && document.activeElement === list[0]) {
          event.preventDefault();
          list[list.length - 1].focus();
        } else if (!event.shiftKey && document.activeElement === list[list.length - 1]) {
          event.preventDefault();
          list[0].focus();
        }
      }
    };
    document.body.classList.add('menu-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('menu-open');
      if (previous && previous.focus) previous.focus();
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Mark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, path]) => (
            <a
              className={route === path ? 'is-active' : ''}
              aria-current={route === path ? 'page' : undefined}
              key={label}
              href={routeHref(path)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-right">
          <a className="nav-resume" href={resumeUrl} download>Résumé <Download size={13} /></a>
          <a className="nav-contact" href={routeHref('/contact')}>LET’S TALK <ArrowUpRight size={14} /></a>
          <button
            className="menu-toggle"
            onClick={() => setOpen(value => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open ? (
        <div className="mobile-nav" ref={drawer} id="mobile-navigation" role="dialog" aria-modal="true" aria-label="Navigation">
          <div className="mobile-nav-head">
            <span>EXPLORE</span>
            <button onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button>
          </div>
          {[...nav, ...extraNav].map(([label, path], index) => (
            <a
              className={route === path ? 'is-active' : ''}
              aria-current={route === path ? 'page' : undefined}
              href={routeHref(path)}
              key={label}
              onClick={() => setOpen(false)}
            >
              <small>{String(index + 1).padStart(2, '0')}</small>
              {label}
              <ArrowUpRight size={17} />
            </a>
          ))}
          <div className="mobile-nav-bottom">
            <a href={resumeUrl} download>DOWNLOAD RÉSUMÉ <Download size={14} /></a>
            <span>REWA · MADHYA PRADESH · INDIA</span>
          </div>
        </div>
      ) : null}
    </header>
  );
}

const heroHighlights=[
{key:'portrait',file:'ambkeshwar-portrait.webp',alt:'Ambkeshwar Gupta wearing a black blazer and white shirt',label:'THE PERSON',kind:'INTRODUCTION',title:'Ambkeshwar Gupta',detail:'Digital marketing · Brand growth · Creative technology',fit:'cover',position:'50% 19%'},
{key:'dheeraj',file:'brands/dheeraj-jewellers-profile.jpg',alt:'Dheeraj Jewellers Rewa Instagram profile and content',label:'JEWELLERY / REWA',kind:'BRAND GROWTH',title:'Dheeraj Jewellers',detail:'Social media direction · Product-led storytelling',fit:'contain'},
{key:'rama',file:'brands/rama-cloth-store-profile.jpg',alt:'Rama Cloth Store Jawa Instagram profile and content',label:'RETAIL / JAWA',kind:'CONTENT SYSTEM',title:'Rama Cloth Store',detail:'Retail content · Profile storytelling',fit:'contain'},
{key:'vk',file:'brands/vk-jewellers-profile.jpg',alt:'VK Jewellers social media profile and content',label:'JEWELLERY / RETAIL',kind:'BRAND PRESENCE',title:'VK Jewellers',detail:'Visual content · Digital presence',fit:'contain'},
{key:'priya',file:'brands/priya-makeover-profile.jpg',alt:'Priya Makeover social profile and visual content',label:'BEAUTY / PERSONAL BRAND',kind:'SOCIAL CONTENT',title:'Priya Makeover',detail:'Personal-brand presentation · Visual storytelling',fit:'contain'},
{key:'voice',file:'creator/her-voice-media.jpg',alt:'HER VOICE Media editorial and creator platform',label:'OWNED MEDIA',kind:'CREATOR PROJECT',title:'HER VOICE Media',detail:'Editorial direction · Creator content · Community',fit:'contain'},
{key:'travel',file:'creative/lux-travel-reel.jpg',alt:'Luxury travel short-form reel creative',label:'SHORT-FORM VIDEO',kind:'CREATIVE PRACTICE',title:'Travel storytelling',detail:'Reels · Visual pacing · Editing',fit:'contain'}
];


function HeroAtmosphere(){
const canvasRef=useRef(null);
useEffect(()=>{
const canvas=canvasRef.current;
const hero=canvas?.closest('.hero');
if(!canvas||!hero||window.matchMedia('(max-width: 760px)').matches)return;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowPower=(navigator.hardwareConcurrency||8)<=4||((navigator.deviceMemory||8)<=4);
if(lowPower&&!reduced)return;
let gl=null,program=null,buffer=null,raf=0,resizeObserver=null,intersectionObserver=null;
let isInView=false,isPageVisible=document.visibilityState==='visible';
let mouseX=.5,mouseY=.5,uniforms={},quality=.9,lastFrame=0,averageFrame=16.7,qualityFrames=0;
const vertexSource=[
'attribute vec2 a_position;',
'varying vec2 v_uv;',
'void main(){',
' v_uv=a_position*.5+.5;',
' gl_Position=vec4(a_position,0.0,1.0);',
'}'
].join('\n');
const fragmentSource=[
'precision highp float;',
'uniform vec2 u_resolution;',
'uniform vec2 u_mouse;',
'uniform float u_time;',
'varying vec2 v_uv;',
'',
'mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}',
'float sdBox(vec2 p,vec2 b){vec2 d=abs(p)-b;return length(max(d,0.0))+min(max(d.x,d.y),0.0);}',
'',
'float scene(vec3 p){',
' vec3 q=p;',
' q.xz=rot((u_mouse.x-.5)*.16)*q.xz;',
' q.yz=rot((u_mouse.y-.5)*.11+sin(u_time*.19)*.035)*q.yz;',
' float y=clamp(q.y,-.68,.68);',
' float t=(y+.68)/1.36;',
' float centerX=.56*sin(y*2.2+.38)+.12*sin(y*4.7-.2);',
' float centerZ=.17*sin(y*2.65-.35);',
' float fold=.92*sin(y*2.15+.42+u_time*.035)+(u_mouse.x-.5)*.12;',
' vec2 face=rot(fold)*(q.xz-vec2(centerX,centerZ));',
' float halfWidth=.012+.145*sin(3.14159*t);',
' float halfDepth=.008+.025*sin(3.14159*t);',
' float sheet=sdBox(face,vec2(halfWidth,halfDepth));',
' float ends=abs(q.y)-.68;',
' return max(sheet,ends);',
'}',
'',
'vec3 normalAt(vec3 p){',
' vec2 e=vec2(.0017,0.0);',
' return normalize(vec3(',
'  scene(p+e.xyy)-scene(p-e.xyy),',
'  scene(p+e.yxy)-scene(p-e.yxy),',
'  scene(p+e.yyx)-scene(p-e.yyx)',
' ));',
'}',
'',
'void main(){',
' vec2 uv=(gl_FragCoord.xy-.5*u_resolution.xy)/u_resolution.y;',
' uv*=1.1;',
' vec3 ro=vec3(0.0,0.0,3.05);',
' vec3 rd=normalize(vec3(uv,-1.82));',
' float travel=0.0;',
' float distanceField=0.0;',
' bool hit=false;',
' vec3 position=ro;',
' for(int i=0;i<44;i++){',
'  position=ro+rd*travel;',
'  distanceField=scene(position);',
'  if(distanceField<.0016){hit=true;break;}',
'  travel+=max(distanceField*.82,.004);',
'  if(travel>6.2)break;',
' }',
' if(!hit){gl_FragColor=vec4(0.0);return;}',
' vec3 n=normalAt(position);',
' vec3 lightA=normalize(vec3(-.62,.82,1.2));',
' vec3 lightB=normalize(vec3(.8,-.45,.65));',
' float diffuseA=max(dot(n,lightA),0.0);',
' float diffuseB=max(dot(n,lightB),0.0);',
' vec3 halfVector=normalize(lightA-rd);',
' float specular=pow(max(dot(n,halfVector),0.0),88.0);',
' float rim=pow(1.0-max(dot(n,-rd),0.0),3.0);',
' float bands=.5+.5*sin(position.y*18.0+position.x*11.0+u_time*.7);',
' vec3 cobalt=vec3(.018,.075,.24);',
' vec3 cyan=vec3(.0,.72,.92);',
' vec3 silver=vec3(.84,.94,1.0);',
' float brushed=.5+.5*sin(position.y*74.0+position.x*21.0);',
' vec3 steel=mix(vec3(.025,.055,.13),vec3(.78,.88,.96),smoothstep(.18,.84,bands*.72+diffuseB*.16+brushed*.12));',
' vec3 base=mix(steel,cyan,smoothstep(.68,.98,diffuseB+rim*.38)*.42);',
' vec3 violet=vec3(.36,.12,.98);',
' vec3 colour=base*(.22+diffuseA*.72+diffuseB*.24);',
' colour=mix(colour,violet,smoothstep(.38,.98,bands)*.18);',
' colour+=silver*(specular*2.25+rim*.55);',
' colour+=vec3(.0,.48,.96)*pow(max(dot(n,lightB),0.0),7.0);',
' float alpha=.96;',
' gl_FragColor=vec4(colour,alpha);',
'}'
].join('\n');
const compile=(type,source)=>{
const shader=gl.createShader(type);
gl.shaderSource(shader,source);gl.compileShader(shader);
if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)){
const message=gl.getShaderInfoLog(shader);
gl.deleteShader(shader);
throw new Error(message||'Shader compilation failed');
}
return shader;
};
const setup=()=>{
try{
gl=canvas.getContext('webgl',{alpha:true,antialias:true,depth:false,stencil:false,powerPreference:'low-power'});
if(!gl)return false;
const vs=compile(gl.VERTEX_SHADER,vertexSource),fs=compile(gl.FRAGMENT_SHADER,fragmentSource);
program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
gl.deleteShader(vs);gl.deleteShader(fs);
if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'Shader link failed');
gl.useProgram(program);
buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
const position=gl.getAttribLocation(program,'a_position');
gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
uniforms={resolution:gl.getUniformLocation(program,'u_resolution'),mouse:gl.getUniformLocation(program,'u_mouse'),time:gl.getUniformLocation(program,'u_time')};
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
return true;
}catch(error){console.warn('Hero atmosphere fallback:',error);return false;}
};
const resize=()=>{
if(!gl)return;
const rect=canvas.getBoundingClientRect();
const areaScale=Math.min(quality,900/Math.max(1,rect.width),700/Math.max(1,rect.height));
const ratio=Math.min(window.devicePixelRatio||1,1)*areaScale;
const width=Math.max(1,Math.round(rect.width*ratio)),height=Math.max(1,Math.round(rect.height*ratio));
if(canvas.width!==width||canvas.height!==height){
canvas.width=width;canvas.height=height;gl.viewport(0,0,width,height);
gl.uniform2f(uniforms.resolution,width,height);
}
};
const stop=()=>{
if(raf){cancelAnimationFrame(raf);raf=0;}
};
const schedule=()=>{
if(reduced||!isInView||!isPageVisible||raf||!gl)return;
raf=requestAnimationFrame(draw);
};
const draw=now=>{
raf=0;
if(!gl||!isInView||!isPageVisible)return;
if(lastFrame){const elapsed=now-lastFrame;averageFrame=averageFrame*.9+elapsed*.1;qualityFrames++;if(qualityFrames>=36){qualityFrames=0;const next=averageFrame>23?Math.max(.48,quality-.1):averageFrame<17?Math.min(.9,quality+.035):quality;if(next!==quality){quality=next;resize();}}}
lastFrame=now;
gl.clear(gl.COLOR_BUFFER_BIT);
gl.uniform1f(uniforms.time,reduced?0:now*.00042);
gl.uniform2f(uniforms.mouse,mouseX,mouseY);
gl.drawArrays(gl.TRIANGLES,0,6);
schedule();
};
const renderReduced=()=>{
if(!gl||!isInView||!isPageVisible)return;
gl.clear(gl.COLOR_BUFFER_BIT);
gl.uniform1f(uniforms.time,0);
gl.uniform2f(uniforms.mouse,mouseX,mouseY);
gl.drawArrays(gl.TRIANGLES,0,6);
};
const pointer=e=>{
if(!isInView)return;
const rect=canvas.getBoundingClientRect();
if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){
mouseX=(e.clientX-rect.left)/Math.max(1,rect.width);
mouseY=1-(e.clientY-rect.top)/Math.max(1,rect.height);
}
};
const visibility=()=>{
isPageVisible=document.visibilityState==='visible';
if(!isPageVisible)stop();
else if(isInView){if(reduced)renderReduced();else schedule();}
};
if(setup()){
resize();
resizeObserver=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
resizeObserver?.observe(hero);
intersectionObserver=new IntersectionObserver(entries=>{
const visible=entries.some(entry=>entry.isIntersecting&&entry.intersectionRatio>0);
if(visible===isInView)return;
isInView=visible;
if(!isInView)stop();
else{resize();if(reduced)renderReduced();else schedule();}
},{threshold:0.01});
intersectionObserver.observe(hero);
window.addEventListener('resize',resize,{passive:true});
window.addEventListener('pointermove',pointer,{passive:true});
document.addEventListener('visibilitychange',visibility);
}
return()=>{
stop();
resizeObserver?.disconnect();intersectionObserver?.disconnect();
window.removeEventListener('resize',resize);
window.removeEventListener('pointermove',pointer);
document.removeEventListener('visibilitychange',visibility);
if(gl&&buffer)gl.deleteBuffer(buffer);
if(gl&&program)gl.deleteProgram(program);
};
},[]);
return <div className="hero-atmosphere" aria-hidden="true">
<canvas className="hero-atmosphere-canvas" ref={canvasRef}/>
</div>;
}

function Hero(){
const [active,setActive]=useState(0);
const [direction,setDirection]=useState(1);
const imageRef=useRef(null);
const touchStart=useRef(null);
const current=heroHighlights[active];
const previous=heroHighlights[(active-1+heroHighlights.length)%heroHighlights.length];
const next=heroHighlights[(active+1)%heroHighlights.length];
const go=(step)=>{setDirection(step>=0?1:-1);setActive(value=>(value+step+heroHighlights.length)%heroHighlights.length);};
const goTo=(index)=>{const delta=(index-active+heroHighlights.length)%heroHighlights.length;setDirection(delta<=heroHighlights.length/2?1:-1);setActive(index);};
useEffect(()=>{
const image=imageRef.current;
if(!image)return;
const caption=document.querySelector('.hero-carousel-caption');
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){image.style.opacity='1';image.style.transform='none';if(caption){caption.style.opacity='1';caption.style.transform='none';}return;}
gsap.fromTo(image,{x:direction*76,rotationY:direction*15,z:-110,rotationX:3,opacity:.12,scale:1.09,transformPerspective:1500},{x:0,rotationY:0,z:0,rotationX:0,opacity:1,scale:1,duration:1.12,ease:'power4.out'});
if(caption)gsap.fromTo(caption,{y:24,z:70,rotationX:-9,autoAlpha:0,transformPerspective:900},{y:0,z:0,rotationX:0,autoAlpha:1,duration:.72,delay:.22,ease:'power3.out'});
return()=>{gsap.killTweensOf(image);if(caption)gsap.killTweensOf(caption);};
},[active,direction]);
const handleTouchStart=e=>{touchStart.current=e.touches[0]?.clientX??null;};
const handleTouchEnd=e=>{if(touchStart.current===null)return;const dx=e.changedTouches[0].clientX-touchStart.current;if(Math.abs(dx)>42)go(dx<0?1:-1);touchStart.current=null;};
return <section className="hero hero-editorial" id="top">
<div className="hero-grain"/><div className="hero-contours"/>
<div className="hero-shell">
<div className="hero-copy">
<div className="hero-pretitle"><span className="hero-pretitle-line"/> DIGITAL MARKETING <b>×</b> BRAND GROWTH <b>×</b> CREATIVE TECHNOLOGY</div>
<h1 className="hero-title"><span className="hero-title-line"><span>Make the</span></span><span className="hero-title-line"><span>brand <em>matter.</em></span></span></h1>
<p className="hero-description">I’m Ambkeshwar Gupta — a digital marketer who connects brand strategy, sharp content and practical technology to help businesses grow with purpose.</p>
<div className="hero-ctas"><a className="button button-gold" href={routeHref("/work")}>EXPLORE SELECTED WORK <ArrowUpRight size={16}/></a><a className="hero-secondary" href={routeHref("/contact")}>LET’S BUILD SOMETHING <ArrowRight size={15}/></a></div>
<div className="hero-proof-strip"><div><strong>17K+</strong><span>FOLLOWERS ACROSS MANAGED PAGES</span></div><div><strong>07</strong><span>BRAND PROJECTS</span></div><div><strong>06</strong><span>DIGITAL BUILDS</span></div></div>
<div className="hero-footnote"><span><i className="availability-dot"/> OPEN TO SELECT PROJECTS & COLLABORATIONS</span><span>REWA, INDIA <b>·</b> WORKING EVERYWHERE</span></div>
</div>
<div className="hero-stage hero-carousel" aria-label="Selected highlights slideshow" role="region" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(-1);}if(e.key==='ArrowRight'){e.preventDefault();go(1);}}} tabIndex="0">
<HeroAtmosphere/>
<svg className="hero-ribbon-fallback" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="hero-ribbon-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#14264A"/><stop offset=".34" stopColor="#2864ED"/><stop offset=".56" stopColor="#56E1F4"/><stop offset=".74" stopColor="#8264F5"/><stop offset="1" stopColor="#101C36"/></linearGradient></defs><path d="M8 86C23 76 19 31 42 20c20-10 43 4 49 20 7 19-14 30-29 39" fill="none" stroke="url(#hero-ribbon-gradient)" strokeWidth="8" strokeLinecap="round"/><path d="M8 86C23 76 19 31 42 20c20-10 43 4 49 20 7 19-14 30-29 39" fill="none" stroke="#B5F5FF" strokeOpacity=".78" strokeWidth="1.15" strokeLinecap="round"/></svg>
<div className="hero-stage-top"><span>THE CREATIVE SIGNAL</span><span>REWA · INDIA</span></div>
<button className="hero-slide-preview hero-slide-preview-prev" type="button" onClick={()=>go(-1)} aria-label={'Previous highlight: '+previous.title}>
<Img file={previous.file} alt="" loading="lazy" sizes="(max-width: 760px) 28vw, 160px"/><span>{previous.label}</span>
</button>
<div className={'hero-slide-frame hero-slide-frame-'+current.key} key={current.key}>
<Img innerRef={imageRef} file={current.file} className={'hero-slide-image hero-slide-image-'+current.fit} alt={current.alt} fetchPriority={active===0?'high':'auto'} loading={active===0?'eager':'lazy'} sizes="(max-width: 760px) 92vw, (max-width: 1200px) 48vw, 680px" style={{objectPosition:current.position||'center'}}/>
<div className="hero-slide-topline"><span>{current.kind}</span><span>FIG. 0{active+1}</span></div>
<div className="hero-carousel-caption" aria-live="polite"><div><small>{current.label}</small><h3>{current.title}</h3><p>{current.detail}</p></div><span className="hero-caption-action"><ArrowUpRight size={17}/></span></div>
</div>
<button className="hero-slide-preview hero-slide-preview-next" type="button" onClick={()=>go(1)} aria-label={'Next highlight: '+next.title}>
<Img file={next.file} alt="" loading="lazy" sizes="(max-width: 760px) 28vw, 160px"/><span>{next.label}</span>
</button>
<div className="hero-carousel-controls" aria-label="Slideshow controls">
<button className="hero-carousel-arrow" type="button" onClick={()=>go(-1)} aria-label="Previous highlight"><ArrowLeft size={16}/></button>
<div className="hero-carousel-dots">{heroHighlights.map((slide,index)=><button key={slide.key} type="button" className={index===active?'is-active':''} onClick={()=>goTo(index)} aria-label={'Show highlight '+(index+1)+': '+slide.title} aria-current={index===active?'true':undefined}><span/></button>)}</div>
<button className="hero-carousel-arrow" type="button" onClick={()=>go(1)} aria-label="Next highlight"><ArrowRight size={16}/></button>
</div>
</div>
</div>
<div className="hero-scroll"><span>SCROLL TO DISCOVER</span><i/><ArrowDown size={14}/></div><div className="hero-side-index">AMBKESHWAR DIGITAL / PERSONAL PORTFOLIO</div>
</section>;
}

function Marquee(){return <div className="marquee" aria-label="Brand strategy, content and digital growth"><div className="marquee-track">{Array.from({length:4},(_,i)=><span key={i}>STRATEGY <i>✳</i> STORYTELLING <i>✳</i> DIGITAL GROWTH <i>✳</i> CREATIVE DIRECTION <i>✳</i> HUMAN CONNECTION <i>✳</i></span>)}</div></div>;}

function IntroStatement(){return <section className="intro-statement section-pad"><div className="section-inner intro-grid"><div><Eyebrow>THE POINT OF VIEW</Eyebrow><span className="intro-index">01 / 08</span></div><div className="intro-copy"><h2>Good marketing is not louder.<br/><em>It is more meaningful.</em></h2><div className="intro-bottom"><p>It starts with understanding the people behind the numbers — what they notice, what they need and what makes them choose. Then it turns that understanding into work worth remembering.</p><a className="text-link" href={routeHref("/capabilities")}>THE WAY I WORK <ArrowUpRight size={15}/></a></div></div></div></section>;}

function Impact(){const stats=[['17K+','followers across managed pages'],['06','business pages supported'],['07','professional experiences'],['20+','content & campaign projects']];return <section className="impact-bar"><div className="section-inner impact-inner"><div className="impact-intro"><span>THE WORK, IN NUMBERS</span><small>SELECTED REPORTED SNAPSHOTS</small></div>{stats.map(([n,t],i)=><div className="impact-cell" key={t}><span>0{i+1}</span><strong>{n}</strong><small>{t}</small></div>)}</div></section>;}

function CaseStudy({item,onClose}){const close=useRef(null);useEffect(()=>{const prev=document.activeElement;document.body.classList.add('modal-open');const frame=requestAnimationFrame(()=>close.current?.focus());const key=e=>{if(e.key==='Escape')onClose();};window.addEventListener('keydown',key);return()=>{cancelAnimationFrame(frame);window.removeEventListener('keydown',key);document.body.classList.remove('modal-open');prev?.focus?.();};},[onClose]);return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}} role="presentation"><section className="case-modal" role="dialog" aria-modal="true" aria-label={item.name+' case study'}><div className="modal-head"><span>AMBKESHWAR DIGITAL <i>·</i> SELECTED WORK</span><button ref={close} onClick={onClose} aria-label="Close case study"><X/></button></div><div className="modal-body"><div className="modal-image"><Img file={item.image} alt={item.alt} loading="eager"/></div><div className="modal-copy"><Eyebrow>{item.id} / {item.sector}</Eyebrow><h2>{item.name}</h2><p className="modal-lead">{item.summary}</p><div className="modal-role"><small>MY ROLE</small><span>{item.role}</span></div>{item.result&&<div className="modal-role"><small>REPORTED SNAPSHOT</small><span>{item.result}</span></div>}<div className="modal-story"><small>THE CHALLENGE</small><p>{item.challenge}</p></div><div className="modal-story"><small>THE DIRECTION</small><p>{item.direction}</p></div><div className="modal-story"><small>SELECTED WORK</small><ul>{item.work.map(w=><li key={w}>{w}</li>)}</ul></div><a className="button button-dark" href={item.instagram} target="_blank" rel="noreferrer">VIEW PUBLIC PROFILE <ArrowUpRight size={15}/></a><p className="modal-footnote">Follower counts are historical snapshots from the supplied portfolio, not live analytics. Project descriptions are high-level summaries of the work.</p></div></div><div className="modal-footer"><span>{item.city}</span><button onClick={onClose}>BACK TO THE WORK <ArrowRight size={14}/></button></div></section></div>;}

function Work(){
const [filter,setFilter]=useState('All work');
const [active,setActive]=useState(null);
const categories=['All work','Retail & Jewellery','Fashion & Retail','Beauty & Personal Brand','Creator & Media'];
const visible=projects.filter(p=>filter==='All work'||p.category===filter);
useEffect(()=>{
const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());
return()=>cancelAnimationFrame(frame);
},[filter,visible.length]);
return <section className="work-section section-pad" id="work"><div className="section-inner">
<div className="section-heading work-heading"><div><Eyebrow>02 / SELECTED WORK</Eyebrow><h2>Real brands.<br/><em>Real movement.</em></h2></div><div className="section-heading-side"><p>Seven original brand and creator profiles, presented as the real work behind the strategy — not cropped fragments of a social feed.</p><span>07 SELECTED PROJECTS / 2026</span></div></div>
<div className="work-toolbar"><span>PROJECT INDEX <b>—</b> {String(visible.length).padStart(2,'0')} / 07</span><div className="work-filters" role="group" aria-label="Filter projects">{categories.map(category=><button className={filter===category?'is-active':''} type="button" key={category} onClick={()=>setFilter(category)}>{category}</button>)}</div></div>
<div className="project-reel-viewport" data-project-gallery>
<div className="project-grid">{visible.map((item,index)=><article className={'project-card project-card-'+item.id} key={item.slug} data-reveal>
<div className="project-card-visual-column">
<button className="project-visual" data-cursor="VIEW PROJECT" onClick={()=>setActive(item)} aria-label={'View '+item.name+' Instagram profile and case study'}>
<span className="project-device" aria-hidden="true"><span className="project-device-screen"><Img file={item.image} alt={item.alt}/></span><span className="project-device-speaker"/></span>
<span className="project-visual-number">{item.id} / 07</span><span className="project-visual-arrow"><ArrowUpRight size={19}/></span>
</button>
<div className="project-image-caption"><span><i/> ORIGINAL PROFILE CAPTURE</span><span>INSTAGRAM / {item.name.toUpperCase()}</span></div>
</div>
<div className="project-card-content">
<div className="project-meta"><span>{item.sector}</span><span>{item.category}</span></div>
<div className="project-title-row"><h3>{item.name}</h3><button type="button" onClick={()=>setActive(item)} aria-label={'Open '+item.name+' case study'}><ArrowUpRight size={18}/></button></div>
<p>{item.summary}</p>
<div className="project-result"><small>PROFILE SNAPSHOT</small><strong>{item.result}</strong></div>
<div className="project-role"><span>MY CONTRIBUTION</span><p>{item.role}</p></div>
<div className="project-card-actions">
<a className="project-instagram-link" href={item.instagram} target="_blank" rel="noreferrer"><Instagram size={15}/> VIEW INSTAGRAM PROFILE <ArrowUpRight size={14}/></a>
<button className="project-case-link" type="button" onClick={()=>setActive(item)}>VIEW CASE STUDY <ArrowUpRight size={14}/></button>
</div>
</div>
</article>)}</div>
</div>
<div className="work-endnote"><span>INDEPENDENT BRAND WORK & CONTENT SUPPORT</span><span>ORIGINAL PROFILES · REAL PROJECTS · CLEAR CONTRIBUTION</span></div>
</div>{active&&<CaseStudy item={active} onClose={()=>setActive(null)}/>}</section>;
}

function ProductPreview({item,total=6}){
return <div className={'product-preview preview-'+item.key} role="img" aria-label={item.name+' homepage-style interface preview'}>
<div className="preview-chrome"><span className="preview-window-dots"><i/><i/><i/></span><span className="preview-host">{item.host}</span><span className="preview-chrome-mark"><span className="preview-fallback-label">INTERFACE STUDY</span><span className="preview-live-label">LIVE CAPTURE</span></span></div>
{item.key==='omni'&&<div className="preview-screen omni-screen"><div className="omni-top"><b>omni<span>media</span></b><span>STUDIO&nbsp;&nbsp; WORKSPACE&nbsp;&nbsp; EXPLORE</span><i>↗</i></div><div className="omni-layout"><div className="omni-rail"><i>⌂</i><i>◈</i><i>▧</i><i>♫</i><i>◉</i></div><div className="omni-main"><small>YOUR CREATIVE SPACE</small><h4>Create. <em>Generate.</em><br/>Publish.</h4><p>Everything you need to move an idea forward.</p><div className="omni-tiles"><div className="omni-tile omni-tile-a"><span>01 / IMAGE STUDIO</span><b>Visual<br/>stories</b></div><div className="omni-tile omni-tile-b"><span>02 / VIDEO STUDIO</span><b>Motion<br/>in mind</b></div><div className="omni-tile omni-tile-c"><span>03 / AVATAR & VOICE</span><b>Make it<br/>personal</b></div></div></div><div className="omni-side"><span>QUICK CREATE</span><b>Start with a prompt</b><i>Describe your idea…</i><strong>CREATE A PROJECT ↗</strong></div></div></div>}
{item.key==='cogni'&&<div className="preview-screen cogni-screen"><div className="cogni-side"><b>cogni<span>cloud</span></b><small>WORKSPACE</small><i className="is-current">Overview</i><i>Data Studio</i><i>Knowledge</i><i>Model Studio</i><i>Agent Studio</i><i>Vision Studio</i><i>Deploy</i></div><div className="cogni-main"><div className="cogni-top"><span>ENTERPRISE WORKSPACE / OVERVIEW</span><b>●&nbsp; ALL SYSTEMS READY</b></div><h4>From raw data<br/>to <em>intelligent work.</em></h4><p>One connected foundation for your AI operations.</p><div className="cogni-studios"><div><i>▤</i><b>Data</b><small>Ingest & process</small></div><div><i>⌕</i><b>Knowledge</b><small>Search & retrieve</small></div><div><i>⌘</i><b>Agents</b><small>Build & orchestrate</small></div></div><div className="cogni-flow"><span>DATA</span><i/><span>KNOWLEDGE</span><i/><span>MODEL</span><i/><span>DEPLOY</span></div></div></div>}
{item.key==='shield'&&<div className="preview-screen shield-screen"><div className="shield-top"><b><span>O</span> OFFERSHIELD</b><span>COMPANY INTELLIGENCE&nbsp;&nbsp; ABOUT</span><i>GET STARTED ↗</i></div><div className="shield-hero"><div><small>MAKE THE NEXT MOVE WITH CONTEXT</small><h4>Know who's<br/>behind the <em>offer.</em></h4><p>Look beyond the letter. Understand the company, recruiter and terms.</p><div className="shield-search"><span>Search company, CIN or domain</span><b>↗</b></div></div><div className="shield-report"><small>INVESTIGATION WORKSPACE</small><b>Company profile</b><div><span>Official identity</span><i>REVIEW SOURCES</i></div><div><span>Recruiter details</span><i>CHECK CONTEXT</i></div><div><span>Offer terms</span><i>READ EVIDENCE</i></div><footer>Evidence first. Verdicts never assumed.</footer></div></div></div>}
{item.key==='fasal'&&<div className="preview-screen fasal-screen"><div className="fasal-top"><b>🌿 fasal<span>sathi</span></b><span>EN&nbsp;&nbsp; हिं&nbsp;&nbsp; मर&nbsp;&nbsp; ☰</span></div><div className="fasal-body"><div className="fasal-copy"><small>YOUR FIELD, IN FOCUS</small><h4>Grow with a<br/><em>clearer picture.</em></h4><p>Crop checks, local weather context and field notes — together.</p><span>OPEN FIELD DASHBOARD ↗</span></div><div className="fasal-field"><div className="fasal-sun"/><div className="fasal-leaf leaf-a"/><div className="fasal-leaf leaf-b"/><div className="fasal-leaf leaf-c"/><div className="fasal-stem"/><div className="fasal-ground"/><div className="fasal-field-tag"><b>TOMATO FIELD</b><small>PHOTO ASSESSMENT · WEATHER RISK</small></div></div></div><div className="fasal-bottom"><span>PHOTO ASSESSMENT</span><span>LOCAL FORECAST</span><span>SAVED FIELD RECORDS</span></div></div>}
{item.key==='pack'&&<div className="preview-screen pack-screen"><div className="pack-top"><b>PACK<span>WISE</span></b><span>HOW IT WORKS&nbsp;&nbsp; MATERIALS&nbsp;&nbsp; ABOUT</span><i>START A CHECK ↗</i></div><div className="pack-hero"><div className="pack-copy"><small>SMARTER PACKAGING DECISIONS</small><h4>Better fit.<br/><em>Less waste.</em></h4><p>Match your product and storage needs to a more considered packaging choice.</p><span>BUILD A PACKAGING BRIEF ↗</span></div><div className="pack-workspace"><div className="pack-step"><b>01</b><span>PRODUCT PROFILE</span><i>IN PROGRESS</i></div><div className="pack-commodity"><div className="pack-produce"><i/><i/><i/></div><div><small>SELECTED COMMODITY</small><b>Fresh produce</b><span>Whole · Respiring</span></div></div><div className="pack-choices"><span>MOISTURE</span><b>OXYGEN</b><i>SEALING</i><i>STORAGE</i></div><div className="pack-step"><b>02</b><span>COMPARE MATERIALS</span><i>03 OPTIONS</i></div></div></div></div>}
{item.key==='vayu'&&<div className="preview-screen vayu-screen"><div className="vayu-top"><b>VAYU<span>GUARD</span></b><span>CITY AIR DESK&nbsp;&nbsp; GUIDE&nbsp;&nbsp; HI / EN</span><i>MY PLACES ↗</i></div><div className="vayu-layout"><div className="vayu-copy"><small>A CLEARER VIEW. A BETTER NEXT STEP.</small><h4>Know the air.<br/><em>Plan the day.</em></h4><p>Understand the outlook, compare your hours and choose your next step.</p><span>VIEW CITY OUTLOOK ↗</span></div><div className="vayu-desk"><div className="vayu-location"><span>YOUR CITY / MODELLED OUTLOOK</span><b>Today’s air briefing</b><i>FORECAST VIEW</i></div><div className="vayu-chart"><div className="vayu-chart-grid"><i/><i/><i/></div><svg viewBox="0 0 320 86" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 C28 52 34 21 66 27 S110 68 140 56 S184 15 214 31 S265 75 320 24" fill="none" stroke="currentColor" strokeWidth="2.5"/></svg><small>HOURLY OUTLOOK</small></div><div className="vayu-pollutants"><span>PM2.5</span><span>PM10</span><span>NO₂</span><span>O₃</span><span>SO₂</span></div><div className="vayu-plan">A GOOD NEXT STEP <b>Plan around the outlook ↗</b></div></div></div></div>}
<img className="product-live-capture" src={media('projects/'+item.key+'-homepage.webp')} alt={item.name+' homepage screenshot'} loading="lazy" decoding="async" onLoad={e=>e.currentTarget.closest('.product-preview')?.classList.add('has-live-capture')} onError={e=>e.currentTarget.remove()}/><div className="preview-foot"><span>PROJECT HOMEPAGE / INTERFACE PREVIEW</span><span>{item.n} — 0{total}</span></div>
</div>;
}

function ProductCard({item,total}){
return <article className={'product-card product-card-'+item.key} key={item.key} data-reveal>
<a className="product-preview-link" href={item.href} target="_blank" rel="noreferrer" aria-label={'Open official '+item.name+' homepage'}><ProductPreview item={item} total={total}/></a>
<div className="product-card-copy">
<div className="product-card-eyebrow"><span>{item.n} / 0{total}</span><span>{item.type}</span></div>
<h3>{item.name}</h3><p>{item.detail}</p>
{item.ownership==='company-product'&&<div className="product-contribution-tag"><span>OFFICIAL PRODUCT</span><b>DEVELOPED BY ALLCOGNIX</b></div>}
<div className="product-card-stack">{item.stack.split(' · ').map(tag=><span key={tag}>{tag}</span>)}</div>
<div className="product-card-actions"><a className="product-open-link" href={item.href} target="_blank" rel="noreferrer">{item.action} <ArrowUpRight size={15}/></a>{item.sourceHref&&<a className="product-source-link" href={item.sourceHref} target="_blank" rel="noreferrer">SOURCE <Github size={13}/></a>}</div>
</div></article>;
}

function ProductWork(){
const companyProducts=productProjects.filter(item=>item.ownership==='company-product');
const portfolioProjects=productProjects.filter(item=>item.ownership==='portfolio-project');
return <section className="product-section section-pad" id="products"><div className="section-inner">
<div className="section-heading product-heading"><div><Eyebrow>03 / PRODUCT MARKETING & PROJECT WORK</Eyebrow><h2>Products & projects.<br/><em>Different roles.</em></h2></div><p>Some products I help take to market. Others are prototypes and project work I have contributed to. The distinction between company ownership and my own project work matters.</p></div>
<div className="product-group product-group-company">
<div className="product-group-heading"><div><Eyebrow>ALLCOGNIX / PRODUCT GO-TO-MARKET</Eyebrow><h3>Products I help <em>promote & sell.</em></h3></div><div className="product-role-note"><span>MY ROLE / SALES & MARKETING INTERN</span><p>OmniMedia and CogniCloud are products developed by Allcognix. My contribution is on the go-to-market side: product positioning, promotion and sales support, with a focus on growing OmniMedia subscriptions.</p></div></div>
<div className="product-section-meta"><span>COMPANY PRODUCTS · ALLCOGNIX</span><span>02 PRODUCTS <i>·</i> OFFICIAL WEBSITES</span></div>
<div className="product-grid product-grid-company">{companyProducts.map(item=><ProductCard key={item.key} item={item} total={companyProducts.length}/>)}</div>
</div>
<div className="product-group product-group-portfolio">
<div className="product-group-heading"><div><Eyebrow>PORTFOLIO / PROJECTS & PROTOTYPES</Eyebrow><h3>Things I’ve worked to <em>build & explore.</em></h3></div><p>A separate collection of project work and prototypes: OfferShield, FasalSathi AI, PACKWISE and VayuGuard. Open each live demo and inspect its source where available.</p></div>
<div className="product-section-meta"><span>PROJECT WORK · PROTOTYPES · EXPERIMENTS</span><span>04 PROJECTS <i>·</i> LIVE DEMOS & SOURCE</span></div>
<div className="product-grid product-grid-prototypes">{portfolioProjects.map(item=><ProductCard key={item.key} item={item} total={portfolioProjects.length}/>)}</div>
</div>
<div className="product-endnote"><span>PRODUCT GO-TO-MARKET / PROJECT PROTOTYPING / PRACTICAL TECHNOLOGY</span><span>CLEAR OWNERSHIP · CLEAR CONTRIBUTION</span></div>
</div></section>;
}

function CapabilityArtwork({kind}) {
const artwork = {
strategy:<div className="art-strategy-stage"><span className="strategy-orbit strategy-orbit-a"/><span className="strategy-orbit strategy-orbit-b"/><span className="strategy-core">PEOPLE<br/><b>FIRST</b></span><span className="strategy-node strategy-node-a">NEED</span><span className="strategy-node strategy-node-b">OFFER</span><span className="strategy-node strategy-node-c">INTENT</span><i className="strategy-dot strategy-dot-a"/><i className="strategy-dot strategy-dot-b"/></div>,
content:<div className="art-content-stage"><div className="content-post content-post-back"><span>01 / PLAN</span><i/><b>STORY<br/>IDEA</b></div><div className="content-post content-post-front"><span>02 / PUBLISH</span><i/><b>MAKE IT<br/><em>MATTER.</em></b><small>CONTENT WITH A POINT OF VIEW</small></div><div className="content-side-note">03 / REVIEW<br/><b>LEARN</b></div></div>,
creative:<div className="art-creative-stage"><div className="creative-poster"><small>VISUAL STUDY / 026</small><b>FORM<br/><em>& FEEL</em></b><span>LESS, BUT<br/>MORE INTENTIONAL.</span></div><div className="creative-swatch-stack"><i/><i/><i/><i/></div><div className="creative-type-sample">Aa</div></div>,
growth:<div className="art-growth-stage"><div className="growth-panel"><small>CAMPAIGN SIGNALS</small><b>TEST / LEARN / REFINE</b><div className="growth-chart"><i/><i/><i/><i/><i/><i/><svg viewBox="0 0 220 90" aria-hidden="true"><path d="M4 72 C32 66 34 47 62 53 S100 61 121 37 S163 38 178 20 S202 17 216 7"/></svg></div><div className="growth-legend"><span>REACH</span><span>RESPONSE</span><span>RETENTION</span></div></div><span className="growth-stamp">MEASURE<br/>WHAT MATTERS</span></div>,
outreach:<div className="art-outreach-stage"><svg viewBox="0 0 320 170" aria-hidden="true"><path d="M160 83 L57 35 M160 83 L265 29 M160 83 L65 137 M160 83 L265 136 M57 35 L265 29 M65 137 L265 136" fill="none"/><circle cx="160" cy="83" r="31"/><circle cx="57" cy="35" r="12"/><circle cx="265" cy="29" r="12"/><circle cx="65" cy="137" r="12"/><circle cx="265" cy="136" r="12"/></svg><div className="outreach-core">B2B<br/><b>CONTEXT</b></div><span className="outreach-chip outreach-chip-a">RESEARCH</span><span className="outreach-chip outreach-chip-b">OUTREACH</span><span className="outreach-chip outreach-chip-c">FOLLOW-UP</span></div>,
research:<div className="art-research-stage"><div className="research-card research-card-back"><small>01 / QUESTION</small><b>What needs<br/>to change?</b><i/></div><div className="research-card research-card-mid"><small>02 / INSIGHT</small><b>Find the<br/>useful signal.</b><i/></div><div className="research-card research-card-front"><small>03 / OUTPUT</small><b>Make an idea<br/>testable.</b><i/></div><span className="research-connector">BRIEF → CLARITY → BUILD</span></div>
};
return <div className={'capability-art capability-art-'+kind} aria-hidden="true">{artwork[kind]}</div>;
}

function Capabilities(){const items=[{icon:Target,visual:'strategy',title:'Strategy & audience insight',copy:'Understand the audience, offer and buying context before deciding what the brand should say.'},{icon:Clapperboard,visual:'content',title:'Content & social media',copy:'Content calendars, reels, carousels and publishing systems that give a brand a consistent voice.'},{icon:Palette,visual:'creative',title:'Creative direction',copy:'Visual consistency, campaign concepts and brand communication that feel considered, not templated.'},{icon:TrendingUp,visual:'growth',title:'Campaigns & growth',copy:'Plan, publish, review the response and improve the next iteration using practical audience signals.'},{icon:Users,visual:'outreach',title:'B2B marketing & outreach',copy:'Market research, prospect communication, LinkedIn presence and relationship-led business development.'},{icon:BookOpen,visual:'research',title:'Research & product thinking',copy:'Turn a complicated brief into a useful message, a clear experience and a product people can understand.'}];return <section className="capabilities-section section-pad" id="capabilities"><div className="section-inner"><div className="section-heading"><div><Eyebrow>04 / CAPABILITIES</Eyebrow><h2>Many disciplines.<br/><em>One clear intention.</em></h2></div><p>Good marketing is not simply more content. It is choosing the right message, making it easy to understand and giving the audience a clear next step.</p></div><div className="capability-grid">{items.map(({icon:Icon,visual,title,copy},i)=><article className={'capability-card capability-card-'+visual} data-reveal key={title}><div className="capability-card-top"><span>0{i+1} / PRACTICE</span><Icon size={20} strokeWidth={1.35}/></div><CapabilityArtwork kind={visual}/><h3>{title}</h3><p>{copy}</p><span className="capability-underline"/></article>)}</div><div className="capability-footer"><span>UNDERSTAND BEFORE CREATING.</span><span>CLARITY BEFORE CONTENT.</span><span>RELATIONSHIPS BEFORE REACH.</span></div></div></section>;}

function ApproachVisual({kind}){
const art={
understand:<svg viewBox="0 0 320 150" role="presentation">
<circle className="draw-path orbit-ring" cx="158" cy="75" r="56" fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<circle className="draw-path" cx="158" cy="75" r="38" fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1" opacity=".55"/>
<path className="draw-path" d="M158 11V39M158 111V139M94 75H122M194 75H222M113 30L132 49M184 101L203 120M203 30L184 49M132 101L113 120" fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1" opacity=".6"/>
<path className="draw-path" d="M124 87C132 73 145 67 158 67C171 67 184 73 192 87" fill="none" stroke="currentColor" strokeWidth="1.3" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<circle cx="158" cy="57" r="10" fill="none" stroke="currentColor" strokeWidth="1.3"/>
<path d="M140 96C143 84 149 79 158 79C167 79 173 84 176 96" fill="none" stroke="currentColor" strokeWidth="1.3"/>
<circle className="reveal-node" cx="92" cy="40" r="4" fill="#06B6D4"/><circle className="reveal-node" cx="229" cy="48" r="3" fill="#06B6D4"/><circle className="reveal-node" cx="210" cy="119" r="4" fill="#06B6D4"/>
<path d="M30 34H80M240 106H292" stroke="currentColor" strokeWidth=".8" opacity=".35"/>
<text x="30" y="25" className="art-label">LISTEN FIRST</text><text x="239" y="96" className="art-label">OBSERVE</text>
</svg>,
angle:<svg viewBox="0 0 320 150" role="presentation">
<path className="draw-path" d="M37 42L140 68L283 25M37 112L140 84L283 123" fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1" opacity=".6"/>
<path className="draw-path prism-edge" d="M160 29L206 75L160 121L114 75Z" fill="rgba(217,189,141,.10)" stroke="currentColor" strokeWidth="1.2" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<path d="M160 29V121M114 75H206" stroke="currentColor" strokeWidth=".7" opacity=".3"/>
<path className="draw-path" d="M37 42L113 75M37 112L113 75M207 75L283 25M207 75L283 123" fill="none" stroke="#06B6D4" strokeWidth="1.2" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<circle className="reveal-node" cx="37" cy="42" r="5" fill="#06B6D4"/><circle className="reveal-node" cx="37" cy="112" r="5" fill="#06B6D4"/><circle className="reveal-node" cx="283" cy="25" r="5" fill="#06B6D4"/><circle className="reveal-node" cx="283" cy="123" r="5" fill="#06B6D4"/>
<circle cx="160" cy="75" r="12" fill="#06B6D4"/><path d="M155 75H165M160 70V80" stroke="#15263A" strokeWidth="1.2"/>
<text x="18" y="27" className="art-label">AUDIENCE</text><text x="18" y="136" className="art-label">NEED</text><text x="252" y="14" className="art-label">VALUE</text><text x="249" y="143" className="art-label">MESSAGE</text>
</svg>,
create:<svg viewBox="0 0 320 150" role="presentation">
<rect x="58" y="20" width="142" height="105" rx="1" fill="rgba(217,189,141,.06)" stroke="currentColor" strokeWidth="1" transform="rotate(-5 58 20)"/>
<rect x="85" y="29" width="156" height="105" rx="1" fill="#20384F" stroke="#06B6D4" strokeWidth="1"/>
<rect x="98" y="41" width="56" height="79" fill="#2563EB" opacity=".72"/>
<path d="M106 106L123 81L139 96L154 75" fill="none" stroke="#F8FAFC" strokeWidth="1.1"/>
<circle cx="120" cy="59" r="6" fill="#F8FAFC" opacity=".9"/>
<path d="M169 46H226M169 57H211M169 68H220" stroke="#06B6D4" strokeWidth="1.1" opacity=".8"/>
<path d="M169 85H226M169 93H217M169 101H228" stroke="#F8FAFC" strokeWidth=".8" opacity=".35"/>
<circle cx="210" cy="78" r="13" fill="#06B6D4"/><path d="M207 71L217 78L207 85Z" fill="#15263A"/>
<path className="draw-path" d="M42 130H278" fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1" opacity=".45"/>
<circle className="reveal-node" cx="43" cy="130" r="3" fill="#06B6D4"/><circle className="reveal-node" cx="278" cy="130" r="3" fill="#06B6D4"/>
<text x="26" y="17" className="art-label">IDEA → EXECUTION</text>
</svg>,
improve:<svg viewBox="0 0 320 150" role="presentation">
<path d="M42 27V120H284" fill="none" stroke="currentColor" strokeWidth=".8" opacity=".4"/>
<path d="M42 49H284M42 73H284M42 97H284" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".16"/>
<rect x="67" y="82" width="18" height="38" fill="#2563EB" opacity=".7"/><rect x="105" y="67" width="18" height="53" fill="#06B6D4" opacity=".82"/><rect x="143" y="54" width="18" height="66" fill="#2563EB"/><rect x="181" y="35" width="18" height="85" fill="#06B6D4"/>
<path className="draw-path" d="M48 88C81 86 94 72 114 77S153 61 171 55S215 35 236 27" fill="none" stroke="#F8FAFC" strokeWidth="1.5" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<path d="M228 26L239 25L235 36" fill="none" stroke="#F8FAFC" strokeWidth="1.5"/>
<circle className="reveal-node" cx="236" cy="27" r="4" fill="#06B6D4"/>
<rect x="239" y="86" width="45" height="25" rx="12" fill="rgba(217,189,141,.12)" stroke="#06B6D4" strokeWidth=".8"/>
<text x="261" y="102" textAnchor="middle" className="art-label">LEARN</text>
<text x="42" y="15" className="art-label">TEST · MEASURE · REFINE</text>
</svg>
};
return <div className={'approach-visual approach-visual-'+kind} aria-hidden="true"><div className="approach-visual-glow"/>{art[kind]}<span className="approach-visual-index">FIELD NOTE / {kind==='understand'?'A':kind==='angle'?'B':kind==='create'?'C':'D'}</span></div>;
}

function Approach(){
const items=[
{n:'01',kind:'understand',title:'Understand',copy:'Start with the business, the customer, its offer and the context it competes in.'},
{n:'02',kind:'angle',title:'Find the angle',copy:'Clarify the message, audience and the reason someone should choose the brand.'},
{n:'03',kind:'create',title:'Create with intent',copy:'Turn the direction into useful content, campaigns, stories and conversations.'},
{n:'04',kind:'improve',title:'Learn & improve',copy:'Review what the audience responds to, keep what works and improve the next iteration.'}
];
return <section className="approach-section section-pad" id="approach"><div className="section-inner">
<div className="approach-intro"><Eyebrow>THE APPROACH</Eyebrow><h2>A better way<br/><em>to move forward.</em></h2><p>Simple, collaborative and grounded in the real needs of the business. Every step should make the next one clearer.</p></div>
<div className="approach-flowline"><span>THE WORKING SEQUENCE</span><span>OBSERVE <i>→</i> POSITION <i>→</i> CREATE <i>→</i> REFINE</span></div>
<div className="approach-grid">{items.map(item=><article className={'approach-card approach-card-'+item.kind} data-reveal key={item.n}>
<div className="approach-card-top"><span>{item.n}</span><i><ArrowUpRight size={16}/></i></div>
<ApproachVisual kind={item.kind}/>
<div className="approach-card-copy"><h3>{item.title}</h3><p>{item.copy}</p></div>
</article>)}</div>
<div className="approach-signature"><span>THE PRINCIPLE</span><b>Clarity first. Creative second. Progress always.</b><i>AG / 2026</i></div>
</div></section>;
}


function ExperienceBrand({item}){
const [failed,setFailed]=useState(false);
return <div className={'experience-brand-lockup '+(item.logoClass||'')}>
{item.logo&&!failed?<img src={item.logo} alt={item.logoAlt||item.org+' logo'} loading="lazy" onError={()=>setFailed(true)}/>:<div className="experience-brand-wordmark"><b>{item.logoFallback||item.org}</b><small>{item.logoLabel||item.org}</small></div>}
</div>;
}

function Experience(){return <section className="experience-section section-pad" id="experience"><div className="section-inner experience-layout"><div className="experience-intro"><Eyebrow>05 / EXPERIENCE</Eyebrow><h2>Learning by<br/><em>doing the work.</em></h2><p>Hands-on work across SaaS product marketing, B2B business development, education, creator content, market research and independent brand growth.</p><div className="experience-intro-note"><span>07</span><div><b>WORKING CONTEXTS</b><small>Different teams. Different audiences. Practical learning.</small></div></div><a className="text-link" href={resumeUrl} download>DOWNLOAD RÉSUMÉ <Download size={14}/></a></div><div className="experience-list"><svg className="experience-timeline-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="timeline-track" d="M24 4 C24 13 76 14 76 25 S24 38 24 50 S76 63 76 75 S24 87 24 96"/><path className="timeline-tracer" d="M24 4 C24 13 76 14 76 25 S24 38 24 50 S76 63 76 75 S24 87 24 96"/></svg>{roles.map(item=><article className="experience-item" data-reveal key={item.n}><div className={'experience-art experience-art-'+item.n}><ExperienceBrand item={item}/><span className="experience-art-number">{item.n} / 07</span><i/><small>{item.domain}</small></div><div className="experience-detail"><small>{item.period}</small><h3>{item.org}</h3><p>{item.role}</p><b>{item.focus}</b></div><ArrowUpRight className="experience-arrow" size={16}/></article>)}</div></div></section>;}

const campusPrograms=[
{n:'01',mark:'NC',org:'Naukri Campus',program:'Campus Ambassador',date:'15 DEC 2026',status:'SELECTED',detail:'Welcome to the squad. The selection email states that the programme chose a small group from 10,037 applicants.',proof:'SELECTION CONFIRMATION',image:'campus/naukri-selection.webp',alt:'Naukri Campus ambassador welcome email, reconstructed from the original message.' ,emailType:'naukri'},
{n:'02',mark:'E27',org:'E-Summit ’27 · MNIT Jaipur',program:'Campus Ambassador',date:'15 DEC 2026',status:'APPROVED',detail:'Application approved for E-Summit ’27. A personal referral code and sharing link were issued with the confirmation.',proof:'APPROVAL & REFERRAL',code:'AMBKESHWAR50',href:'https://esummit.ecellmnit.org.in/r/AMBKESHWAR50',image:'campus/esummit-approval.webp',alt:'E-Summit 27 campus ambassador approval email, reconstructed from the original message.',emailType:'esummit'},
{n:'03',mark:'AU',org:'Avantika University',program:'VBT ’26–27 Campus Ambassador',date:'10 DEC 2026',status:'SELECTED',detail:'Selected for the VBT ’26–27 Campus Ambassador opportunity at Avantika University.',proof:'SELECTION CONFIRMATION',image:'campus/avantika-selection.webp',alt:'Avantika University VBT 26–27 campus ambassador selection email, reconstructed from the original message.',emailType:'avantika'},
{n:'04',mark:'CC',org:'CampusCrew',program:'CampusCrew Ambassador Program',date:'19 DEC 2026',status:'SELECTED · PORTAL ACTIVATION PENDING',detail:'Selected after review of 84,000+ applications. The follow-up asks ambassadors to sign in and confirm portal activation.',proof:'SELECTION CONFIRMATION · PUBLIC COPY',href:'https://ambassador.campuscrew.in/',image:'campus/campuscrew-selection.webp',alt:'CampusCrew ambassador selection confirmation email. Private login details are omitted from the public preview.',emailType:'campuscrew'},
{n:'05',mark:'SB',org:'SmartBridge',program:'Campus Ambassador Program',date:'2026',status:'SHORTLISTED · ORIENTATION INVITED',detail:'Shortlisted for the SmartBridge Campus Ambassador Program and invited to its orientation session. The message describes a platform walkthrough and an overview of the next selection steps.',proof:'SHORTLISTING CONFIRMATION',emailType:'smartbridge'},
{n:'06',mark:'UN',org:'Unstop',program:'Campus Champion · SATI, Vidisha',date:'26 DEC 2026',status:'OFFICIAL CAMPUS CHAMPION',detail:'Appointed as the official Unstop Campus Champion for Samrat Ashok Technological Institute (SATI), Vidisha. The onboarding letter outlines campus events, student-community building and collaboration with college clubs.',proof:'OFFICIAL SELECTION LETTER',emailType:'unstop'}
];


function CampusEmailPreview({type,compact=false}){
const details={
naukri:{sender:'Naukri Campus Ambassadors',date:'15 DEC 2026',subject:"You're an Ambassador now!",mark:'NC'},
esummit:{sender:'E-Summit MNIT Jaipur',date:'15 DEC 2026',subject:"You're an E-Summit ’27 Campus Ambassador",mark:'E27'},
avantika:{sender:'Avantika University · Unstop',date:'10 DEC 2026',subject:"Congratulations! You’re Selected as a Campus Ambassador for VBT’26–27",mark:'AU'},
campuscrew:{sender:'Aaradhya Gupta · Founder, CampusCrew',date:'19 DEC 2026',subject:"Congratulations! You're Selected | CampusCrew Ambassador",mark:'CC'},
careers360:{sender:'Rashmi Pal · Careers360',date:'11 DEC 2026',subject:'Careers360: Application Selected for Campus Ambassador Program 2026',mark:'C360'},
smartbridge:{sender:'SmartBridge Campus Ambassador Program',date:'2026',subject:"Congratulations! You’re Shortlisted! 🎉",mark:'SB'},
unstop:{sender:'Team Unstop',date:'26 DEC 2026',subject:'Letter of Selection - Unstop Campus Champion',mark:'UN'}
};
const meta=details[type]||details.naukri;
return <div className={'campus-email-preview campus-email-'+type+(compact?' is-compact':' is-expanded')} aria-label={meta.subject}>
<div className="campus-email-toolbar"><span className="campus-email-back">←</span><span className="campus-email-appmark">✉</span><span className="campus-email-toolbar-label">{type==='unstop'?'SELECTION LETTER':'MESSAGE PREVIEW'}</span><time>{meta.date}</time></div>
<div className="campus-email-heading"><h4>{meta.subject}</h4><div className="campus-email-sender"><b>{meta.mark}</b><span><strong>{meta.sender}</strong><small>to Ambkeshwar</small></span><time>{meta.date}</time></div></div>
<div className="campus-email-message">
{type==='naukri'&&<div className="campus-mail-naukri">
<div className="naukri-mail-brands"><span className="naukri-mail-wordmark">naukri <b>CAMPUS</b></span><span className="naukri-mail-squad">YOUNG TURKS <i> / </i> CAMPUS SQUAD</span></div>
<div className="naukri-mail-banner naukri-mail-banner-designed" role="img" aria-label="Reconstructed Naukri Campus Squad welcome banner"><span>THE CAMPUS SQUAD</span><strong>YOUR NEXT CHAPTER STARTS HERE</strong></div>
<div className="naukri-mail-main"><h3>WELCOME<br/>TO THE SQUAD</h3><p>Out of <b>10037 applicants</b> you're one of the few who made it this far!</p><small>READY TO SHINE &amp; INSPIRE?</small><span className="naukri-mail-cta">Start your journey</span></div>
<div className="naukri-mail-foot">You have received this mail because your e-mail ID is registered with Naukri.com. Please do not pay money to anyone who promises to find you a job.</div>
</div>}
{type==='esummit'&&<div className="campus-mail-esummit">
<div className="esummit-mail-kicker">E-CELL · MNIT JAIPUR <span>E-SUMMIT ’27</span></div>
<h3>You’re an E-Summit ’27 Campus Ambassador</h3><p>Hi AMBKESHWAR,</p><p>Welcome aboard! Your application has been approved.</p><p>Your referral code is</p><strong className="esummit-mail-code">AMBKESHWAR50</strong><p>Share this link: everyone who signs up through it (or types your code) counts for you:</p><a href="https://esummit.ecellmnit.org.in/r/AMBKESHWAR50" target="_blank" rel="noreferrer">esummit.ecellmnit.org.in/r/AMBKESHWAR50</a>
<h4>What to do</h4><ul><li>Post E-Summit ’27 stories on Instagram with your link or code, and tag @e_cell_mnit.</li><li>Share E-Summit ’27 in your WhatsApp groups with your link or code.</li></ul>
</div>}
{type==='avantika'&&<div className="campus-mail-avantika">
<div className="avantika-mail-hero"><span>VISION : BEYOND TOMORROW</span><h3>VBT’26 Campus Ambassador Opportunity</h3><small>AVANTIKA UNIVERSITY · UJJAIN</small></div>
<p>Dear <b>Ambkeshwar Gupta</b>,</p><p>Greetings from Avantika University!</p><p><b>Congratulations!</b> We are pleased to inform you that you have been selected as a <b>Campus Ambassador for VISION : Beyond Tomorrow (VBT’26–27)</b>, the flagship national-level technology fest of Avantika University.</p><p>We welcome you to the VBT team and look forward to your enthusiasm, contribution, and active involvement in promoting the fest across your campus and network.</p><p>To stay connected and receive important announcements, updates, and instructions, kindly join the official WhatsApp group.</p><div className="avantika-mail-note"><b>ONBOARDING</b><span>Joining the official WhatsApp group and submitting the onboarding form are mandatory for selected Campus Ambassadors.</span></div><p>Regards,<br/><b>VBT Team</b><br/>VISION : Beyond Tomorrow<br/>Avantika University, Ujjain</p>
</div>}
{type==='campuscrew'&&<div className="campus-mail-campuscrew">
<div className="campuscrew-mail-kicker">CAMPUSCREW / AMBASSADOR PROGRAM</div><h3>CONGRATULATIONS!<br/>YOU MADE IT! 🚀</h3><p>Hey Ambkeshwar,</p><p>After evaluating <b>84,000+ applications</b> from across India, we're thrilled to announce that <b>you have been selected as a CampusCrew Ambassador!</b></p><p>Welcome to the crew. You're now officially representing CampusCrew at your institution!</p>
<div className="campuscrew-mail-redaction"><b>PRIVATE LOGIN DETAILS HIDDEN</b><span>Personal portal credentials are intentionally omitted from this public portfolio preview.</span></div>
<p><b>NEXT STEP:</b> Log in to the Official Ambassador Portal and reply to the email with <b>“DONE”</b>. The team will share your state's exclusive WhatsApp group link.</p><a href="https://ambassador.campuscrew.in/" target="_blank" rel="noreferrer">OPEN OFFICIAL AMBASSADOR PORTAL ↗</a><p className="campuscrew-mail-signoff">Warm regards,<br/><b>Aaradhya Gupta</b><br/>Founder, CampusCrew</p>
</div>}
{type==='careers360'&&<div className="campus-mail-careers">
<div className="careers-mail-brand"><span>careers</span><b>360</b><small>CAMPUS AMBASSADOR PROGRAM</small></div><p>Dear Applicant,</p><h3>Congratulations!</h3><p>You have been selected for Careers360’s Campus Ambassador Program. Your internship commences today, i.e. <b>11th Dec, 2026.</b></p><div className="careers-mail-session"><small>INDUCTION SESSION</small><strong>11 DEC 2026 · 5:30 PM</strong><span>Google Meet · Orientation 2026</span></div><p>Kindly join for the induction session at 5:30 PM today. The meeting link was provided in the original email.</p><p>Your day-to-day task will be to generate reviews on Careers360’s Review Portal by inviting peers and colleagues to review their respective colleges.</p><p className="careers-mail-signoff">Regards,<br/><b>Team Careers360</b></p></div>}
{type==='smartbridge'&&<div className="campus-mail-smartbridge">
<div className="smartbridge-mail-banner"><strong>Congratulations! You’re Shortlisted! 🎉</strong><span>Join the SmartBridge Campus Ambassador Orientation Session.</span></div>
<p>Hi <b>AMBKESHWAR GUPTA</b>,</p>
<p>You’ve been shortlisted for the SmartBridge Campus Ambassador Program. We’re excited to connect with you and explore how you can represent SmartBridge on your campus.</p>
<p>Join us for an interactive session where we’ll introduce you to the program, outline the next steps, and share what it means to be a <b>SmartBridge Campus Ambassador.</b></p>
<h4>What to Expect:</h4>
<ul><li><b>CA Platform Walkthrough:</b> Explore the Campus Ambassador platform and understand its features and activities.</li><li><b>Selection Process:</b> Understand the next steps and activities.</li></ul>
</div>}
{type==='unstop'&&<div className="campus-mail-unstop">
<div className="unstop-mail-wordmark">unstop</div>
<h3>Letter of Selection - Unstop Campus Champion</h3>
<p className="unstop-letter-date"><b>Date:</b> 26th December, 2026</p>
<p>To <b>Ambkeshwar Gupta,</b></p>
<p>Congratulations on becoming the official <b>Unstop Campus Champion</b> of <b>Samrat Ashok Technological Institute (SATI), Vidisha!</b></p>
<p>Your journey as a change maker begins here. With your drive, creativity, and commitment, you’ve stepped into a role that promises growth, learning, and real impact on your campus.</p>
<p>As an <b>Unstop Campus Champion</b>, you’ll be at the heart of everything Unstop stands for, creating meaningful connections between students, opportunities, and the future they’re working towards. This is more than just a role, it's a platform for you to lead, influence, and evolve.</p>
<h4>Here’s what you’ll be doing:</h4>
<ul><li>Be the face of Unstop in your college.</li><li>Organize competitions, hackathons, workshops, and campus activities.</li><li>Build and engage your campus community.</li><li>Collaborate with college clubs and student leaders.</li><li>Drive participation in Unstop opportunities.</li><li>Work with Team Unstop on campaigns and projects.</li><li>Create a meaningful impact on your campus.</li></ul>
<h4>What you’ll get:</h4>
<ul><li>Certificate of Excellence on completion.</li><li>Recognition at Unstop Talent Awards.</li><li>Internship opportunity, Unstop merchandise and bonus rewards (performance based).</li><li>Online session with Ankit Aggarwal, Unstop CEO &amp; Founder.</li><li>Access to Unstop Pro and eligible grand prizes.</li></ul>
<p>You now carry the spirit of <b>#BeUnstoppable</b>, a mindset that goes beyond campus and into your career, your network, and your story.</p>
<div className="unstop-mail-note"><b>ONBOARDING LETTER:</b> Certificate of Completion will be issued only after successful completion of the program.</div>
<p>All the best,<br/><b>Team Unstop</b></p>
</div>}
</div>
</div>;
}


const githubHeatCells = Array.from({length:364},(_,index)=>{
  const week=Math.floor(index/7),day=index%7;
  if(week<19)return 0;
  const signal=(week*11+day*7+week*day)%19;
  return signal>15?4:signal>12?3:signal>8?2:signal>5?1:0;
});

function GithubActivityGrid(){
return <div className="mantri-github-heatmap" aria-label="Decorative contribution-grid motif alongside the reported annual total">{githubHeatCells.map((level,index)=><i className={'heat-'+level} key={index}/>)}</div>;
}

function CampusMomentum(){
const outreach=[
['13,256','TOTAL SENT'],
['55.68%','OPEN RATE'],
['10%','CLICK RATE'],
['6.35%','REPLY RATE']
];
return <div className="campus-momentum">
  <div className="mantri-feature-layout">
    <div className="mantri-identity-card" data-reveal>
      <div className="mantri-identity-top">
        <div className="mantri-gfg-lockup"><span>GfG</span><b>GeeksforGeeks</b></div>
        <small>2027 <i>/</i> MANTRI</small>
      </div>
      <div className="mantri-identity-name">
        <span>CAMPUS MANTRI</span>
        <h3>AMBKESHWAR<br/>GUPTA</h3>
        <p>SAMRAT ASHOK TECHNOLOGICAL INSTITUTE (SATI), VIDISHA</p>
      </div>
      <div className="mantri-identity-handle">
        <span>GFG USERNAME</span>
        <b>officialambk3sn3</b>
      </div>
      <div className="mantri-identity-orbit" aria-hidden="true"/>
      <span className="mantri-identity-index">GEEKSFORGEEKS · CAMPUS LEADERSHIP</span>
    </div>
    <div className="mantri-appointment-copy" data-reveal>
      <Eyebrow>01 JANUARY 2027 / OFFICIAL APPOINTMENT</Eyebrow>
      <h3>Leading a campus community.<br/><em>One student at a time.</em></h3>
      <p>Appointed as the official GeeksforGeeks representative at SATI, Vidisha, for a six-month term beginning 1 January 2027.</p>
      <div className="mantri-appointment-facts">
        <div><small>ROLE</small><b>Campus Mantri</b></div>
        <div><small>TERM</small><b>6 months · Jan–Jun 2027</b></div>
        <div><small>APPOINTED BY</small><b>Sandeep Jain · Founder, GeeksforGeeks</b></div>
      </div>
      <details className="mantri-letter-details">
        <summary>Read appointment letter details <ArrowUpRight size={14}/></summary>
        <div>
          <p>“We’re pleased to appoint you as Campus Mantri, the official GeeksforGeeks representative at Samrat Ashok Technological Institute (SATI), Vidisha, for six months beginning 1 January 2027.”</p>
          <p>The appointment asks you to connect students with GeeksforGeeks, organize campus events and help peers discover learning opportunities, while leading with integrity and professionalism.</p>
          <small>ISSUED 1 JANUARY 2027 · SIGNED BY SANDEEP JAIN, FOUNDER AT GEEKSFORGEEKS</small>
        </div>
      </details>
    </div>
  </div>
  <div className="campus-momentum-panels">
    <article className="campus-momentum-panel github-momentum-panel" data-reveal>
      <div className="momentum-panel-top"><span>BUILDING IN PUBLIC</span><small>GITHUB / 2026</small></div>
      <div className="github-momentum-number"><strong>942</strong><span>contributions<br/>in 2026</span></div>
      <GithubActivityGrid/>
      <div className="github-momentum-foot"><span>CONSISTENCY OVER TIME</span><span>2026 ACTIVITY SNAPSHOT</span></div>
    </article>
    <article className="campus-momentum-panel outreach-momentum-panel" data-reveal>
      <div className="momentum-panel-top"><span>OUTREACH PERFORMANCE</span><small>LAST 45 DAYS · DASHBOARD SNAPSHOT</small></div>
      <div className="outreach-metrics-grid">
        {outreach.map(([value,label])=><div className="outreach-metric" key={label}><strong>{value}</strong><small>{label}</small></div>)}
      </div>
      <div className="outreach-opportunity-strip">
        <div><strong>395</strong><span>OPPORTUNITIES</span></div>
        <i/>
        <div><strong>$3,526</strong><span>DASHBOARD VALUE</span></div>
      </div>
      <svg className="outreach-trend-visual" viewBox="0 0 600 86" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 13 C35 17 42 81 92 82 S158 79 186 53 S239 7 294 8 S366 30 414 29 S505 24 540 45 S575 67 600 72 L600 86 L0 86Z" fill="rgba(37,99,235,.22)"/>
        <path d="M0 13 C35 17 42 81 92 82 S158 79 186 53 S239 7 294 8 S366 30 414 29 S505 24 540 45 S575 67 600 72" fill="none" stroke="#3B9BFF" strokeWidth="2.4"/>
        <path d="M0 84 C130 83 180 82 240 81 S360 78 420 80 S520 77 600 79" fill="none" stroke="#38BDA3" strokeWidth="1.2" opacity=".8"/>
      </svg>
    </article>
  </div>
  <p className="campus-momentum-note">Figures are shown as captured in the supplied GitHub and outreach dashboard screenshots. The contribution grid and trend line are visual summaries; no live account connection is implied.</p>
</div>;
}

function CampusCommunity(){
const [active,setActive]=useState(null);
const openProof=item=>setActive({emailType:item.emailType,image:item.image,alt:item.alt,title:item.org+' · '+item.program,kicker:item.emailType==='unstop'?'SELECTION LETTER / REBUILT FROM ORIGINAL ONBOARDING PDF':item.emailType==='smartbridge'?'MESSAGE PREVIEW / REBUILT FROM SUPPLIED SCREENSHOT':'MESSAGE PREVIEW / REBUILT FROM ORIGINAL EMAIL CONTENT',type:item.proof});
const careersSelection={emailType:'careers360',alt:'Careers360 campus ambassador selection email reconstructed from the original message.',title:'Careers360 · Campus Ambassador Program Selection',kicker:'MESSAGE PREVIEW / SELECTION CONFIRMATION',type:'SELECTION CONFIRMATION'};
return <section className="campus-section section-pad" id="campus"><div className="section-inner">
<div className="section-heading campus-heading"><div><Eyebrow>06 / CAMPUS & COMMUNITY</Eyebrow><h2>Chosen to connect.<br/><em>Ready to represent.</em></h2></div><p>Selection emails and formal onboarding letters, presented as readable message previews. Open any record to inspect what was communicated.</p></div>
<CampusMomentum/>
<div className="campus-topline"><span>ORIGINAL COMMUNICATIONS / CAMPUS PROGRAMME RECORDS</span><span>2026 — 2027 <i>·</i> 07 PROGRAMME RECORDS</span></div>
<div className="campus-grid campus-grid-proof">{campusPrograms.map(item=><article className={'campus-card campus-proof-card'+(item.n==='01'?' campus-card-featured':'')} data-reveal key={item.n}>
<button className="campus-proof-image" type="button" data-cursor="OPEN MESSAGE" onClick={()=>openProof(item)} aria-label={'Open '+item.org+' email preview'}><CampusEmailPreview type={item.emailType} compact/><span>OPEN MESSAGE PREVIEW <ArrowUpRight size={14}/></span></button>
<div className="campus-card-content"><div className="campus-card-top"><span className="campus-mark">{item.mark}</span><span className="campus-number">{item.n} / 06</span></div><div className="campus-card-copy"><small>{item.proof} <i>·</i> {item.date}</small><h3>{item.org}</h3><p className="campus-program">{item.program}</p><p className="campus-detail">{item.detail}</p>{item.code&&<div className="campus-code"><span>PERSONAL REFERRAL CODE</span><strong>{item.code}</strong><a href={item.href} target="_blank" rel="noreferrer">SHARE LINK <ArrowUpRight size={13}/></a></div>}</div><div className="campus-card-bottom"><span className="campus-status"><i/>{item.status}</span>{item.href&&<a href={item.href} target="_blank" rel="noreferrer" aria-label={'Open '+item.org+' portal or referral page'}><ArrowUpRight size={17}/></a>}</div></div>
</article>)}</div>
<div className="campus-extra campus-extra-proof"><button className="campus-extra-image campus-email-extra" type="button" data-cursor="OPEN MESSAGE" onClick={()=>setActive(careersSelection)} aria-label="Open Careers360 selection email preview"><CampusEmailPreview type={careersSelection.emailType} compact/><span>OPEN SELECTION MESSAGE <ArrowUpRight size={13}/></span></button><div className="campus-extra-copy"><small>07 / SELECTION CONFIRMATION · 11 DEC 2026</small><h3>Careers360 · Campus Ambassador Program</h3><p>Received a selection confirmation on 11 December, followed by a separate reminder for the induction session. This preview presents the selection email; the reminder was a separate communication.</p><span className="campus-extra-tag">SELECTION CONFIRMED · ORIENTATION FOLLOW-UP</span></div></div>
<p className="campus-footnote">Message previews and the Unstop selection-letter view are readable reconstructions from the supplied originals. SmartBridge is listed as shortlisted and invited to orientation; the Unstop letter confirms an official Campus Champion appointment. Private CampusCrew login credentials are intentionally hidden from the public portfolio.</p>
</div>{active&&<Lightbox item={active} onClose={()=>setActive(null)}/>}</section>;
}

function About(){return <section className="about-section section-pad" id="about"><div className="section-inner about-layout"><div className="about-collage" data-reveal><div className="about-collage-frame"><Img file="creator/her-voice-media.jpg" alt="HER VOICE Media editorial and creator project"/><span>OWN MEDIA / EDITORIAL PRACTICE</span></div><div className="about-collage-small"><Img file="brands/dheeraj-jewellers-profile.jpg" alt="Dheeraj Jewellers social media project"/><span>BRAND GROWTH / PROJECT 01</span></div><div className="about-collage-label"><b>AG</b><span>STRATEGY<br/>MEETS CURIOSITY</span></div></div><div className="about-copy" data-reveal><Eyebrow>07 / A LITTLE ABOUT ME</Eyebrow><h2>Marketing at heart.<br/>Building by <em>curiosity.</em></h2><p className="about-lead">I’m Ambkeshwar — a digital marketer, builder and B.Tech CSE (AI & Data Science) student at SATI, Vidisha.</p><p>My work sits where brand growth, clear communication and practical technology meet. I like understanding the person behind the click, the reason behind the purchase and the story a business needs to tell.</p><p>From local business growth and B2B outreach to creator content and early-stage AI products, I bring a mix of commercial curiosity, creative execution and a builder’s mindset.</p><div className="about-facts"><div><small>EDUCATION</small><strong>B.Tech · Computer Science & Engineering</strong><span>AI & Data Science · SATI, Vidisha</span></div><div><small>BASED IN</small><strong>Rewa, Madhya Pradesh</strong><span>Working across India and beyond</span></div></div><a className="text-link" href="https://www.linkedin.com/in/ambkeshwargupta" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <ArrowUpRight size={15}/></a></div></div></section>;}

function ToolkitVisual({kind}){
const art={
marketing:<svg viewBox="0 0 300 146" role="presentation">
<circle className="orbit-ring draw-path" cx="150" cy="72" r="50" fill="none" stroke="currentColor" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<circle cx="150" cy="72" r="33" fill="rgba(217,189,141,.06)" stroke="currentColor" strokeWidth=".8" opacity=".6"/>
<path d="M150 72L150 23A49 49 0 0 1 192 47Z" fill="#06B6D4" opacity=".88"/>
<circle cx="150" cy="72" r="10" fill="#15263A" stroke="#06B6D4" strokeWidth="1"/>
<path d="M145 72H155M150 67V77" stroke="#06B6D4" strokeWidth="1"/>
<rect x="24" y="28" width="46" height="25" rx="1" fill="#20384F" stroke="#42617F" strokeWidth=".8"/><text x="47" y="44" textAnchor="middle" className="art-label art-label-dark">AUDIENCE</text>
<rect x="229" y="21" width="45" height="25" rx="1" fill="#20384F" stroke="#42617F" strokeWidth=".8"/><text x="251" y="37" textAnchor="middle" className="art-label art-label-dark">SIGNAL</text>
<rect x="211" y="107" width="63" height="25" rx="1" fill="#20384F" stroke="#42617F" strokeWidth=".8"/><text x="242" y="123" textAnchor="middle" className="art-label art-label-dark">GROWTH</text>
<path className="draw-path" d="M70 40L106 57M229 35L194 57M211 115L190 95" stroke="#06B6D4" strokeWidth=".8" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<circle className="reveal-node" cx="150" cy="22" r="3" fill="#06B6D4"/>
<text x="24" y="116" className="art-label">STRATEGY / 01</text>
</svg>,
creative:<svg viewBox="0 0 300 146" role="presentation">
<rect x="35" y="21" width="148" height="102" fill="#06B6D4" opacity=".16" stroke="#06B6D4" strokeWidth=".8" transform="rotate(-6 35 21)"/>
<rect x="62" y="20" width="155" height="104" fill="#15263A" stroke="#06B6D4" strokeWidth=".9"/>
<rect x="73" y="31" width="61" height="82" fill="#2563EB" opacity=".75"/>
<path d="M81 99L99 68L116 83L133 56" stroke="#F8FAFC" fill="none" strokeWidth="1.1"/>
<circle cx="95" cy="47" r="6" fill="#F8FAFC" opacity=".9"/>
<text x="145" y="51" className="toolkit-art-type">Aa</text>
<path d="M147 66H204M147 76H194M147 86H200M147 96H188" stroke="#F8FAFC" strokeWidth="1" opacity=".6"/>
<circle cx="199" cy="105" r="13" fill="#06B6D4"/><path d="M196 98L206 105L196 112Z" fill="#15263A"/>
<path className="draw-path" d="M27 130H273" stroke="currentColor" strokeWidth=".8" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset="1" opacity=".4"/>
<text x="24" y="14" className="art-label">COMPOSITION / RHYTHM / STORY</text>
</svg>,
technology:<svg viewBox="0 0 300 146" role="presentation">
<rect x="33" y="19" width="158" height="108" fill="#15263A" stroke="#2563EB" strokeWidth=".9"/>
<path d="M33 35H191" stroke="#2563EB" strokeWidth=".8"/>
<circle cx="44" cy="27" r="2" fill="#06B6D4"/><circle cx="52" cy="27" r="2" fill="#2563EB"/><circle cx="60" cy="27" r="2" fill="#2563EB"/>
<path d="M51 55L62 64L51 73M73 73H109M51 88L62 97L51 106" fill="none" stroke="#06B6D4" strokeWidth="1.2"/>
<path d="M77 55H137M77 88H157M77 106H125" stroke="#F8FAFC" strokeWidth=".9" opacity=".4"/>
<rect x="176" y="48" width="91" height="64" fill="#1E3B55" stroke="#06B6D4" strokeWidth="1"/>
<circle className="reveal-node" cx="220" cy="80" r="17" fill="none" stroke="#06B6D4" strokeWidth="1"/>
<circle className="reveal-node" cx="220" cy="80" r="5" fill="#06B6D4"/>
<path className="draw-path" d="M191 70L203 77M191 94L203 84M220 48V33M220 112V125" fill="none" stroke="#06B6D4" strokeWidth=".9" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
<text x="34" y="14" className="art-label">SYSTEMS / MODELS / TOOLS</text>
</svg>,
research:<svg viewBox="0 0 300 146" role="presentation">
<rect x="34" y="29" width="125" height="91" fill="#1E3B55" stroke="#2563EB" strokeWidth=".8" transform="rotate(-5 34 29)"/>
<rect x="59" y="20" width="125" height="96" fill="#15263A" stroke="#06B6D4" strokeWidth=".9"/>
<path d="M73 39H165M73 49H152M73 59H158" stroke="#06B6D4" strokeWidth=".9" opacity=".65"/>
<rect x="73" y="70" width="29" height="30" fill="#2563EB" opacity=".7"/>
<path d="M109 95L119 85L131 91L145 77L165 88" fill="none" stroke="#F8FAFC" strokeWidth="1.1"/>
<circle cx="214" cy="56" r="24" fill="none" stroke="#06B6D4" strokeWidth="1.2"/><path d="M231 74L253 96" stroke="#06B6D4" strokeWidth="2" strokeLinecap="round"/>
<path d="M201 56H227M214 43V69" stroke="#06B6D4" strokeWidth=".7" opacity=".5"/>
<rect x="189" y="109" width="75" height="20" rx="10" fill="rgba(217,189,141,.10)" stroke="#42617F" strokeWidth=".8"/>
<text x="226" y="122" className="art-label" textAnchor="middle">INSIGHT</text>
<path className="draw-path" d="M183 76L194 76L201 68" fill="none" stroke="#06B6D4" strokeWidth="1" pathLength="1" strokeDasharray="1" strokeDashoffset="1"/>
</svg>
};
return <div className={'toolkit-visual toolkit-visual-'+kind} aria-hidden="true"><div className="toolkit-visual-glow"/>{art[kind]}<span className="toolkit-visual-caption">{kind==='marketing'?'AUDIENCE → MOMENTUM':kind==='creative'?'IDEA → EXPRESSION':kind==='technology'?'TOOLS → APPLICATION':'QUESTION → INSIGHT'}</span></div>;
}

function Toolkit(){
const [active,setActive]=useState(6);
const selected=constellation[active];
return <section className="toolkit-section section-pad" id="toolkit"><div className="section-inner">
<div className="section-heading"><div><Eyebrow>08 / THE TOOLKIT</Eyebrow><h2>Connected by<br/><em>curiosity.</em></h2></div><p>Seven working disciplines, connected by one practical idea: use strategy, creativity and technology to move the work forward.</p></div>
<div className="skills-constellation" data-reveal>
<svg className="constellation-links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M18 29L47 13L77 27L84 70L52 86L20 70L18 29M18 29L51 49L47 13M77 27L51 49L84 70M20 70L51 49L52 86"/><path className="constellation-pulse" d="M18 29L47 13L77 27L84 70L52 86L20 70L18 29M18 29L51 49L47 13M77 27L51 49L84 70M20 70L51 49L52 86"/></svg>
{constellation.map((node,index)=><button type="button" key={node.name} className={'constellation-node'+(active===index?' is-active':'')+(index===6?' constellation-core':'')} style={{'--node-x':node.x+'%','--node-y':node.y+'%'}} onClick={()=>setActive(index)} aria-pressed={active===index}><i/><span>{node.name}</span></button>)}
<div className="constellation-caption"><small>INTERACTIVE MAP / 07 DISCIPLINES</small><span>SELECT A NODE TO EXPLORE</span></div>
</div>
<aside className="constellation-detail" aria-live="polite" data-reveal><div><small>DISCIPLINE / {String(active+1).padStart(2,'0')}</small><h3>{selected.name}</h3><p>{selected.desc}</p></div><div className="constellation-tools"><small>IN PRACTICE</small><div>{selected.tools.map(tool=><span key={tool}>{tool}</span>)}</div></div></aside>
<div className="toolkit-footnote"><span>JUDGEMENT FIRST. TOOLS SECOND.</span><span>BUILT AROUND THE OUTCOME.</span></div>
</div></section>;
}

function Archive(){return <section className="archive-section section-pad" id="archive"><div className="section-inner"><div className="section-heading"><div><Eyebrow>09 / THE ARCHIVE</Eyebrow><h2>Work behind<br/><em>the work.</em></h2></div><p>Reels, research, campaign documents and supporting material. A closer look at how the thinking gets made.</p></div><div className="archive-visuals">{creative.map((item,i)=><a className="archive-visual" href={item.href} target="_blank" rel="noreferrer" key={item.n}><div className="archive-visual-image" data-cursor="OPEN"><Img file={item.image} alt={item.brand+' '+item.title}/><span>{item.type}</span><i><ArrowUpRight size={18}/></i></div><div className="archive-visual-info"><small>{item.n} / SELECTED CREATIVE</small><h3>{item.brand} <em>{item.title}</em></h3><span>VIEW WORK <ArrowUpRight size={13}/></span></div></a>)}</div><div className="document-list"><div className="document-list-head"><span>DOCUMENTS, RESEARCH & REPORTS</span><span>OPEN ORIGINAL FILE ↗</span></div>{archive.map(item=><a className="document-row" href={item.href} target="_blank" rel="noreferrer" key={item.n}><span className="document-number">{item.n}</span><div className="document-thumb" data-cursor="OPEN FILE">
<img src={item.imageUrl} alt={item.alt} loading="lazy" decoding="async" onError={event=>{event.currentTarget.onerror=null;event.currentTarget.src=media(item.image);}}/>
<small className="document-thumb-label">EDITORIAL PREVIEW <i>{item.imageSource}</i></small>
<span>OPEN ORIGINAL <ArrowUpRight size={12}/></span>
</div><div className="document-copy"><small>{item.kind}</small><h3>{item.title}</h3><p>{item.description}</p></div><span className="document-action">{item.action} <ArrowUpRight size={15}/></span></a>)}</div></div></section>;}

function Lightbox({item,onClose}){const close=useRef(null);useEffect(()=>{const prev=document.activeElement;document.body.classList.add('modal-open');const id=requestAnimationFrame(()=>close.current?.focus());const key=e=>{if(e.key==='Escape')onClose();};window.addEventListener('keydown',key);return()=>{cancelAnimationFrame(id);window.removeEventListener('keydown',key);document.body.classList.remove('modal-open');prev?.focus?.();};},[onClose]);return <div className="lightbox" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}><div className="lightbox-card" role="dialog" aria-modal="true" aria-label={item.title}><div className="lightbox-head"><span>{item.kicker||'AMBKESHWAR DIGITAL / THE ARCHIVE'}</span><button ref={close} onClick={onClose} aria-label="Close preview"><X/></button></div><div className={'lightbox-image'+(item.emailType?' lightbox-email-image':'')}>{item.emailType?<CampusEmailPreview type={item.emailType}/>:item.credentialProvider?<CredentialProofPreview provider={item.credentialProvider} originalImage={item.image} showOriginal/>:<Img file={item.image} alt={item.alt||item.title}/>}</div><div className="lightbox-caption"><div><small>{item.type||'SELECTED WORK'}</small><h3>{item.title}</h3></div>{item.href&&<a href={item.href} target="_blank" rel="noreferrer">OPEN ORIGINAL <ArrowUpRight size={14}/></a>}</div></div></div>;}

const credentialBadgeAssets={
'01':{image:'https://images.credly.com/images/2aff887d-ee1e-479f-b26f-dcb20d647bd6/image.png',fallbackImage:'https://images.credly.com/images/2aff887d-ee1e-479f-b26f-dcb20d647bd6/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/building-rag-apps-using-mongodb',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: Building RAG Apps Using MongoDB.'},
'02':{image:'https://images.credly.com/images/730e9c82-7869-4288-b580-9f8500a94465/image.png',fallbackImage:'https://images.credly.com/images/730e9c82-7869-4288-b580-9f8500a94465/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/building-ai-powered-search-with-mongodb-vector-sear.1',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: Building AI-Powered Search with MongoDB Vector Search.'},
'03':{image:'https://images.credly.com/images/27213be6-415d-411f-a69a-0171ca2c89f5/image.png',fallbackImage:'https://images.credly.com/images/27213be6-415d-411f-a69a-0171ca2c89f5/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/mongodb-indexing-design-fundamentals',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: MongoDB Indexing Design Fundamentals.'},
'04':{image:'https://d36ai2hkxl16us.cloudfront.net/course-uploads/ae62dcd7-abdc-4e90-a570-83eccba49043/3ms0s5jh782c-CRUDOperations.png',issuerUrl:'https://www.credly.com/badges/1a48a3d1-d6a2-4e95-9cd5-aced5e6170ca/linked_in_profile',source:'VIEW CREDLY BADGE',alt:'Official MongoDB Skill Badge: CRUD Operations in MongoDB.'},
'05':{image:'https://images.credly.com/images/592afcf7-1323-4dc4-af0d-0c3cad726e95/image.png',fallbackImage:'https://images.credly.com/images/592afcf7-1323-4dc4-af0d-0c3cad726e95/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/mongodb-advanced-schema-design-patterns-and-anti-pa',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: Advanced Schema Design Patterns and Anti-patterns.'},
'06':{image:'https://images.credly.com/images/71a08fbf-178b-4342-9b17-a5239942846c/image.png',fallbackImage:'https://images.credly.com/images/71a08fbf-178b-4342-9b17-a5239942846c/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/mongodb-schema-design-patterns-and-anti-patterns-sk',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: Schema Design Patterns and Anti-patterns.'},
'07':{image:'https://images.credly.com/images/234edfc5-0177-46e7-a61a-071f060af2f6/image.png',fallbackImage:'https://images.credly.com/images/234edfc5-0177-46e7-a61a-071f060af2f6/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/from-relational-model-sql-to-mongodbs-document-mode.1',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: From Relational Model to MongoDB Document Model.'},
'08':{image:'https://images.credly.com/images/0b4c54ef-b1d8-4aa7-a658-230b74dec7f6/image.png',fallbackImage:'https://images.credly.com/images/0b4c54ef-b1d8-4aa7-a658-230b74dec7f6/twitter_thumb_201604_blob',issuerUrl:'https://www.credly.com/org/mongodb/badge/mongodb-overview-core-concepts-and-architecture',source:'VIEW MONGODB BADGE',alt:'Official MongoDB Skill Badge: MongoDB Overview, Core Concepts and Architecture.'},
'09':{image:'https://images.credly.com/images/449ee94a-268c-4a6d-9983-0507fbdeaf46/image.png',fallbackImage:'https://images.credly.com/images/449ee94a-268c-4a6d-9983-0507fbdeaf46/twitter_thumb_201604_image.png',issuerUrl:'https://www.credly.com/org/google-cloud/badge/store-process-and-manage-data-on-google-cloud-conso',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: Store, Process, and Manage Data on Google Cloud Console.'},
'10':{image:'https://images.credly.com/images/374800df-53a7-407e-b660-1efa73da122a/image.png',fallbackImage:'https://images.credly.com/images/374800df-53a7-407e-b660-1efa73da122a/twitter_thumb_201604_image.png',issuerUrl:'https://www.credly.com/org/google-cloud/badge/configure-service-accounts-and-iam-roles-for-google',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: Configure Service Accounts and IAM Roles for Google Cloud.'},
'11':{image:'https://images.credly.com/images/cfcacbf1-1f76-40ad-be09-a5b057e31ebf/image.png',fallbackImage:'https://images.credly.com/images/cfcacbf1-1f76-40ad-be09-a5b057e31ebf/twitter_thumb_201604_image.png',issuerUrl:'https://www.credly.com/org/google-cloud/badge/build-a-website-on-google-cloud-skill-badge',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: Build a Website on Google Cloud.'},
'12':{kind:'course',issuerUrl:'https://www.skills.google/course_templates/959?locale=en',source:'VIEW GOOGLE SKILLS COURSE',alt:'Google Skills course record: Explore Generative AI in Agent Platform.'},
'13':{image:'https://cdn.qwiklabs.com/C/wwFzk2gRlCHBlvEzKrgEM93WfwaqpGFrnMH9GS4jU%3D',issuerUrl:'https://www.credly.com/org/google-cloud/badge/implement-speech-and-language-solutions-with-pre-tr',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: Implement Speech and Language Solutions with Pre-trained APIs.'},
'14':{image:'https://images.credly.com/images/2f0d66d4-9479-43e5-a101-42cda01123dc/image.png',issuerUrl:'https://www.credly.com/org/google-cloud/badge/using-the-google-cloud-speech-api',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: Using the Google Cloud Speech API.'},
'15':{image:'https://images.credly.com/images/bb8edfd1-9d69-48a3-bf81-3ab830caf393/image.png',issuerUrl:'https://www.credly.com/org/google-cloud/badge/analyze-images-with-the-cloud-vision-api-skill-badg',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: Analyze Images with the Cloud Vision API.'},
'16':{kind:'course',issuerUrl:'https://www.skills.google/course_templates/1426?locale=en',source:'VIEW GOOGLE SKILLS COURSE',alt:'Google Skills course record: Develop AI-Powered Prototypes in Google AI Studio.'},
'17':{kind:'issued-record',issuerUrl:'https://www.credly.com/badges/b0e0d30d-1074-44ba-abc1-c43308302dc9?trk=public_profile_see-credential',source:'VIEW CREDLY BADGE',alt:'Google Cloud Credly badge record: Create Your First Gemini Enterprise Application.'},
'18':{image:'https://images.credly.com/images/7623fefd-ebbd-4d8f-a053-f41dca852d9e/image.png',issuerUrl:'https://www.credly.com/org/google-cloud/badge/the-basics-of-google-cloud-compute-skill-badge',source:'VIEW GOOGLE CLOUD BADGE',alt:'Official Google Cloud Skill Badge: The Basics of Google Cloud Compute.'}
};


function CredentialProofPreview({provider,originalImage,showOriginal=false}){
const items=certifications.filter(item=>item.provider===provider);
return <div className={'credential-proof-preview credential-proof-'+(provider==='MongoDB'?'mongodb':'google')}>
<div className="credential-proof-head"><span className="credential-proof-linkedin">in</span><div><small>LINKEDIN PROFILE / 2026</small><h3>Licenses &amp; certifications</h3></div><span className="credential-proof-count">{items.length.toString().padStart(2,'0')}</span></div>
<div className="credential-proof-list">{items.map((item,index)=><div className="credential-proof-row" key={item.n}><span className="credential-proof-issuer">{provider==='MongoDB'?'M':'G'}</span><div><strong>{item.title}</strong><p>{provider}</p><small>Issued {item.period} · Credential record</small></div><span className="credential-proof-index">{String(index+1).padStart(2,'0')}</span></div>)}</div>
<div className="credential-proof-note">TEXT-LEGIBLE REFERENCE VIEW · REBUILT FROM THE SAVED LINKEDIN RECORD. THIS IS NOT A LINKEDIN SCREENSHOT.</div>
{showOriginal&&<details className="credential-proof-original"><summary>View unmodified original screenshot</summary><Img file={originalImage} alt={provider+' original LinkedIn Licenses and Certifications screenshot'}/></details>}
</div>;
}

function Credentials(){
const [active,setActive]=useState(null);
const proofItems=[
{provider:'MongoDB',image:'certifications/mongodb-linkedin-proof.webp',alt:'Original LinkedIn Licenses and Certifications screenshot showing the eight MongoDB learning credentials.',title:'MongoDB · Original LinkedIn learning record',type:'ORIGINAL LINKEDIN SCREENSHOT'},
{provider:'Google Cloud',image:'certifications/google-cloud-linkedin-proof.webp',alt:'Original LinkedIn Licenses and Certifications screenshot showing the ten Google Cloud learning credentials.',title:'Google Cloud · Original LinkedIn learning record',type:'ORIGINAL LINKEDIN SCREENSHOT'}
];
const providerMeta={
'MongoDB':{number:'01',mark:'MDB',count:'08',summary:'Document modelling, database design, indexing, vector search and retrieval-augmented generation.',topics:['DOCUMENT DATABASES','DATA MODELLING','VECTOR SEARCH']},
'Google Cloud':{number:'02',mark:'G CLOUD',count:'10',summary:'Cloud foundations, identity and access, Gemini, agent workflows, speech APIs and computer vision.',topics:['CLOUD FOUNDATIONS','GENERATIVE AI','APPLIED APIs']}
};
const openProof=provider=>{const item=proofItems.find(proof=>proof.provider===provider);if(item)setActive({...item,credentialProvider:provider,kicker:'READABLE CREDENTIAL INDEX / REBUILT FROM ORIGINAL LINKEDIN RECORD'});};
return <section className="credentials-section section-pad" id="credentials"><div className="section-inner">
<div className="section-heading credentials-heading"><div><Eyebrow>10 / CREDENTIALS & CONTINUOUS LEARNING</Eyebrow><h2>Learning,<br/><em>made visible.</em></h2></div><p>Eighteen learning records across MongoDB and Google Cloud. Official issuer badge artwork is shown wherever a public image is available; other entries link directly to their Google Skills or Credly record.</p></div>
<div className="credential-hero"><div className="credential-hero-copy"><small>LEARNING RECORD / 2026</small><h3>18 credentials.<br/><em>Two technology ecosystems.</em></h3><p>From document databases and semantic retrieval to cloud infrastructure, generative AI, speech and computer vision.</p><div className="credential-hero-tags"><span>DATABASES</span><span>CLOUD</span><span>GENERATIVE AI</span><span>APPLIED APIs</span></div></div><div className="credential-hero-stats"><div><strong>08</strong><span>MONGODB</span></div><div><strong>10</strong><span>GOOGLE CLOUD</span></div><div><strong>02</strong><span>LEARNING ECOSYSTEMS</span></div><div className="credential-hero-foot"><span>ORIGINAL LINKEDIN RECORDS</span><span>ISSUED NOV–DEC 2026</span></div></div></div>
<div className="certification-groups">{['MongoDB','Google Cloud'].map(provider=>{
const items=certifications.filter(item=>item.provider===provider);
const meta=providerMeta[provider];
return <section className={'learning-provider-group learning-provider-'+(provider==='MongoDB'?'1':'2')} key={provider} aria-labelledby={'learning-provider-'+meta.number}>
<div className="learning-provider-heading">
<div className="learning-provider-identity">
<div className="learning-provider-mark" aria-hidden="true"><b>{meta.mark}</b><span>{meta.count}</span></div>
<div className="learning-provider-title"><small>{meta.number} / LEARNING ECOSYSTEM</small><h3 id={'learning-provider-'+meta.number}>{provider}</h3><p>{meta.summary}</p></div>
</div>
<div className="learning-provider-action"><span>{meta.count} LEARNING RECORDS · {provider==='MongoDB'?'DEC 2026':'NOV 2026'}</span><button type="button" onClick={()=>openProof(provider)}>VIEW ORIGINAL LINKEDIN RECORD <ArrowUpRight size={14}/></button></div>
</div>
<div className="learning-provider-topics">{meta.topics.map(topic=><span key={topic}>{topic}</span>)}</div>
<div className="learning-grid">{items.map(item=>{
const badge=credentialBadgeAssets[item.n];
return <article className="learning-card" data-reveal key={item.n}>
<div className={'learning-card-visual learning-card-badge-visual'+(badge?.kind?' is-record-preview':'')} role="group" aria-label={badge.alt}>
{badge?.image?<img className="learning-badge-image" src={badge.image} alt={badge.alt} loading="lazy" decoding="async" onError={e=>{const fallbackImage=badge?.fallbackImage;if(fallbackImage&&!e.currentTarget.dataset.fallbackAttempted){e.currentTarget.dataset.fallbackAttempted='true';e.currentTarget.src=fallbackImage;return;}e.currentTarget.style.display='none';const fallback=e.currentTarget.parentElement.querySelector('.learning-badge-fallback');if(fallback)fallback.style.display='grid';}}/>:null}
<div className="learning-badge-fallback" style={{display:badge?.image?'none':'grid'}}>
<div className="learning-fallback-brand"><span className="google-cloud-dots"><i/><i/><i/><i/></span>{provider==='MongoDB'?'MongoDB':'Google Cloud'}</div>
<strong>{item.title}</strong>
<span className="learning-fallback-category">{provider==='MongoDB'?'DATABASES & DEVELOPER TOOLS':'CLOUD TECHNOLOGY'}</span>
<small>{badge?.kind==='issued-record'?'CREDLY BADGE RECORD · OPEN ISSUER PAGE':'GOOGLE SKILLS COURSE RECORD · NOT BADGE ARTWORK'}</small>
</div>
<div className="learning-card-visual-top"><b>{badge?.image?'OFFICIAL ISSUER BADGE':badge?.kind==='issued-record'?'ISSUED CREDLY BADGE':'COURSE RECORD'}</b><span>{item.n} / 18</span></div>
</div>
<div className="learning-card-copy">
<div className="learning-card-meta"><span>{item.area}</span><span>{item.period}</span></div>
<h4>{item.title}</h4>
<div className="learning-card-takeaway"><small>WHAT I LEARNED</small><p>{item.learning}</p></div>
<div className="learning-card-foot"><span>ORIGINAL LINKEDIN RECORD</span><div className="learning-card-foot-actions"><a href={badge.issuerUrl} target="_blank" rel="noreferrer">{badge.source} <ArrowUpRight size={12}/></a><button type="button" onClick={()=>openProof(provider)}>LINKEDIN PROOF</button></div></div>
</div>
</article>;
})}</div>
<p className="learning-visual-note">ISSUER BADGE IMAGES ARE SHOWN WHERE A PUBLIC IMAGE IS AVAILABLE. COURSE-RECORD PANELS ARE CLEARLY MARKED; THEY ARE NOT ISSUER-ISSUED BADGE ARTWORK.</p>
</section>;
})}</div>
<div className="professional-records"><div className="professional-records-heading"><div><small>SUPPORTING DOCUMENTS / 03</small><h3>Professional experience, on record.</h3></div><p>Selected offer and appointment letters from previous roles. Open a document to inspect its original copy.</p></div><div className="credential-grid">{credentials.map(item=><article className="credential-card" data-reveal key={item.n}><button className="credential-image" onClick={()=>setActive({...item,title:item.name+' · '+item.role,kicker:'APPOINTMENT LETTER / ORIGINAL DOCUMENT'})} aria-label={'Preview '+item.name+' letter'} data-cursor="PREVIEW"><Img file={item.image} alt={item.role}/><span>VIEW DOCUMENT <ArrowUpRight size={14}/></span></button><div className="credential-text"><small>{item.n} / APPOINTMENT</small><h3>{item.name}</h3><p>{item.role}</p><a href={item.href} target="_blank" rel="noreferrer">COMPANY PAGE <ArrowUpRight size={13}/></a></div></article>)}</div></div>
<div className="resume-panel"><div><small>THE COMPLETE PICTURE</small><h3>Résumé · Ambkeshwar Gupta</h3><p>Experience, selected projects, education and skills in one document.</p></div><a className="button button-gold" href={resumeUrl} download>DOWNLOAD RÉSUMÉ <Download size={15}/></a></div>
</div>{active&&<Lightbox item={active} onClose={()=>setActive(null)}/>}</section>;
}

function Testimonials(){return <section className="testimonials-section section-pad" id="testimonials"><div className="section-inner"><div className="section-heading"><div><Eyebrow>11 / COLLABORATION</Eyebrow><h2>Good work is<br/><em>remembered.</em></h2></div><p>Feedback reproduced from the previous portfolio, retaining its original attribution.</p></div><div className="testimonial-grid">{testimonials.map((item,i)=><article className="testimonial" data-reveal key={item.org}><span className="testimonial-mark">“</span><p>{item.quote}</p><div className="testimonial-by"><span>0{i+1}</span><div><b>{item.person}</b><strong>{item.org}</strong><small>{item.context}</small></div></div></article>)}</div><small className="testimonial-disclaimer">TESTIMONIALS REPRODUCED FROM THE PREVIOUS PORTFOLIO.</small></div></section>;}

function StrategyExercise(){return <section className="strategy-section section-pad" id="strategy"><div className="section-inner"><div className="strategy-intro"><Eyebrow>12 / STRATEGY EXERCISE</Eyebrow><h2>How I would grow<br/>a brand <em>organically.</em></h2><p>A self-initiated strategy exercise: taking a new fashion label from an empty social presence to a more useful, trusted content system — without relying on paid ads.</p><span>ILLUSTRATIVE EXERCISE / NOT A CLAIMED CLIENT RESULT</span></div><div className="strategy-grid">{strategy.map(([n,t,c])=><article className="strategy-row" data-reveal key={n}><span>{n}</span><div><h3>{t}</h3><p>{c}</p></div><ArrowUpRight size={16}/></article>)}</div><div className="strategy-signoff"><small>THE PRINCIPLE</small><strong>Build trust before asking for the sale.</strong></div></div></section>;}

function CreativeGallery(){const [active,setActive]=useState(null);return <section className="creative-section section-pad" id="creative"><div className="section-inner"><div className="section-heading"><div><Eyebrow>13 / CREATIVE PRACTICE</Eyebrow><h2>Brand studies<br/><em>& visual ideas.</em></h2></div><p>Independent Canva concepts made to explore visual hierarchy, copy placement and how different brands can speak through a single image.</p></div><div className="creative-grid">{designWorks.map(item=><button className="creative-card" data-reveal data-cursor="VIEW DESIGN" key={item.n} onClick={()=>setActive({...item,title:item.brand+' · '+item.title,type:'CANVA DESIGN PRACTICE',kicker:'CREATIVE ARCHIVE'})}><div className="creative-card-image"><Img file={item.image} alt={item.brand+' practice design'}/><span>VIEW CREATIVE <ArrowUpRight size={14}/></span></div><div className="creative-card-meta"><small>{item.n} / DESIGN STUDY</small><strong>{item.brand}</strong><span>{item.title}</span></div></button>)}</div><p className="creative-disclaimer">INDEPENDENT PRACTICE CONCEPTS FOR PORTFOLIO DEMONSTRATION. NOT COMMISSIONED, ENDORSED OR PUBLISHED CAMPAIGNS.</p></div>{active&&<Lightbox item={active} onClose={()=>setActive(null)}/>}</section>;}

function FieldNotes(){return <section className="notes-section section-pad" id="notes"><div className="section-inner"><div className="section-heading"><div><Eyebrow>14 / FIELD NOTES</Eyebrow><h2>Things worth<br/><em>paying attention to.</em></h2></div><p>Observations from studying content, working with local businesses and thinking about what makes a brand easier to trust.</p></div><div className="notes-grid">{notes.map(item=><article className="note-card" data-reveal key={item.n}><div><span>{item.n}</span><small>{item.topic}</small></div><h3>{item.title}</h3><p>{item.copy}</p><i><ArrowUpRight size={15}/></i></article>)}</div></div></section>;}

function Ready(){return <section className="ready-section"><div className="section-inner ready-inner"><Eyebrow dark>THE NEXT GOOD PROJECT</Eyebrow><h2>Let’s make something<br/><em>worth remembering.</em></h2><div><p>For a brand, a campaign or a conversation about where to grow next.</p><a className="button button-gold" href={routeHref("/contact")}>START A CONVERSATION <ArrowUpRight size={16}/></a></div></div></section>;}

function Contact(){
const [status,setStatus]=useState('');const [sending,setSending]=useState(false);
const submit=async e=>{e.preventDefault();if(sending)return;const form=e.currentTarget;const data=new FormData(form);if(data.get('website')){form.reset();setStatus('Thank you — your message has been received.');return;}const payload={name:data.get('name'),email:data.get('email'),business:data.get('business'),brief:data.get('brief'),website:data.get('website')};const subject='Project enquiry — '+(payload.business||payload.name||'Ambkeshwar Digital');const body=['Name: '+payload.name,'Email: '+payload.email,'Business: '+(payload.business||'Not provided'),'','Project brief:',payload.brief].join('\\n');if(apiBase){setSending(true);setStatus('Sending your brief…');try{const response=await fetch(apiBase+'/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.message||'Contact service unavailable');form.reset();setStatus('Thank you — your brief has been sent. I’ll be in touch soon.');return;}catch{setStatus('The online form is unavailable. Opening an email draft instead.');}finally{setSending(false);}}else setStatus('Opening a pre-filled email draft in your mail app…');window.location.href='mailto:'+email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);};
return <section className="contact-section section-pad" id="contact"><div className="contact-portal" aria-hidden="true"><div className="contact-portal-rotor"><i/><i/><i/><b>OPEN<br/>TO WHAT'S NEXT</b></div><span>AMBKESHWAR DIGITAL / REWA · INDIA</span></div><div className="section-inner"><div className="contact-heading"><Eyebrow>15 / LET’S TALK</Eyebrow><h2>Have something<br/><em>worth building?</em></h2><p>Tell me where you are, what you are working towards and what a stronger digital presence could make possible.</p></div><div className="contact-layout"><div className="contact-info"><a href={'mailto:'+email} className="contact-line"><small>EMAIL</small><strong>{email}</strong><ArrowUpRight size={16}/></a><a href={whatsapp} target="_blank" rel="noreferrer" className="contact-line"><small>WHATSAPP</small><strong>+91 81096 69064</strong><ArrowUpRight size={16}/></a><div className="contact-line"><small>BASED IN</small><strong>Rewa, Madhya Pradesh, India</strong><Compass size={16}/></div><p>Every good collaboration begins with a thoughtful conversation. Tell me a little about yours.</p><div className="contact-social"><a href="https://www.linkedin.com/in/ambkeshwargupta" target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={13}/></a><a href="https://www.instagram.com/ambkeshwar.marketing/" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={13}/></a></div></div><form className="contact-form" onSubmit={submit}><div className="form-honey"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div><div className="form-two"><label>Your name<input name="name" autoComplete="name" placeholder="Name" minLength="2" maxLength="80" required/></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength="254" required/></label></div><label>Company / brand<input name="business" autoComplete="organization" placeholder="Your brand or organisation" maxLength="120"/></label><label>What would you like to work on?<textarea name="brief" rows="4" minLength="15" maxLength="3000" placeholder="A little about the project, the challenge or the opportunity…" required/></label><button className="button button-gold form-submit" type="submit" disabled={sending}>{sending?'SENDING…':'SEND PROJECT BRIEF'} <ArrowUpRight size={16}/></button><p className="form-status" role="status" aria-live="polite">{status}</p><small className="form-note">{apiBase?'Your enquiry is sent through the portfolio contact service.':'Your email app will open with a ready-to-send message. No information is stored on this website.'}</small></form></div></div></section>;
}

function Footer(){return <footer className="site-footer"><div className="section-inner"><div className="footer-top"><div><Mark/><p>Clear thinking. Thoughtful content.<br/>Meaningful digital momentum.</p></div><div className="footer-links"><a href="https://www.linkedin.com/in/ambkeshwargupta" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn <ArrowUpRight size={12}/></a><a href="https://www.instagram.com/ambkeshwar.marketing/" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram <ArrowUpRight size={12}/></a><a href="https://github.com/ambkeshwargupta" target="_blank" rel="noreferrer"><Github size={15}/> GitHub <ArrowUpRight size={12}/></a><a href={'mailto:'+email}><Mail size={15}/> Email <ArrowUpRight size={12}/></a><a href={resumeUrl} download><Download size={14}/> Résumé</a></div><a href="#top" className="footer-top-link">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© 2026 AMBKESHWAR GUPTA</span><span>REWA · MADHYA PRADESH · INDIA</span><span>AMBKESHWAR DIGITAL</span></div></div></footer>;}

function Motion(){
useEffect(()=>{
const mm=gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)',()=>{
const cleanups=[];
const marquee=document.querySelector('.marquee');
const marqueeTrack=marquee?.querySelector('.marquee-track');
let marqueeObserver=null;
if(marquee&&marqueeTrack&&'IntersectionObserver'in window){
marqueeObserver=new IntersectionObserver(entries=>{
entries.forEach(entry=>{marqueeTrack.style.animationPlayState=entry.isIntersecting?'running':'paused';});
},{threshold:0});
marqueeObserver.observe(marquee);
cleanups.push(()=>{marqueeObserver?.disconnect();marqueeTrack.style.removeProperty('animation-play-state');});
}
const animatedSections=gsap.utils.toArray('.skills-constellation,.experience-list');
if(animatedSections.length&&'IntersectionObserver'in window){
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('is-in-view',entry.isIntersecting)),{rootMargin:'80px 0px',threshold:0});
animatedSections.forEach(section=>sectionObserver.observe(section));
cleanups.push(()=>{sectionObserver.disconnect();animatedSections.forEach(section=>section.classList.remove('is-in-view'));});
}

const ctx=gsap.context(()=>{
gsap.fromTo('.work-toolbar',{y:22,autoAlpha:0},{y:0,autoAlpha:1,duration:.64,ease:'power3.out',scrollTrigger:{trigger:'.work-section',start:'top 72%',once:true}});
const heroTimeline=gsap.timeline({defaults:{ease:'power3.out'}});
heroTimeline
.fromTo('.hero-stage',{y:14,autoAlpha:0,scale:.985,rotationY:-2,rotationX:1},{y:0,autoAlpha:1,scale:1,rotationY:0,rotationX:0,duration:.64,ease:'power3.out'},0)
.fromTo('.hero-pretitle',{y:12,autoAlpha:0},{y:0,autoAlpha:1,duration:.48},.15)
.fromTo('.hero-title-line > span',{yPercent:112,rotationX:-8,autoAlpha:0},{yPercent:0,rotationX:0,autoAlpha:1,duration:.78,stagger:.09,ease:'power3.out'},.3)
.fromTo('.hero-description',{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.58},.48)
.fromTo('.hero-slide-frame',{y:20,z:-50,autoAlpha:0,scale:.985},{y:0,z:0,autoAlpha:1,scale:1,duration:.74,ease:'power3.out'},.58)
.fromTo('.hero-atmosphere-canvas',{scale:.94,autoAlpha:0},{scale:1,autoAlpha:.96,duration:.86,ease:'power2.out'},.78)
.fromTo('.hero-slide-preview-prev',{x:-18,z:-60,rotationY:8,autoAlpha:0},{x:0,z:35,rotationY:0,autoAlpha:1,duration:.7,ease:'power3.out'},.98)
.fromTo('.hero-slide-preview-next',{x:20,z:-80,rotationY:-9,autoAlpha:0},{x:0,z:10,rotationY:0,autoAlpha:1,duration:.68,ease:'power3.out'},1.15)
.fromTo('.hero-ctas',{y:16,autoAlpha:0},{y:0,autoAlpha:1,duration:.56},1.05)
.fromTo('.hero-proof-strip',{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.52},1.3)
.fromTo('.hero-footnote',{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.52},1.4);
gsap.to('.hero-stage',{y:-34,rotationY:-3.2,rotationX:1.4,scale:.975,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.72}});
gsap.to('.hero-atmosphere-canvas',{y:-14,z:-30,scale:.98,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}});
gsap.to('.hero-slide-frame',{y:-18,z:18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}});
gsap.to('.hero-slide-preview-prev',{y:12,z:45,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.82}});
gsap.to('.hero-slide-preview-next',{y:-13,z:-28,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.88}});
gsap.utils.toArray('.hero-float-card').forEach((card,index)=>gsap.to(card,{y:index?-18:15,rotation:index?4:-4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}}));

const revealGroups=[
['.project-grid','.project-card'],
['.product-grid','.product-card'],
['.capability-grid','.capability-card'],
['.approach-grid','.approach-card'],
['.experience-list','.experience-item'],
['.campus-grid','.campus-card'],
['.learning-grid','.learning-card'],
['.credential-grid','.credential-card'],
['.archive-visuals','.archive-visual'],
['.document-list','.document-row'],
['.testimonial-grid','.testimonial'],
['.strategy-grid','.strategy-row'],
['.creative-grid','.creative-card'],
['.notes-grid','.note-card'],
['.toolkit-grid','.toolkit-panel']
];
const groupedItems=new Set();
revealGroups.forEach(([containerSelector,itemSelector])=>{
gsap.utils.toArray(containerSelector).forEach(container=>{
const items=Array.from(container.querySelectorAll(itemSelector));
if(!items.length)return;
items.forEach(item=>groupedItems.add(item));
const projectGroup=containerSelector==='.project-grid';
if(projectGroup){
const workTimeline=gsap.timeline({scrollTrigger:{
trigger:container,start:'top 82%',once:true,invalidateOnRefresh:true
}});
const desktopDepth=window.matchMedia('(min-width: 761px) and (hover:hover) and (pointer:fine)').matches;
items.forEach((card,index)=>{
const direction=index%2===0?-1:1;
const position=index*.15;
const device=card.querySelector('.project-device');
const caption=card.querySelector('.project-image-caption');
const copy=card.querySelector('.project-card-content');
workTimeline.fromTo(card,
{x:desktopDepth?direction*92:0,y:desktopDepth?86:42,z:desktopDepth?-170:0,rotationY:desktopDepth?direction*15:0,rotationX:desktopDepth?8:2,scale:desktopDepth?.88:.97,autoAlpha:0,transformPerspective:1500},
{x:0,y:0,z:0,rotationY:0,rotationX:0,scale:1,autoAlpha:1,duration:desktopDepth?1.08:.72,ease:'power4.out',overwrite:'auto'},position
);
if(device)workTimeline.fromTo(device,
{y:desktopDepth?62:24,z:desktopDepth?-85:0,rotationY:desktopDepth?-direction*19:0,rotationX:desktopDepth?10:0,scale:desktopDepth?.88:.97,transformPerspective:1250},
{y:0,z:0,rotationY:0,rotationX:0,scale:1,duration:desktopDepth?.92:.58,ease:desktopDepth?'back.out(1.25)':'power3.out',overwrite:'auto'},position+.16
);
if(caption)workTimeline.fromTo(caption,
{y:desktopDepth?16:8,autoAlpha:0},
{y:0,autoAlpha:1,duration:.46,ease:'power2.out',overwrite:'auto'},position+.2
);
if(copy)workTimeline.fromTo(copy,
{y:desktopDepth?34:18,z:desktopDepth?-28:0,autoAlpha:0},
{y:0,z:23,autoAlpha:1,duration:desktopDepth?.72:.5,ease:'power3.out',overwrite:'auto'},position+.28
);
});
}else{
gsap.fromTo(items,
{y:24,autoAlpha:0,scale:.99},
{y:0,autoAlpha:1,scale:1,duration:.68,stagger:{each:.065,from:'start'},ease:'power3.out',overwrite:'auto',
scrollTrigger:{trigger:container,start:'top 86%',once:true,invalidateOnRefresh:true}}
);
}
});
});

gsap.utils.toArray('[data-reveal]').filter(el=>!groupedItems.has(el)).forEach(el=>{
gsap.fromTo(el,{y:22,autoAlpha:0},{y:0,autoAlpha:1,duration:.72,ease:'power3.out',overwrite:'auto',scrollTrigger:{trigger:el,start:'top 88%',once:true,invalidateOnRefresh:true}});
});

gsap.utils.toArray('.section-heading,.approach-intro,.experience-intro,.strategy-intro,.about-copy,.ready-inner,.product-group-heading').forEach(el=>{
const kicker=el.querySelector('.eyebrow,small');
const title=el.querySelector('h2,h3');
const description=el.querySelector('.section-heading-side > p')||el.querySelector(':scope > p')||el.querySelector('.about-lead')||el.querySelector('p');
const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 88%',once:true,invalidateOnRefresh:true}});
if(kicker)tl.fromTo(kicker,{x:-16,autoAlpha:0},{x:0,autoAlpha:1,duration:.52,ease:'power3.out'});
if(title)tl.fromTo(title,{y:30,rotationX:-13,autoAlpha:0,transformPerspective:1100},{y:0,rotationX:0,autoAlpha:1,duration:.92,ease:'power4.out'},kicker?'-.14':0);
if(description)tl.fromTo(description,{y:15,autoAlpha:0},{y:0,autoAlpha:1,duration:.66,ease:'power3.out'},title?'-.34':'-.12');
});

gsap.utils.toArray('.approach-visual,.toolkit-visual').forEach((visual,index)=>{
const paths=visual.querySelectorAll('.draw-path');
const nodes=visual.querySelectorAll('.reveal-node');
if(paths.length)gsap.to(paths,{strokeDashoffset:0,duration:1.45,stagger:.07,ease:'power2.inOut',scrollTrigger:{trigger:visual,start:'top 88%',once:true}});
if(nodes.length)gsap.fromTo(nodes,{scale:.35,transformOrigin:'50% 50%',autoAlpha:0},{scale:1,autoAlpha:1,duration:.65,stagger:.1,ease:'back.out(1.6)',scrollTrigger:{trigger:visual,start:'top 85%',once:true,delay:index*.04}});
});
// Infinite decorative motion runs only while its own section is visible.
const orbitTargets=gsap.utils.toArray('.approach-visual-understand .orbit-ring,.toolkit-visual-marketing .orbit-ring,.contact-portal-rotor');
orbitTargets.forEach(target=>{
const section=target.closest('section')||target;
const orbit=gsap.to(target,{rotation:360,transformOrigin:'50% 50%',duration:42,ease:'none',repeat:-1,paused:true});
const trigger=ScrollTrigger.create({
trigger:section,start:'top bottom',end:'bottom top',
onEnter:()=>orbit.play(),onEnterBack:()=>orbit.play(),
onLeave:()=>orbit.pause(),onLeaveBack:()=>orbit.pause()
});
cleanups.push(()=>{trigger.kill();orbit.kill();});
});
const floatCards=gsap.utils.toArray('.hero-float-card');
if(floatCards.length){
const floatTimeline=gsap.timeline({repeat:-1,yoyo:true,paused:true});
floatCards.forEach((el,i)=>floatTimeline.to(el,{y:i?'-=6':'+=6',duration:5+i*.7,ease:'sine.inOut'},0));
const heroLoopTrigger=ScrollTrigger.create({
trigger:'.hero',start:'top bottom',end:'bottom top',
onEnter:()=>floatTimeline.play(),onEnterBack:()=>floatTimeline.play(),
onLeave:()=>floatTimeline.pause(),onLeaveBack:()=>floatTimeline.pause()
});
cleanups.push(()=>{heroLoopTrigger.kill();floatTimeline.kill();});
}
gsap.to('.hero-contours',{yPercent:-5,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.8}});
const aboutDepth=gsap.timeline({scrollTrigger:{trigger:'.about-section',start:'top bottom',end:'bottom top',scrub:.75,invalidateOnRefresh:true}});
aboutDepth.to('.about-collage-frame',{yPercent:-7,rotation:1.2,ease:'none'},0).to('.about-collage-small',{yPercent:9,rotation:-1.5,ease:'none'},0).to('.about-collage-label',{yPercent:-13,ease:'none'},0);


// Scroll-linked image depth: the media moves inside its own frame rather than shifting layout.
gsap.utils.toArray('.project-device-screen img,.creative-card-image img').forEach(image=>{
const scene=image.closest('.project-card,.creative-card')||image.parentElement;
gsap.fromTo(image,{yPercent:7,scale:1.07},{yPercent:-7,scale:1.02,ease:'none',scrollTrigger:{trigger:scene,start:'top bottom',end:'bottom top',scrub:.75,invalidateOnRefresh:true}});
});
[['.archive-visuals','.archive-visual-image img'],['.document-list','.document-thumb img']].forEach(([containerSelector,imageSelector])=>{
gsap.utils.toArray(containerSelector).forEach(container=>{
const images=container.querySelectorAll(imageSelector);
if(images.length)gsap.fromTo(images,{scale:1.035},{scale:1,duration:.72,stagger:.06,ease:'power2.out',clearProps:'transform',scrollTrigger:{trigger:container,start:'top 86%',once:true}});
});
});

const bindTilt=(selector,innerSelector,maxRotation=4)=>{
if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
gsap.utils.toArray(selector).forEach(container=>{
const target=innerSelector?container.querySelector(innerSelector):container;
if(!target)return;
gsap.set(target,{transformPerspective:1000,transformOrigin:'50% 50%'});
const rotateX=gsap.quickTo(target,'rotationX',{duration:.34,ease:'power3.out',overwrite:'auto'});
const rotateY=gsap.quickTo(target,'rotationY',{duration:.34,ease:'power3.out',overwrite:'auto'});
const lift=gsap.quickTo(target,'y',{duration:.34,ease:'power3.out',overwrite:'auto'});
const enter=()=>target.classList.add('motion-tilt-target');
const move=e=>{
const rect=container.getBoundingClientRect();
const nx=Math.max(-1,Math.min(1,((e.clientX-rect.left)/Math.max(1,rect.width)-.5)*2));
const ny=Math.max(-1,Math.min(1,((e.clientY-rect.top)/Math.max(1,rect.height)-.5)*2));
rotateY(nx*maxRotation);
rotateX(-ny*maxRotation*.72);
lift(-2.5);
};
const leave=()=>{
gsap.to(target,{rotationX:0,rotationY:0,y:0,duration:.72,ease:'elastic.out(1,.48)',overwrite:'auto',onComplete:()=>target.classList.remove('motion-tilt-target')});
};
container.addEventListener('pointerenter',enter);
container.addEventListener('pointermove',move,{passive:true});
container.addEventListener('pointerleave',leave);
cleanups.push(()=>{container.removeEventListener('pointerenter',enter);container.removeEventListener('pointermove',move);container.removeEventListener('pointerleave',leave);gsap.killTweensOf(target);target.classList.remove('motion-tilt-target');gsap.set(target,{clearProps:'transform'});});
});
};
bindTilt('.hero-carousel','.hero-slide-frame',3.2);
bindTilt('.hero-slide-preview',null,2.4);
bindTilt('.project-visual','.project-device',7.2);
bindTilt('.credential-card','.credential-image',3.6);
bindTilt('.product-preview-link','.product-preview',2.8);

bindTilt('.creative-card','.creative-card-image',2.8);




const bindSpotlight=selector=>{
if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
gsap.utils.toArray(selector).forEach(el=>{
const move=e=>{
const rect=el.getBoundingClientRect();
el.style.setProperty('--spotlight-x',((e.clientX-rect.left)/Math.max(1,rect.width)*100).toFixed(2)+'%');
el.style.setProperty('--spotlight-y',((e.clientY-rect.top)/Math.max(1,rect.height)*100).toFixed(2)+'%');
el.classList.add('has-pointer-spotlight');
};
const leave=()=>el.classList.remove('has-pointer-spotlight');
el.addEventListener('pointermove',move,{passive:true});
el.addEventListener('pointerleave',leave);
cleanups.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave);el.classList.remove('has-pointer-spotlight');el.style.removeProperty('--spotlight-x');el.style.removeProperty('--spotlight-y');});
});
};
bindSpotlight('.project-card,.testimonial');


const magneticSelector='.nav-resume,.nav-contact,.floating-contact,.button-gold,.button-dark,.hero-secondary';
if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
gsap.utils.toArray(magneticSelector).forEach(el=>{
const xTo=gsap.quickTo(el,'x',{duration:.32,ease:'power3.out',overwrite:'auto'});
const yTo=gsap.quickTo(el,'y',{duration:.32,ease:'power3.out',overwrite:'auto'});
const move=e=>{
const rect=el.getBoundingClientRect();
const strength=el.classList.contains('floating-contact') ? 0.13 : 0.11;
xTo((e.clientX-(rect.left+rect.width/2))*strength);
yTo((e.clientY-(rect.top+rect.height/2))*strength);
el.classList.add('motion-magnetic');
};
const reset=()=>{
gsap.to(el,{x:0,y:0,duration:.7,ease:'elastic.out(1,.42)',overwrite:'auto',onComplete:()=>el.classList.remove('motion-magnetic')});
};
el.addEventListener('pointermove',move,{passive:true});
el.addEventListener('pointerleave',reset);
cleanups.push(()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);gsap.killTweensOf(el);el.classList.remove('motion-magnetic');gsap.set(el,{clearProps:'transform'});});
});
}
});
return()=>{cleanups.forEach(cleanup=>cleanup());ctx.revert();};
});
return()=>mm.revert();
},[]);
return null;
}


const paletteCommands=[
{label:'Home',detail:'Return to the portfolio landing page',path:'/',keywords:'start homepage'},
{label:'Selected work',detail:'Brand and creator case studies',path:'/work',keywords:'brands clients campaigns'},
{label:'Products & projects',detail:'Company products and independent builds',path:'/products',keywords:'omnimedia cognicloud offershield fasalsathi packwise vayuguard'},
{label:'Capabilities',detail:'Marketing, creative and technology skills',path:'/capabilities',keywords:'skills services'},
{label:'How I work',detail:'My approach from insight to execution',path:'/capabilities',keywords:'process strategy'},
{label:'Experience',detail:'Internships and professional work',path:'/experience',keywords:'internships companies'},
{label:'Campus & community',detail:'Student programmes and campus activity',path:'/campus',keywords:'ambassador student'},
{label:'About',detail:'Background, education and point of view',path:'/about',keywords:'sati vidisha student'},
{label:'Toolkit',detail:'Tools and technology I use',path:'/toolkit',keywords:'software ai tools'},
{label:'Archive',detail:'Research, campaigns and selected documents',path:'/archive',keywords:'reports documents'},
{label:'Credentials',detail:'MongoDB and Google Cloud learning records',path:'/credentials',keywords:'certificates badges'},
{label:'Testimonials',detail:'Feedback from collaborators',path:'/testimonials',keywords:'reviews recommendations'},
{label:'Strategy exercise',detail:'An illustrative organic growth plan',path:'/strategy',keywords:'fashion marketing organic'},
{label:'Creative practice',detail:'Independent visual and brand studies',path:'/creative',keywords:'design canva visual'},
{label:'Contact',detail:'Start a project or conversation',path:'/contact',keywords:'email whatsapp hire'},
{label:'Download résumé',detail:'Open the latest résumé file',href:resumeUrl,download:true,keywords:'cv resume'},
{label:'Email',detail:'Send a message directly',href:'mailto:'+email,keywords:'contact mail'},
{label:'LinkedIn',detail:'Open my professional profile',href:'https://www.linkedin.com/in/ambkeshwargupta',external:true,keywords:'social profile'},
{label:'WhatsApp',detail:'Start a direct conversation',href:whatsapp,external:true,keywords:'message chat'},
{label:'Copy portfolio link',detail:'Copy this website address to share',action:'copy',keywords:'share url link'}
];

function CommandPalette(){
const [open,setOpen]=useState(false);
const [query,setQuery]=useState('');
const [activeIndex,setActiveIndex]=useState(0);
const [copied,setCopied]=useState(false);
const inputRef=useRef(null);
const openerRef=useRef(null);
const filtered=paletteCommands.filter(item=>(item.label+' '+item.detail+' '+(item.keywords||'')).toLowerCase().includes(query.trim().toLowerCase()));

useEffect(()=>{
const shortcut=e=>{
if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
e.preventDefault();
openerRef.current=document.activeElement;
setOpen(true);
}else if(open&&e.key==='Escape'){
e.preventDefault();
setOpen(false);
}
};
window.addEventListener('keydown',shortcut);
return()=>window.removeEventListener('keydown',shortcut);
},[open]);

useEffect(()=>{
if(!open)return;
document.body.classList.add('command-open');
const frame=requestAnimationFrame(()=>inputRef.current?.focus());
const previous=openerRef.current;
return()=>{
cancelAnimationFrame(frame);
document.body.classList.remove('command-open');
previous?.focus?.();
};
},[open]);

const runCommand=item=>{
setOpen(false);
if(item.path){
navigatePortfolio(item.path);
return;
}
if(item.action==='copy'){
if(navigator.clipboard?.writeText){
navigator.clipboard.writeText(window.location.href).then(()=>{
setCopied(true);
window.setTimeout(()=>setCopied(false),1900);
}).catch(()=>setCopied(false));
}
return;
}
if(item.download){
const anchor=document.createElement('a');
anchor.href=item.href;
anchor.download='Ambkeshwar_Gupta_Resume.docx';
document.body.appendChild(anchor);
anchor.click();
anchor.remove();
return;
}
if(item.href?.startsWith('mailto:')){window.location.href=item.href;return;}
if(item.href)window.open(item.href,'_blank','noopener,noreferrer');
};

const handleInputKeyDown=e=>{
if(e.key==='ArrowDown'){e.preventDefault();setActiveIndex(index=>Math.min(index+1,filtered.length-1));}
if(e.key==='ArrowUp'){e.preventDefault();setActiveIndex(index=>Math.max(index-1,0));}
if(e.key==='Enter'&&filtered[activeIndex]){e.preventDefault();runCommand(filtered[activeIndex]);}
};

return <>
<button className="command-trigger" type="button" onClick={()=>{openerRef.current=document.activeElement;setOpen(true);}} aria-haspopup="dialog" aria-expanded={open} aria-label="Open quick navigation (Ctrl K)">
<Search size={15}/><span>QUICK FIND</span><kbd>CTRL K</kbd>
</button>
{open&&<div className="command-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}>
<section className="command-panel" role="dialog" aria-modal="true" aria-labelledby="command-title">
<div className="command-panel-top"><span><i/> PORTFOLIO NAVIGATOR</span><button type="button" onClick={()=>setOpen(false)} aria-label="Close quick navigation"><X size={16}/></button></div>
<div className="command-panel-heading"><h2 id="command-title">Where to <em>next?</em></h2><p>Jump to a section, open a resource or share the portfolio.</p></div>
<label className="command-search"><Search size={17}/><input ref={inputRef} value={query} onChange={e=>{setQuery(e.target.value);setActiveIndex(0);}} onKeyDown={handleInputKeyDown} placeholder="Search work, experience, skills..." aria-label="Search portfolio navigation"/><kbd>ESC</kbd></label>
<div className="command-results" role="listbox" aria-label="Portfolio destinations">
{filtered.length?filtered.map((item,index)=><button type="button" className={'command-result'+(index===activeIndex?' is-active':'')} key={item.label} role="option" aria-selected={index===activeIndex} onMouseEnter={()=>setActiveIndex(index)} onClick={()=>runCommand(item)}>
<span className="command-result-number">{String(index+1).padStart(2,'0')}</span><span className="command-result-copy"><b>{item.label}</b><small>{item.detail}</small></span><span className="command-result-action">{item.action==='copy'?<Copy size={14}/>:item.external||item.download?<ArrowUpRight size={15}/>:<CornerDownLeft size={15}/>}</span>
</button>):<div className="command-empty"><span>NO MATCHES</span><p>Try another section, project or action.</p></div>}
</div>
<div className="command-panel-footer"><span>↑ ↓ <b>MOVE</b></span><span>ENTER <b>OPEN</b></span><span>ESC <b>CLOSE</b></span><span className="command-footer-note">BUILT FOR QUICKER EXPLORATION</span></div>
</section>
</div>}
{copied&&<div className="command-toast" role="status"><Copy size={14}/> Portfolio link copied</div>}
</>;
}

function RouteContent({route}){
let content;
switch(route){
case '/work':content=<><Work/><Ready/></>;break;
case '/products':content=<><ProductWork/><Ready/></>;break;
case '/capabilities':content=<><Capabilities/><Approach/><Toolkit/><Ready/></>;break;
case '/experience':content=<><Experience/><Ready/></>;break;
case '/about':content=<><About/><Ready/></>;break;
case '/archive':content=<><Archive/><Ready/></>;break;
case '/campus':content=<><CampusCommunity/><Ready/></>;break;
case '/toolkit':content=<><Toolkit/><Ready/></>;break;
case '/credentials':content=<><Credentials/><Ready/></>;break;
case '/testimonials':content=<><Testimonials/><Ready/></>;break;
case '/strategy':content=<><StrategyExercise/><Ready/></>;break;
case '/creative':content=<><CreativeGallery/><Ready/></>;break;
case '/contact':content=<Contact/>;break;
default:content=<><Hero/><Marquee/><IntroStatement/><Impact/><Work/><ProductWork/><Capabilities/><Approach/><Experience/><CampusCommunity/><About/><Toolkit/><Archive/><Credentials/><Testimonials/><StrategyExercise/><CreativeGallery/><Ready/><Contact/></>;
}
return <div className="route-page" data-route={route}>{content}</div>;
}

export default function App(){
const route=usePortfolioRoute();
return <div className="app-shell" id="top"><IntroLoader/><CustomCursor/><ReadingLine/><Motion key={route}/><Header route={route}/><main className="route-main" key={route} aria-label={portfolioRouteMeta[route]?.title||'Ambkeshwar Digital'}><RouteContent route={route}/></main><Footer/><CommandPalette/><a className="floating-contact" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Message Ambkeshwar on WhatsApp"><MessageCircle size={17}/><span>LET’S TALK</span></a></div>;
}
