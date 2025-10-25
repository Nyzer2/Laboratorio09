function carritoCompras() {
    let presupuesto = parseFloat(prompt("Ingresa tu presupuesto total:"));
    if (isNaN(presupuesto) || presupuesto <= 0) {
        console.log("Presupuesto inválido. Debe ser un número positivo.");
        return;
    }
    let total = 0;
    let continuar = true;
    console.log(`Bienvenido al carrito de compras. Tu presupuesto es: ${presupuesto.toFixed(2)}`);
    while (continuar) {
        let precio = parseFloat(prompt("Ingresa el precio del producto (o 0 para cancelar):"));
        if (isNaN(precio) || precio < 0) {
            console.log("Precio inválido. Debe ser un número positivo.");
            continue; 
        }
        if (precio === 0) {
            console.log("Producto cancelado. Continuando...");
            continue;
        }
        if (total + precio > presupuesto) {
            console.log(`No se puede agregar. Excede el presupuesto. Total actual: ${total.toFixed(2)}, Presupuesto: ${presupuesto.toFixed(2)}`);
            continue;
        }
        total += precio;
        console.log(`Producto agregado. Total parcial: ${total.toFixed(2)}`);
        let respuesta = prompt("¿Deseas agregar otro producto? (sí/no)").toLowerCase();
        if (respuesta !== "sí" && respuesta !== "si") {
            continuar = false;
        }
    }
    console.log(`Total parcial a pagar: ${total.toFixed(2)}`);
    let descuento = 0;
    if (total > 100) {
        descuento = 0.10; 
        console.log("Tiene un descuento del 10%");
    } else if (total >= 50 && total <= 100) {
        descuento = 0.05; // 5%
        console.log("Gana un cupón de 5%");
    } else {
        console.log("No aplica descuento");
    }
    
    let totalFinal = total * (1 - descuento);
    console.log(`Total final a pagar: ${totalFinal.toFixed(2)}`);
    
    alert(`Total final a pagar: ${totalFinal.toFixed(2)}`);
}
carritoCompras();
