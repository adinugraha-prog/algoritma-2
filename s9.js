
const prompt = require('prompt-sync')({sigint: true});
let tahun = Number(prompt('Masukkan tahun : '))
let bulan = Number(prompt('Masukkan bulan :'))
let hari = 0

if (tahun % 4 != 0) {
    if (bulan == 1 || bulan == 3 || bulan == 5 || bulan == 7 || bulan == 8 || bulan == 10 || bulan == 12)
        hari = 31
    else if (bulan == 4 || bulan == 6 || bulan == 9 || bulan == 11)
        hari = 30
    else if (bulan == 2)
        hari = 28
}
else if (tahun % 4 == 0) {
    if (bulan == 1 || bulan == 3 || bulan == 5 || bulan == 7 || bulan == 8 || bulan == 10 || bulan == 12)
        hari = 31
    else if (bulan == 4 || bulan == 6 || bulan == 9 || bulan == 11)
        hari = 30
    else if (bulan == 2)
        hari = 29
}

console.log(`
Bulan ${bulan} : ${hari} hari`)
