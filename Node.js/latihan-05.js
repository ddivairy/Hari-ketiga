let sentence = 'wow JavaScript is so cool';

// Output:
let length = sentence.length
console.log(`Length = ${length}`)

let first = sentence.substring(0,3)
console.log(`First word = ${first}`);

let second = sentence.substring(4,14)
console.log(`Second word = ${second}`);

let third = sentence.substring(15,17)
console.log(`Third word = ${third}`);

let fourth = sentence.substring(18,20)
console.log(`Fourth word = ${fourth}`);

let fifth = sentence.substring(21,25)
console.log(`Fifth word = ${fifth}`);

// Bisa juga seperti ini:
let word1_str = 'wow'
let word2_str = 'JavaScript'
let word3_str = 'is'
let word4_str = 'so'
let word5_str = 'cool';

// Kata 1
let start1 = 0;
let end1 = start1 + word1_str.length;
let word1 = sentence.substring(start1, end1)