//reassign
// redeclare - but not in same scope

function hello(){
  let x=10;
 // let x=20; error
}

function hello1(){
  let x=22;
}

let name="Gowtham";
let age = 28;
age = 27;
console.log(`name: ${name}  \n Age: ${age}`);