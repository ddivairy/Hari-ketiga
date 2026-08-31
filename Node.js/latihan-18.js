const sayuran=[]

sayuran.push("Bayam","Buncis","Kangkung","Kubis","Seledri","Tauge","Timun");
sayuran.sort();

console.log("Menggunakan for loop:");
for(let i=0; i<sayuran.length; i++){
    console.log(i+1 + ". "+ sayuran[i]);
}

console.log("Menggunakan for ... of loop:")
//tanpa angka
for(let item of sayuran){
    console.log(item);
}

//dengan angka
for(const [index, item] of sayuran.entries()){
    console.log(`${index + 1}. ${item}`);
}

//best practice
console.log("Menggunakan foreach:")
