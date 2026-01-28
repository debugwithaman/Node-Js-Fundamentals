import express from 'express'

const app = express();

app.use(express.urlencoded({extended:true}))  //Its is a middleware

app.get('/',(req,res)=>{
   res.render('index.ejs')
})

// This /form-submit route we will add in index.ejs form action part
app.post('/form-submit',(req,res)=>{
  // Also remember in express you take data from req.body 
  console.log(req.body) // due to this you will get the data in terminal
  res.json({
    message:'Your Form is Submitted...',
    success:true
  })
})

const port = 6969;

app.listen(port,()=>console.log(`Server is running on port ${port}`));