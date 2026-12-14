const prompt = require('prompt-sync')({ sigint: true });
let bilangan = Number(prompt("Masukkan bilangan bulat : "))

if (bilangan > 0)
    type = "Bilangan Positif"
else if (bilangan < 0)
    type = "Bilangan Negatif"
else if (bilangan == 0)
    type = "Bilangan Nol"
else 
    type = "Bukan Angka!"

console.log(`
Bilangan yang kamu masukkan adalah : ${type}
    `)