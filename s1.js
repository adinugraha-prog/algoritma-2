const prompt = require('prompt-sync')({ sigint: true })
let jam_kerja = Number(prompt("Total jam kerja selama 1 minggu : "))

let upah_normal = 2000
let upah_lembur = 3000
let jam_perminggu = 48

if (jam_kerja > jam_perminggu)  {
    normal = jam_perminggu * upah_normal
    lembur = (jam_kerja - jam_perminggu) * upah_lembur
    total = normal + lembur
} else if (jam_kerja == jam_perminggu)  {
    normal = jam_perminggu * upah_normal
    lembur = 0
    total = normal + lembur
} else if (jam_kerja < jam_perminggu)   {
    normal = jam_kerja * upah_normal
    lembur = 0
    total = normal + lembur
} else  {
    normal = "ERROR"
    lembur = "ERROR"
    total = "ERROR"
}

console.log(`
Total Jam Kerja    : ${jam_kerja} jam
Total Gaji Normal  : Rp.${normal}
Total Gaji Lembur  : Rp.${lembur}
Total Gaji Keseluruhan : Rp.${total}
    `)