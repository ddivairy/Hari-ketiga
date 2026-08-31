switch(new Date().getDay()){
    case 0:
        day = "Minggu"
        break;
    case 1:
        day = "Senin"
        break;
    case 2:
        day = "Selasa"
        break;
    case 3:
        day = "Rabu"
        break;
    case 4:
        day = "Kamis"
        break;
    case 5:
        day = "Jum'at"
        break;
    default:
        day = "Sabtu"
}
console.log(day)

// Bulan
switch (new Date().getMonth()) {
    case 0:
        month = "Januari"
        break;
    case 1:
        month = "Februari"
        break;
    case 2:
        month = "Maret"
        break;
    case 3:
        month = "April"
        break;
    case 4:
        month = "Mei"
        break;
    case 5:
        month = "Juni"
        break;
    case 6:
        month = "Juli"
        break;
    case 7:
        month = "Agustus"
        break;
    case 8:
        month = "September"
        break;
    case 9:
        month = "Oktober"
        break;
    case 10:
        month = "November"
        break;
    default:
        month = "Desember"
        break;
}
console.log(month)