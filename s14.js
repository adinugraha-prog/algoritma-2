const prompt = require('prompt-sync')({sigint: true});
let a = Number(prompt('Masukkan bilangan 1 : '))
let b = Number(prompt('Masukkan bilangan 2 : '))
let c = Number(prompt('Masukkan bilangan 3 : '))

let ar = []
ar.push(a, b, c)
let max = Math.max(...ar)
let min = Math.min(...ar)
let tengah = a + b + c - max - min

console.log(`
${max}, ${tengah}, ${min}`)