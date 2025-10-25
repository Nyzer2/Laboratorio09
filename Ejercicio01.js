let suma=0;
let notas="";
for(let i=1;i<=5;i++){
    let nota;
    do{
        nota=parseFloat(prompt("Ingrese la nota "+i+" (entre 0 y 20):"));
        if(isNaN(nota) || nota<0 || nota>20){
            console.log("Nota inválida. Por favor, ingrese una nota entre 0 y 20.");
        }
    }while(isNaN(nota) || nota<0 || nota>20);
    suma+=nota;
    notas+=nota+" ";
}
let promedio=suma/5;
console.log("Las notas ingresadas son: "+notas);
console.log("El promedio de las notas es: "+promedio.toFixed(2));
    
