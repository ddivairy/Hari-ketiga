const nilai = 320

if (nilai <0 || nilai >100 || isNaN(nilai)){
    console.log(`Tidak Valid`)
} else if(nilai >= 90 && nilai <=100){
    console.log(`A`)
} else if (nilai >= 80 && nilai <=89){
    console.log(`B`)
} else if (nilai >= 70 && nilai <= 79){
    console.log(`C`)
} else if (nilai >= 60 && nilai <=69){
    console.log(`D`)
} else {
    console.log(`E`)
}