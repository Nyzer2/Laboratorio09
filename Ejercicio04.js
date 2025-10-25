console.log("Tabla de multiplicar");
let num=parseFloat(prompt("Ingrese un número:"));
console.log("Número: "+num);
let resultado=0;
for(let i=1;i<=12;i++){
    let resultado=num*i;
    console.log(num+" x "+i+" = "+resultado);
}