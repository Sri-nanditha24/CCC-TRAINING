let s = "abcba"

let left = 0
let right = s.length - 1
let f=1
while(left<right){
  if (s[left]!=s[right]){
    console.log("No")
    f=0
    break
  }
  left+=1
  right-=1
}
if(f==1){
  console.log("Yes")
}