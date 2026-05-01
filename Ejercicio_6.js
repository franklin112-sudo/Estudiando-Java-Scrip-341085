
const inventario = [
{ nombre: 'Pan', stock: 12 },
{ nombre: 'Café', stock: 0 },
{ nombre: 'Azúcar', stock: 5 }
];

// Función que revisa si hay al menos un producto agotado
const Agotado = inventario =>
    // Función que revisa si hay al menos un producto agotado
    inventario.some(p => p.stock == 0);

// Mostramos el resultado
console.log(Agotado(inventario));
