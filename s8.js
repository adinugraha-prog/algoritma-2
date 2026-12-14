const prompt = require('prompt-sync')({ sigint: true })
let jam_lama = Number(prompt("Masukkan Jam : "))
let menit_lama = Number(prompt("Masukkan Menit : "))
let detik_lama = Number(prompt("Masukkan Detik : "))

let total_detik = detik_lama + 1

let detik_baru = total_detik % 60
let kelebihan_menit = Math.floor(total_detik / 60)

let total_menit = menit_lama + kelebihan_menit
let menit_baru = total_menit % 60
let kelebihan_jam = Math.floor(total_menit / 60)

let total_jam = jam_lama + kelebihan_jam
let jam_baru = total_jam % 24

console.log(`Jam + 1 detik adalah : ${jam_baru}:${menit_baru}:${detik_baru}`)