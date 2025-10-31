const inventarioDeErika = [
    { nombre: "Taco de Billar", precio: 100 },
  { nombre: "Tiza", precio: 110 },
  { nombre: "Guantes", precio: 200 },
  { nombre: "Estuche de Taco", precio: 24 }
];
function buscarProductoErika(nombreABuscar, inventario) {
    const productoEncontrado = inventario.find(item =>
        item.nombre.toLowerCase() === nombreABuscar.toLowerCase()
  );
  return productoEncontrado || null; 
}
console.log("\n--- RESULTADOS DE BÚSQUEDA DE INVENTARIO (ERIKA) ---");
console.log("Buscar Tiza:", buscarProductoErika("Tiza", inventarioDeErika));
console.log("Buscar GUANTES:", buscarProductoErika("GUANTES", inventarioDeErika));
console.log("Buscar Bolso:", buscarProductoErika("Bolso", inventarioDeErika));