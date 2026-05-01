
const carrito = [
  { nombre: 'Pan', precio: 3000, cantidad: 2 },
  { nombre: 'Queso', precio: 8500, cantidad: 1 }
];
// Usamos map para transformar cada producto en una línea de texto
const lineas = carrito.map(p =>
  `${p.nombre} x ${p.cantidad} = ${p.precio * p.cantidad}`
);

// Mostramos el resultado
console.log(lineas);