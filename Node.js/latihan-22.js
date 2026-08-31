function introduction(nama, jk, pekerjaan, umur){
    //if else pendek (ternery)
    // kondisi ? true : false
    return (jk=="laki-laki" ? "Pak " : "Bu ") + `${nama} adalah seorang ${pekerjaan} yang berusia ${umur}`
}

let  john = introduction("John", "laki-laki","penulis","30");
console.log(john)

let  sarah = introduction("Sarah", "perempuan","model","28");
console.log(sarah)