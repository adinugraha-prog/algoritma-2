const prompt = require('prompt-sync')({ sigint: true });
let bulan = Number(prompt("Masukan bulan dalam urutan angkanya : "))

switch(bulan) {
    case 1 :
        console.log(bulan + " " + "adalah bulan Januari")
        break
    case 2 :
        console.log(bulan + " " + "adalah bulan Februari")
        break
    case 3 :
        console.log(bulan + " " + "adalah bulan Maret")
        break
    case 4 :
        console.log(bulan + " " + "adalah bulan April")
        break
    case 5 :
        console.log(bulan + " " + "adalah bulan Mei")
        break
    case 6 :
        console.log(bulan + " " + "adalah bulan Juni")
        break
    case 7 :
        console.log(bulan + " " + "adalah bulan July")
        break
    case 8 :
        console.log(bulan + " " + "adalah bulan August")
        break
    case 9 :
        console.log(bulan + " " + "adalah bulan September")
        break
    case 10 :
        console.log(bulan + " " + "adalah bulan Oktober")
        break
    case 11 :
        console.log(bulan + " " + "adalah bulan November")
        break
    case 12 :
        console.log(bulan + " " + "adalah bulan Desember")
        break
    default :
        console.log("Angka yang dimasukkan salah")
}
