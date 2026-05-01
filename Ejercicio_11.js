
const catalogo = [
    {nombre: 'A', precio: 100},
    {nombre: 'B', precio: 300},
    {nombre: 'C', precio: 200}
]

// Función que filtra productos por rango de precio y los ordena
const filtrarPorRango = (catalogo, min, max) =>
    catalogo
    // filter selecciona los productos dentro del rango (incluye min y max)
     .filter(p => p.precio >= min && p.precio <= max)

     // sort ordena de menor a mayor precio
     .sort((a, b) => a.precio - b.precio);

// Mostramos el resultado
console.log(filtrarPorRango(catalogo, 150, 300)) 