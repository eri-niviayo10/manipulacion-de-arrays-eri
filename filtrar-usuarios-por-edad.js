const prompt = require("prompt-sync")({ sigint: true });
function filtrarUsuariosErika(listaDeUsuarios, edadMinimaErika) {
    return listaDeUsuarios.filter(usuario =>
        usuario.edad >= edadMinimaErika
  );
}
let listaUsuariosErika = [];
let cantidadUsuarios = parseInt(prompt("Erika, ¿cuántos usuarios vas a ingresar? "));
for (let i = 0; i < cantidadUsuarios; i++) {
  console.log(`\n--- Usuario ${i + 1} ---`);
  let nombreDeErika = prompt("Escribe el nombre: ");
  let edadDeErika = parseInt(prompt("Escribe la edad: "));
  listaUsuariosErika.push({ nombre: nombreDeErika, edad: edadDeErika });
}
console.log("\nLista completa ingresada por Erika:");
console.log(listaUsuariosErika);
let edadMinimaErika = parseInt(prompt("\nErika, ingresa la edad mínima para filtrar: "));
let usuariosQuePasanElFiltro = filtrarUsuariosErika(listaUsuariosErika, edadMinimaErika);

console.log(`\nUsuarios que tienen ${edadMinimaErika} años o más:`);
if (usuariosQuePasanElFiltro.length > 0) {
    usuariosQuePasanElFiltro.forEach(u => console.log(`- ${u.nombre} (${u.edad} años)`));
} else {
  console.log("No hay usuarios que alcancen la edad mínima requerida.");
}