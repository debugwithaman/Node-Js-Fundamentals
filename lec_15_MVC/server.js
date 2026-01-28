import express from 'express'
import mongoose from 'mongoose'
import { userRegister } from './Controllers/user.js';
const app = express();

app.use(express.urlencoded({extended:true}))

mongoose.connect(
  "mongodb+srv://amankazi455_db_user:vO3u1ll6de0LK893@cluster0.5bfn2b0.mongodb.net/",
 {
    dbName:"NodeJS_Mastery_Course"
  }
).then(()=>console.log("MongoDB connected..")).catch((err)=>console.log(err))

app.get('/',(req,res)=>{
  res.render('index.ejs')
})

app.post('/form-submit',userRegister)

const port= 6969;

app.listen(port,()=>console.log(`Server is working on port ${port}`))

