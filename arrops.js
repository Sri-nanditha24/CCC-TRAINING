let arr = [1,2,3,4,5]

arr.push(6)
console.log(arr)

console.log(arr.pop())

console.log(arr.shift())

console.log(arr.unshift(0))

console.log(arr.includes(0))
console.log(arr.indexOf(3))
console.log(arr.reverse())
console.log(arr.sort())

console.log(arr.concat([7,8,9]))
console.log(arr.join('-'))

arr.map((value,index)=>{
  console.log(value*2,index)
})

arr.filter((value,index)=>{
  return value%2==0
})
console.log(arr)