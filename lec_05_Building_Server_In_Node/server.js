// console.log("Building Server in node js");

import http from 'http'
const server = http.createServer((req,res)=>{
  res.end("You requested for something")
});

const port = 3000;
server.listen(port,()=>{
  console.log(`Server is running on port ${port}`)
});