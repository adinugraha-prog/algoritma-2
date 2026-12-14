const prompt = require('prompt-sync')({sigint: true});
let n = Number(prompt('Masukkan bilangan positif bulat : '))

let b = ''
if (n > 0 && n % 4 == 0)
    b = 'Kelipatan 4'
else if (n > 0 && n % 4 != 0)
    b = 'Bukan Kelipatan 4'
else
    b = 'Inputan Salah!'
console.log(`
${n} adalah ${b}`)
