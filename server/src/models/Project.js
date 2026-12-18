import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  id:{type:String,required:true,unique:true,trim:true},
  slug:{type:String,required:true,unique:true,lowercase:true,trim:true},
  name:{type:String,required:true,trim:true,maxlength:100},
  kind:{type:String,required:true,trim:true,maxlength:80},
  city:{type:String,required:true,trim:true,maxlength:100},
  image:{type:String,required:true,trim:true},
  result:{type:String,trim:true,maxlength:160},
  alt:{type:String,required:true,trim:true,maxlength:180},
  instagram:{type:String,trim:true,maxlength:300},
  intro:{type:String,required:true,trim:true,maxlength:240},
  problem:{type:String,required:true,trim:true,maxlength:1000},
  work:{type:[String],default:[]},
  featured:{type:Boolean,default:true}
},{timestamps:true});
export const Project = mongoose.models.Project || mongoose.model('Project',schema);
