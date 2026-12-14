const prompt = require('prompt-sync')({sigint: true});
let n = Number(prompt('Masukkan total belanja : '))
let diskon = 0
if (n >= 120000)
    diskon = n * 0.12
else 
    diskon = 0

console.log(`
Diskon : ${diskon}
Total Bayar : ${n - diskon}`)