function calcularPromedioErika(notas) {
    const sumaTotal = notas.reduce((acumulador, nota) => acumulador + nota, 0);
    const promedioErika = sumaTotal / notas.length;
    return promedioErika.toFixed(2); 
}
let entradaDeErika = prompt("Erika Niviayo, ingresa las notas separadas por comas (ej: 4.5, 3.8, 5.0): ");
let notasDeErika = entradaDeErika.split(",").map(Number);
let promedioFinalErika = calcularPromedioErika(notasDeErika);
console.log("\n--- RESULTADOS DE ERIKA ---");
console.log("Notas ingresadas:", notasDeErika);
console.log(`📘 Erika, tu promedio es: ${promedioFinalErika}`);