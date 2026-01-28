import express from 'express'

const app = express();

let products = [
  {title:'iphone 17',price:130000},
  {title:'Google Pixel',price:130000},
  {title:'Samsung galaxy S24 ultra',price:130000}
]

app.get('/',(req,res)=>{
  let name = 'aman';
  res.render('index.ejs',{name,products}) // for ejs we use this render otherwise we use send
})

const port = 6969;
app.listen(port,()=>console.log(`Server is running on port ${port}`));