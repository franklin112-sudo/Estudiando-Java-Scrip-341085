
const carrito = [
{ nombre: 'Arroz', precio: 4500, cantidad: 2 },
{ nombre: 'Aceite', precio: 12000, cantidad: 1 },
{ nombre: 'Leche', precio: 3800, cantidad: 3 }
];

const total = carrito
    .map(p => p.precio * p.cantidad)//CONVIERTE EN CADA PRODUCTO EN SU SUBTOTAL
    .reduce((a, b)=>a+b,0);//SUMA TODO

console.log("Precio total", total)//TOTAL



