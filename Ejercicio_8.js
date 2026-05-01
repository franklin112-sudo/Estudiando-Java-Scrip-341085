
const catalogo = [
{ nombre: 'Mouse', precio: 45000 },
{ nombre: 'Teclado', precio: 120000 },
{ nombre: 'Audífonos', precio: 85000 }
];

// Usamos reduce para encontrar el producto más caro
const masCaro = catalogo.reduce((a, b)=>
    // Comparamos precios:
    // (b.precio > a.precio) → true o false
    // Si es true devuelve b, si es false devuelve a
    (b.precio > a.precio&&b) || a
);

// Mostramos el producto más caro
console.log(masCaro);