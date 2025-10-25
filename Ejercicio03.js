let pares=0;
let impares=0;
for(let i=1;i<=10;i++){
    let numero;
    do{
        numero=parseInt(prompt("Ingrese el número "+i+":"));
        if(isNaN(numero)){
            console.log("Entrada inválida. Por favor, ingrese un número entero.");
        }
        console.log(numero +"");
    }while(isNaN(numero));
    if(numero%2===0){
        pares++;
    }else{
        impares++;
    }
}
console.log("Cantidad de números pares ingresados: "+pares);
console.log("Cantidad de números impares ingresados: "+impares);