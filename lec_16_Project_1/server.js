import express from 'express'
import mongoose from 'mongoose';
import {shortUrl,getOriginalUrl} from './Controllers/url.js'
const app = express();

app.use(express.urlencoded({extended:true}))

mongoose.connect(
  "mongodb+srv://amankazi455_db_user:vO3u1ll6de0LK893@cluster0.5bfn2b0.mongodb.net/",
  {
    dbName:"NodeJS_Mastery_Course"
  }
).then(()=>console.log("MongoDB connected..")).catch((err)=>console.log(err))

// rendering the ejs file:
app.get('/',(req,res)=>{
  res.render("index.ejs",{shortUrl:null})
})
// Shorting url logic..
app.post('/short',shortUrl)

// Redirect to original url using short code : Dynamic Routing 
app.get('/:shortCode',getOriginalUrl)

const port = 6969;

app.listen(port,()=>console.log(`Server is running on port ${port}`))