let s = "Hello, World!"
let count=0

for(let i=0;i<s.length;i++){
  if(s[i]>='A' && s[i]<='Z' || s[i]>='a' && s[i]<='z'){
    count++
  } 
}

console.log(`The number of characters in the string is ${count}`);