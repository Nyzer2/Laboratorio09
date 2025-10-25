let monto = parseFloat(prompt("Ingresa el monto a retirar (debe ser un múltiplo de 10):"));
console.log("Monto a retirar: " + monto);
    if (isNaN(monto) || monto <= 0 || monto % 10 !== 0) {
        alert("Monto inválido. Debe ser un número positivo y múltiplo de 10.");
    }
let billetes100 = Math.floor(monto / 100);
monto %= 100;
let billetes50 = Math.floor(monto / 50);
monto %= 50;
let billetes20 = Math.floor(monto / 20);
monto %= 20;
let billetes10 = Math.floor(monto / 10);
monto %= 10;
console.log("Billetes entregados:");
console.log(`Billetes de 100: ${billetes100}`);
console.log(`Billetes de 50: ${billetes50}`);
console.log(`Billetes de 20: ${billetes20}`);
console.log(`Billetes de 10: ${billetes10}`);

