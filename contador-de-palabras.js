const prompt = require("prompt-sync")({ sigint: true });

function contarPalabrasErika(textoCompleto) {
    const textoLimpio = textoCompleto.trim();
    if (textoLimpio.length === 0) {
    return 0;
  }
  let arrayDePalabras = textoLimpio.split(" ");
  const palabrasValidas = arrayDePalabras.filter(palabra => palabra !== "");
  return palabrasValidas.length;
}
let textoDeErika = prompt("Erika Niviayo, ingresa el texto para contar las palabras: ");
let totalPalabrasErika = contarPalabrasErika(textoDeErika);
console.log("\n--- RESULTADOS DE ERIKA ---");
console.log(`Texto ingresado: "${textoDeErika}"`);
console.log(`🔢 Erika, tu texto tiene ${totalPalabrasErika} palabras.`);