import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:80},
  email:{type:String,required:true,trim:true,lowercase:true,maxlength:254},
  business:{type:String,trim:true,maxlength:120,default:''},
  brief:{type:String,required:true,trim:true,maxlength:3000},
  status:{type:String,enum:['new','read','archived'],default:'new',index:true}
},{timestamps:true,versionKey:false});
export const ContactMessage = mongoose.models.ContactMessage || mongoose.model('ContactMessage',schema);
