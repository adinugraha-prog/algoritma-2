const prompt = require('prompt-sync')({ sigint: true });
let bilangan = Number(prompt("Masukkan Angka 1-4 : "))

switch(bilangan) {
    case 1 :
        console.log("Satu")
        break
    case 2 :
        console.log("Dua")
        break
    case 3 :
        console.log("Tiga")
        break
    case 4 :
        console.log("Empat")
        break
    default :
        console.log("Angka yang dimasukkan salah")
}