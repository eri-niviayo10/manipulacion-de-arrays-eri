const prompt = require("prompt-sync")({ sigint: true });
function convertirMonedaErika(montoCOP, monedaDestino) {
    const TASA_USD = 0.000258; // 1 COP = 0.000258 USD
  const TASA_EUR = 0.000222; // 1 COP = 0.000222 EUR
  monedaDestino = monedaDestino.toUpperCase();
  let resultadoConversion;
  if (monedaDestino === "USD") {
    resultadoConversion = montoCOP * TASA_USD;
    console.log(`Erika, ${montoCOP} COP equivalen a ${resultadoConversion.toFixed(2)} USD`);
  } else if (monedaDestino === "EUR") {
    resultadoConversion = montoCOP * TASA_EUR;
    console.log(`Erika, ${montoCOP} COP equivalen a ${resultadoConversion.toFixed(2)} EUR`);
  } else {
    console.log("Erika, la moneda ingresada no es válida. Usa 'USD' o 'EUR'.");
  }
  }
  let montoParaErika = parseFloat(prompt("Erika, ingresa el monto en pesos colombianos (COP): "));
let destinoParaErika = prompt("Erika, ingresa la moneda a convertir (USD o EUR): ");
convertirMonedaErika(montoParaErika, destinoParaErika);

