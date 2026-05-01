
const carrito = [
{ nombre: 'Vaso', precio: 2000, cantidad: 10 },
{ nombre: 'Plato', precio: 5000, cantidad: 3 }
];

// Calculamos el total usando métodos funcionales (sin bucles ni if)
const total = carrito
    .map(p =>{
        // (p.cantidad > 5) devuelve true o false
        // true = 1, false = 0 → permite aplicar descuento sin usar if
        const descuento = (p.cantidad > 5)*0.15;

        // Calculamos el subtotal del producto aplicando el descuento
        return p.precio * p.cantidad * (1 - descuento);
    })
    // Sumamos todos los subtotales
    .reduce((a, b)=> a + b, 0);

// Mostramos el total final del carrito
console.log(total);