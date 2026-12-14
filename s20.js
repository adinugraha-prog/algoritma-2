const prompt = require("prompt-sync")({ sigint: true });

let berat = Number(prompt("Masukkan berat badan: "));
let tinggi = Number(prompt("Masukkan tinggi badan: "));

let ideal = (tinggi - 100) * 0.9;

if (berat >= ideal - 2 && berat <= ideal + 2) 
    console.log("Ideal");
else 
    console.log("Tidak ideal");