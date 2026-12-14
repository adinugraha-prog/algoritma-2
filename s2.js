const prompt = require('prompt-sync')({ sigint: true });
let tahun = Number(prompt('Masukkan tahun : '))

if (tahun % 4 == 0)
    kabisat = "Tahun Kabisat"
else if (tahun % 40 == 0)
    kabisat = "Tahun Kabisat"
else if (tahun % 400 == 0)
    kabisat = "Tahun Kabisat"
else if (tahun % 4000 == 0)
    kabisat = "Tahun Kabisat"
else
    kabisat = "Bukan Tahun Kabisat"

console.log(`Tahun ${tahun} adalah ${kabisat}`)