import express from 'express'
import path from 'path'
const app = express();

const products = [
  {title:"iphone 16",price:75000},
  {title:"iphone 15",price:65000},
  {title:"iphone 14",price:55000},
];

// Send response :
app.get('/',(req,res)=>{
  // Sending Response :
  //  res.json({
  //   message:"fetched all products",
  //   jo_chahe:"de sakte hai",
  //   products: products,
  //   success:true
  // });

   // Sending Response in HTML :
  // res.send('<h1>This is your Response...</h1>')

  // Sending HTMl Document:
 const dir = path.resolve();
//  console.log("my path =",dir);
 const url = path.join(dir,'./index.html')
 console.log("full path =",url) //  to see its output just reload the localhost:1000 and it will be visible in the terminal
  res.sendFile(url);

});

const port =2000;

app.listen(port,()=>console.log(`Server is running on port ${port}`))
