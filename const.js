//cant reassigned
//cant redeclare

const name="active";

function hello(){
  const name="hello";
  //const name = "hi";
  console.log(name);
}

function hello1(){
  const name="hello1";
  console.log(name);
}

hello();
hello1();
