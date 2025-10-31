const prompt = require("prompt-sync")({ sigint: true });
function calcularPropinaErikaNiviayo(totalMonto, porcentajePropina) {
    let montoPropina = (totalMonto * porcentajePropina) / 100;
    let totalFinalErika = totalMonto + montoPropina;
    return { montoPropina, totalFinalErika };
}
let cuentaDeErika = parseFloat(prompt("Erika Niviayo, ingresa el valor total de la cuenta: $"));
let porcentajeAplicar = 10;
let resultadoPropina = calcularPropinaErikaNiviayo(cuentaDeErika, porcentajeAplicar);
console.log("\n--- RESUMEN DE LA CUENTA DE ERIKA ---");
console.log("Monto de la cuenta: $" + cuentaDeErika.toLocaleString("es-ES"));
console.log("Propina (" + porcentajeAplicar + "%): $" + resultadoPropina.montoPropina.toLocaleString("es-ES"));
console.log("Total a pagar por Erika: $" + resultadoPropina.totalFinalErika.toLocaleString("es-ES"));