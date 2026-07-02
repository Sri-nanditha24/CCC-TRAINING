let s = "Hello, World!"
let vowels = "aeiouAEIOU"
let count = 0
for (let i = 0; i < s.length; i++) {
  if (vowels.includes(s[i])) {
    count++;
  }
}
console.log(`The number of vowels in the string is ${count}`);