// console.log("We are learning Routing in node.js");

import http from 'http'

const server = http.createServer((req,res)=>{
//   console.log(req.url);
// res.end(`<h1>Your Request  has been accepted</h1>`)
if(req.url==='/wdm'){
  res.end("Welcome to the we dev mastery");
}
else if(req.url==='/srk'){
  res.end("We are not able to show anything about srk");
}
else{
  res.end("Invalid request");
}

})

const port = 1000;
server.listen(port,()=>{
  console.log(`Server is running on port ${port}`);
})