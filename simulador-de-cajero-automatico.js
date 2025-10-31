const prompt = require("prompt-sync")({ sigint: true });
function revisarTransaccionErika(saldoActualErika, montoARetirarErika) {
    if (montoARetirarErika <= saldoActualErika) {
        let saldoNuevoDeErika = saldoActualErika - montoARetirarErika;
        console.log(`Operación exitosa, Erika. Tu saldo actual es: $${saldoNuevoDeErika.toFixed(2)}`);
  } else {
    console.log("Saldo insuficiente, Erika. No puedes realizar esta transacción.");
  }
}
let saldoDeErika = parseFloat(prompt("Erika, escribe tu saldo actual: $"));
let montoQueRetiraErika = parseFloat(prompt("Erika, escribe el monto a retirar: $"));
revisarTransaccionErika(saldoDeErika, montoQueRetiraErika);