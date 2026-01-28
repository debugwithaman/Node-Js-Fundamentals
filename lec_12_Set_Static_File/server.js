import express from 'express'
import path from 'path'
const app = express();

// We are using this to use style.css file
app.use(express.static(path.join(path.resolve(),'public'))) // This is middleware 

app.get('/',(req,res)=>{
  res.render('index.ejs')
})

const port= 6969;

app.listen(port,()=>console.log(`Server is running on port ${port} `));