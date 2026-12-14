const prompt = require('prompt-sync')({ sigint: true })
let nilai = Number(prompt("Masukkan nilai ujian : "))
let indeks = ''

if (nilai >= 80)
    indeks = 'A'
else if (nilai >= 70 && nilai < 80)
    indeks = 'B'
else if (nilai >=55 && nilai < 70)
    indeks = 'C'
else if (nilai >= 40 && nilai < 50)
    indeks = 'D'
else if (nilai < 40)
    indeks = 'E'
else
    indeks = 'Inputan Salah'

console.log(`
Nilai kamu adalah : ${nilai}
Grade kamu adalah : ${indeks}`)
    