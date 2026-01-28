import express from 'express'
import mongoose from 'mongoose'


const app = express()
const port = 6969

mongoose.connect(
  "mongodb+srv://amankazi455_db_user:vO3u1ll6de0LK893@cluster0.5bfn2b0.mongodb.net/",
  {
    dbName:"NodeJS Mastery Course"
  }
).then(()=>console.log("MongoDB connected..")).catch((err)=>console.log(err))

app.get('/',(req,res)=>{

})

app.listen(port,()=>console.log(`Server is running at port ${port}`))