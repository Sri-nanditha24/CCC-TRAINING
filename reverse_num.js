let n = 12345

let reverse = 0

while (n>0){
  digit = n%10
  reverse = reverse*10 + digit
  n = Math.floor(n/10)
}
console.log(`The reverse of the number is ${reverse}`)