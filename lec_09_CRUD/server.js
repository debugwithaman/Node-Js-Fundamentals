import express from 'express'

const app = express();

// C = CREATE => POST(method)
// R = READ => GET(method)
// U = UPDATE => PUT(method)
// D = DELETE => DELETE(method)

// example -> more about this you will learn in api project
app.get('/aman',(req,res)=>{
  res.send("This is response")
})

app.post('/instagram_post',(req,res)=>{

})

const port = 2000;

app.listen(port,()=>console.log(`Server is running on port ${port}`));