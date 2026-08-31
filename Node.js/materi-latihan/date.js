const date = new Date();

let tahun = date.getFullYear();
console.log(tahun)

let bulan = date.getMonth()+1; // karena dari 0 kan, jadi harus ditambahin +1
console.log(bulan)

let tanggal = date.getDate();
console.log(tanggal)

let hari = date.getDay()
console.log(hari)

let jam = date.getHours()
console.log(jam)

let menit = date.getMinutes()
console.log(menit)

let detik = date.getSeconds()
console.log(detik)