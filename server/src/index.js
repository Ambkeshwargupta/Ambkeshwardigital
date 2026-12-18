import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import { seedProjects } from './data/projects.js';
import { Project } from './models/Project.js';
const port=Number(process.env.PORT||3001);
async function connectDatabase(){
  if(!process.env.MONGO_URI){
    console.warn('[database] MONGO_URI is not set. Project reads use seed data; contact submissions use the email fallback.');
    return;
  }
  try{
    await mongoose.connect(process.env.MONGO_URI,{serverSelectionTimeoutMS:8000});
    console.log('[database] MongoDB connected.');
    await Project.bulkWrite(seedProjects.map(project=>({updateOne:{filter:{slug:project.slug},update:{$setOnInsert:project},upsert:true}})),{ordered:false});
    console.log('[database] Seed projects are ready.');
  }catch(error){
    console.error('[database] MongoDB connection failed. API remains in demo mode:',error.message);
  }
}
await connectDatabase();
const server=app.listen(port,()=>console.log('[server] Ambkeshwar Digital API listening on port '+port));
async function shutdown(){
  server.close();
  await mongoose.disconnect().catch(()=>{});
  process.exit(0);
}
process.on('SIGINT',shutdown);
process.on('SIGTERM',shutdown);
