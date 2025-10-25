function estadisticasNotas() {
    let n = parseInt(prompt("Ingresa el número de notas (N):"));
    if (isNaN(n) || n <= 0 || 20>=n) {
        console.log("Número inválido. Debe ser un entero positivo(entre 0 y 20)");
        return;
    }
    
    let notas = [];
    let suma = 0;
    let max = -Infinity;
    let min = Infinity;
    let pares = 0;
    let impares = 0;
    
    for (let i = 0; i < n; i++) {
        let nota = parseFloat(prompt(`Ingresa la nota ${i + 1}:`));
        if (isNaN(nota)) {
            console.log("Nota inválida. Debe ser un número.");
            return;
        }
        notas.push(nota);
        suma += nota;
        if (nota > max) max = nota;
        if (nota < min) min = nota;
        if (nota % 2 === 0) pares++;
        else impares++;
    }
    let promedio = suma / n;
    let encimaPromedio = notas.filter(nota => nota > promedio).length;
    console.log(`Notas: ${notas.join(', ')}`);
    console.log(`Promedio: ${promedio.toFixed(2)}`);
    console.log(`Valor máximo: ${max}`);
    console.log(`Valor mínimo: ${min}`);
    console.log(`Pares: ${pares}, Impares: ${impares}`);
    console.log(`Por encima del promedio: ${encimaPromedio}`);
}
function contarParesImparesRango() {
    let inicio = parseInt(prompt("Ingresa el inicio del rango:"));
    let fin = parseInt(prompt("Ingresa el fin del rango:"));
    if (isNaN(inicio) || isNaN(fin) || inicio > fin) {
        console.log("Rango inválido.");
        return;
    }
    let pares = 0;
    let impares = 0;
    for (let i = inicio; i <= fin; i++) {
        if (i % 2 === 0) pares++;
        else impares++;
    }
    console.log(`En el rango ${inicio} a ${fin}: Pares: ${pares}, Impares: ${impares}`);
}

function tablaMultiplicar() {
    let num = parseInt(prompt("Ingresa un número:"));
    if (isNaN(num)) {
        console.log("Número inválido.");
        return;
    }
    
    console.log(`Tabla de multiplicar del ${num}:`);
    for (let i = 1; i <= 12; i++) {
        console.log(`${num} x ${i} = ${num * i}`);
    }
}

function menu() {
    let opcion;
    do {
        opcion = prompt("Menú:\n1. Calcular estadísticas de N notas (Promedio, Valor máximo, Valor mínimo, Cantidad de pares e impares, Cuántos están por encima del promedio)\n2. Contar números pares e impares en un rango\n3. Generar una tabla de multiplicar\n4. Salir\nElige una opción (1-4):");
        
        switch (opcion) {
            case "1":
                estadisticasNotas();
                break;
            case "2":
                contarParesImparesRango();
                break;
            case "3":
                tablaMultiplicar();
                break;
            case "4":
                console.log("Saliendo del programa...");
                break;
            default:
                console.log("Opción inválida. Intenta de nuevo.");
        }
    } while (opcion !== "4");
}
menu()