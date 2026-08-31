let sisi=" 1 2 ";
let jarijari="7.5";

sisi = Number(sisi.replaceAll(" ",""))
console.log(`Sisi = ${sisi}`)

console.log(`Luas persegi = ${sisi**2}`)

jarijari = parseFloat(jarijari)
console.log(`Jari-jari = ${jarijari}`)

console.log(`Luas lingkaran = ${3.14 * jarijari**2}`)