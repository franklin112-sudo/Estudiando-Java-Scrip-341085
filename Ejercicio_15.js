
const compras = [50000, 125000, 250000, 450000, 180000];

// Usamos map para transformar cada compra en puntos
const puntos = compras.map(c =>
  // Dividimos por 1000 y redondeamos hacia abajo
  // Multiplicamos por (1 + (condición)) → si pasa de 200000 se duplica
  Math.floor(c / 1000) * (1 + (c > 200000))
);

console.log(puntos);