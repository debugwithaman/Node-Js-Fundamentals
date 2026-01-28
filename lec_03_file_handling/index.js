

// {} => something , fs => file system , promises => js wala promise function 


import {readFile,writeFile,appendFile,mkdir} from 'fs/promises' 

// Readfile Content: Due to this content of sample.txt file will appear in terminal 
const read_file = async (fileName)=>{
  const data = await readFile(fileName,'utf-8') // here utf-8 is the file format 
  console.log(data);
};

read_file('sample.txt');

// console.log("Now Content of write File is executing :");

// // Create File:

// const create_file = async (fileName,content)=>{
//   await writeFile(fileName,content);
//   console.log("File Created succesfully...");
// };

// create_file('ai.txt','This file is created using js not manually , means by writting code this file is created...')

// // Add Content to file :

// const append_file = async (fileName,content) =>{
//   await appendFile(fileName,content);
//   console.log("Extra Content added Successfully...!");
// }

// append_file('ai.txt','  From this line the content is written from append_file code...');

// Create folder - directory:

const create_dir = async (dir)=>{
  await mkdir(dir)
}

create_dir('components') // by executing this line a folder will be created in lec_3_file_handling folder 

