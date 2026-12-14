const prompt = require("prompt-sync")();

let nilai = Number(prompt("Masukkan nilai pixel: "));

if (nilai > 255) 
    nilai = 255;
else if (nilai < 0) 
    nilai = 0;

console.log("Hasil clipping: " + nilai);