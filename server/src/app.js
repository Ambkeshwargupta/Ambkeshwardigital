import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { z } from 'zod';
import { seedProjects } from './data/projects.js';
import { Project } from './models/Project.js';
import { ContactMessage } from './models/ContactMessage.js';

const app=express();
app.disable('x-powered-by');
const allowedOrigins=new Set((process.env.FRONTEND_ORIGINS||'http://localhost:5173,https://ambkeshwargupta.github.io').split(',').map(v=>v.trim()).filter(Boolean));
app.use(helmet());
app.use(cors({
  origin(origin,callback){
    if(!origin||allowedOrigins.has(origin))return callback(null,true);
    const error=new Error('This website origin is not allowed to access the API.');
    error.status=403;
    return callback(error);
  },
  methods:['GET','POST','OPTIONS'],
  allowedHeaders:['Content-Type']
}));
app.use(express.json({limit:'12kb'}));

const contactLimiter=rateLimit({
  windowMs:15*60*1000,limit:5,standardHeaders:true,legacyHeaders:false,
  message:{ok:false,message:'Too many enquiries. Please try again in a little while.'}
});
const contactSchema=z.object({
  name:z.string().trim().min(2).max(80),
  email:z.string().trim().email().max(254).transform(v=>v.toLowerCase()),
  business:z.string().trim().max(120).optional().default(''),
  brief:z.string().trim().min(15).max(3000),
  website:z.string().max(200).optional().default('')
});
const connected=()=>mongoose.connection.readyState===1;
const publicProject=p=>{const fallback=seedProjects.find(seed=>seed.slug===p.slug)||{};return {id:p.id,slug:p.slug,name:p.name,kind:p.kind,city:p.city,image:p.image,alt:p.alt,instagram:p.instagram,intro:p.intro,problem:p.problem,result:p.result||fallback.result,work:p.work||[]};};

app.get('/api/health',(_req,res)=>res.json({ok:true,status:'ok',database:connected()?'connected':'demo-mode',timestamp:new Date().toISOString()}));
app.get('/api/projects',async(_req,res,next)=>{
  try{
    if(connected()){
      const docs=await Project.find({featured:true}).sort({id:1}).lean();
      const storedSlugs=new Set(docs.map(project=>project.slug));
      const complete=[...docs,...seedProjects.filter(project=>!storedSlugs.has(project.slug))];
      if(complete.length)return res.json({projects:complete.map(publicProject),source:docs.length?'database+seed':'seed'});
    }
    return res.json({projects:seedProjects.map(publicProject),source:'seed'});
  }catch(error){return next(error);}
});
app.get('/api/projects/:slug',async(req,res,next)=>{
  try{
    if(connected()){
      const doc=await Project.findOne({slug:req.params.slug,featured:true}).lean();
      if(doc)return res.json({project:publicProject(doc),source:'database'});
    }
    const project=seedProjects.find(p=>p.slug===req.params.slug);
    if(!project)return res.status(404).json({ok:false,message:'Project not found.'});
    return res.json({project:publicProject(project),source:'seed'});
  }catch(error){return next(error);}
});
app.post('/api/contact',contactLimiter,async(req,res,next)=>{
  const parsed=contactSchema.safeParse(req.body||{});
  if(!parsed.success)return res.status(400).json({ok:false,message:'Please check the form fields and try again.',errors:parsed.error.issues.map(issue=>({field:issue.path[0],message:issue.message}))});
  const {website,...message}=parsed.data;
  if(website)return res.status(202).json({ok:true});
  if(!connected())return res.status(503).json({ok:false,message:'The contact service is not connected to its database yet. Please use the email link instead.'});
  try{
    const saved=await ContactMessage.create(message);
    return res.status(201).json({ok:true,message:'Enquiry received.',id:saved.id});
  }catch(error){return next(error);}
});
app.use((_req,res)=>res.status(404).json({ok:false,message:'API route not found.'}));
app.use((error,_req,res,_next)=>{
  const status=Number.isInteger(error.status)?error.status:500;
  if(status>=500)console.error('[api]',error.message);
  res.status(status).json({ok:false,message:status>=500?'Something went wrong. Please try again.':error.message});
});
export default app;
