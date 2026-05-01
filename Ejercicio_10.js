
const pagos = [
 { metodo: 'tarjeta', monto: 50000 },
 { metodo: 'efectivo', monto: 20000 },
 { metodo: 'tarjeta', monto: 75000 },
 { metodo: 'pse', monto: 100000 },
 { metodo: 'efectivo', monto: 15000 }
];

// Usamos reduce para agrupar y sumar los montos por método de pago
const resultado = pagos.reduce((acc, p) => ({
     // Spread para mantener lo que ya se ha acumulado
    ...acc,

    // Creamos o actualizamos la propiedad del método
    // Si no existe → (acc[p.metodo] || 0) empieza en 0
    // Luego sumamos el monto actual
    [p.metodo]: (acc[p.metodo] || 0) + p.monto
}), {});

// Mostramos el objeto final con los totales por método
console.log(resultado);