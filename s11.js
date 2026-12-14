const prompt = require('prompt-sync')({sigint: true});
let n = Number(prompt('Masukkan total belanja : '))
let diskon = 0
if (n >= 100000)
    diskon = n * 0.10
else 
    diskon = 0

console.log(`
Total Belanja : ${n - diskon}`)