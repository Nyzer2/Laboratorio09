let edad=parseFloat(prompt("Ingrese su edad:"));
console.log("Edad ingresada: "+edad);
if(edad<12 && edad>=0){
    console.log("Usted es un niño.");
}else if(edad>=12 && edad<=17){
    console.log("Usted es un adolescente.");
}else if(edad>=18 && edad<=59){
    console.log("Usted es un adulto.");
}else if(edad>59){
    console.log("Usted es un adulto mayor.");
}