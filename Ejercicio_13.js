
const productos = [
  { nombre: 'Manzana', categoria: 'Frutas' },
  { nombre: 'Zanahoria', categoria: 'Verduras' },
  { nombre: 'Pera', categoria: 'Frutas' },
  { nombre: 'Lechuga', categoria: 'Verduras' }
];

// Usamos reduce para construir un objeto dinámicamente
// acc es el acumulador donde vamos agrupando
const agrupados = productos.reduce((acc, p) => ({
    // Spread para no perder lo anterior
  ...acc,
  // Creamos la categoría si no existe y agregamos el producto
  [p.categoria]: [...(acc[p.categoria] || []), p]
}), {});

// Resultado final agrupado
console.log(agrupados);