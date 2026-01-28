console.log("We are learning about modules in node js");
// modules are basically function in nodejs like we say component in react


// this downward code is just an example now we will add this is utils.js which is a utility file .it is like component in react 


// const sum = (a,b) => a+b;
// const sub = (a,b) => a-b;
// const mul = (a,b) => a*b;
// const div = (a,b) => a/b;

// Method 2:The new method ,but for this you just need to add type:module in package.json file
import{sum,sub,mul,div} from './utils.js'

//Method 1: This is now old syntax .const {sum,sub,mul,div} => This one
// const {sum,sub,mul,div} = require('./utils') //This code is imported by the utils.js file

console.log("adding two number :",sum(20,10));
console.log("subtracting two number :",sub(20,10));
console.log("multiplying two number :",mul(20,10));
console.log("dividing two number :",div(20,10));