import mongoose from "mongoose";
// schema means colums in your mongoDB
const userSchema =  new mongoose.Schema({
  name:{type:String,required:true},
  email:{type:String,required:true},
  password:{type:String,required:true},
  age:{type:Number},
  phone:{type:Number,required:true},
  createdAt:{
    type:Date,
    default:Date.now,
  },
});

export const User = mongoose.model("user",userSchema);