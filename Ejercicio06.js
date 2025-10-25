let numero = parseInt(prompt("Ingresa un número mayor que 1:"));
console.log("Número ingresado: " + numero);
if (isNaN(numero) || numero <= 1) {
    console.log("Número inválido. Debe ser un entero mayor que 1.");
}
    
console.log(`Números primos entre 1 y ${numero}:`);
let primos = [];
for (let i = 2; i <= numero; i++) {
    let esPrimo = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) {
            esPrimo = false;
            break; 
        }
    }
    if (esPrimo) {
        primos.push(i);
    }
}
if (primos.length === 0) {
    console.log("No hay números primos en el rango.");
}else {
    console.log("Números primos encontrados: " + primos.join(", "));
}
