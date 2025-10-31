const prompt = require("prompt-sync")({ sigint: true });
function validarContrasenaErika(contrasena) {
    if (contrasena.length < 8) {
        console.log("Erika, Falla: Debe tener al menos 8 caracteres.");
        return false;
    }
    if (!/\d/.test(contrasena)) {
        console.log("Erika, Falla: Debe incluir al menos un número.");
        return false;
    }
    if (!/[A-Z]/.test(contrasena)) {
        console.log("Erika, Falla: Debe incluir al menos una mayúscula.");
        return false;
    }
    return true;
}
console.log("\n--- Ejercicio 2: Validar Contraseña (ERIKA) ---");
console.log(`Contraseña 'Contrasena1': ${validarContrasenaErika("Contrasena1")}`); 
console.log(`Contraseña 'corta1A': ${validarContrasenaErika("corta1A")}`);