const prompt = require("prompt-sync")();
let angka = prompt("Masukkan karakter: ");
let hasil = Number(angka)
if (angka >= "0" && angka <= "9" && angka.length == 1) 
    hasil = Number(angka);
else 
    hasil = -99;


console.log("Hasil: " + hasil);