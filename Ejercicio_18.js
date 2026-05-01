
const pedidos = [
  { idPedido: 10, productos: [{ nombre: 'A' }, { nombre: 'B' }] },
  { idPedido: 11, productos: [{ nombre: 'C' }] }
];

// flatMap combina map + flatten
// Extrae todos los productos en un solo arreglo
const todos = pedidos.flatMap(p => p.productos);

console.log(todos);