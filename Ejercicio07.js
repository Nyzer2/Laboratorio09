let opcion;
do{
    opcion=prompt("Seleccione una opción: \n1. Calcular área de un círculo\n2. Calcular área de un rectángulo\n3. Salir");
    switch(opcion){
        case "1":
            areaCirculo();
            break;
        case "2":
            areaRectangulo();
            break;
        case "3":
            console.log("Saliendo del programa.");
            break;
        default:
            console.log("Opción inválida. Por favor, seleccione una opción del menú.");
    }
}while(opcion!=="3");
function areaCirculo(){
    let radio=parseFloat(prompt("Ingrese el radio del círculo:"));
    console.log("Radio ingresado: "+radio);
    let area=Math.PI*Math.pow(radio,2);
    console.log("El área del círculo es: "+area.toFixed(2));
}
function areaRectangulo(){
    let base=parseFloat(prompt("Ingrese la base del rectángulo:"));
    console.log("Base ingresada: "+base);
    let altura=parseFloat(prompt("Ingrese la altura del rectángulo:"));
    console.log("Altura ingresada: "+altura);
    let area=base*altura;
    console.log("El área del rectángulo es: "+area.toFixed(2));
}