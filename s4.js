const prompt = require('prompt-sync')({ sigint: true });
let nilai = Number(prompt('Masukkan nilai : '))
let g = ''

if (nilai >= 80)
    g = 'A'
else if (nilai >= 70 && nilai < 80)
    g = 'B'
else if (nilai >= 55 && nilai < 70)
    g = 'C'
else if (nilai >= 40 && nilai < 55)
    g = 'D'
else if (nilai < 40)
    g = 'E'
else 
    g = 'Tidak valid!'
    
console.log('Nilai ' + nilai + ' mendapatkan Grade ' + g)

