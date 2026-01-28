import express from 'express'
import mongoose from "mongoose";
import {config} from "dotenv"
import userRouter from './Routes/user.js'
import productRouter from './Routes/product.js'
import cartRouter from './Routes/cart.js'

// here we have use env it means enviroment variable basically it stors the sensative data like jwt tokens , port etc 

const app = express();

// ----------------  Middleware to parse JSON ----------------

app.use(express.json()); // <-- Added middleware 
// .env setup
config({path:'.env'})

// -----------User Router----------

app.use('/api/user',userRouter)

// ---------Product Router-------

app.use('/api/product',productRouter)

// --------Cart Router-------
app.use('/api/cart',cartRouter)

// ---------------- Home Route ----------------

app.get('/',(req,res)=>{
  res.json({message:'This is home Route Working'}) // <--- same as your code
})


// ---------------- MONGODB CONNECTION ----------------

mongoose
  .connect(process.env.MONGO_URL
    ,
    {
      dbName: "NodeJS_Mastery_Course_Ecommerce_API",
    }
  )
  .then(() => console.log("MongoDB Connected.."))
  .catch((err) => console.log(err));


  // ---------------- START SERVER ----------------
  const port = process.env.PORT;
app.listen(port,()=>console.log(`Server is running on port ${port}`));