// console.log("path module");
// Path module means it return the path like folder structure ex: folder - > file 
import path from 'path'

// Join two or more file :

const fullpath = path.join('/path','index.py','file.java');
console.log("files Join =", fullpath);

// index.py,test.java

// Absolute Path:

const AbsolutePth = path.resolve();

// console.log("we are currently working on : ",AbsolutePth); // This returns in which folder , file you are working 

const extname =  path.extname('sample.pdf'); //here if you change the file format like from pdf to docs,jpeg or etc then downwards if-else will work.
console.log("extname = ",extname);

if(extname == '.pdf'){
  console.log("File Supports :)");
}
else{
  console.log("Not Supported");
}