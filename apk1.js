const prompt = require('prompt-sync')({ sigint: true });
let x = Number(prompt('Masukkan titik x : '))
let y = Number(prompt('Masukkan titik y : '))

if (x > 0 && y > 0)
    kuadran = "I"
else if (x < 0 && y > 0)
    kuadran = "II"
else if (x < 0 && y < 0)
    kuadran = "III"
else if (x > 0 && y < 0)
    kuadran = "IV"
else 
    kuadran = "Titik P tidak terletak di kuadran manapun"

console.log(`(${x},${y}) terletak di kuadran ${kuadran}`)