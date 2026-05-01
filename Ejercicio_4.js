
const ventas = [450000, 620000, 300000, 510000, 790000, 680000, 400000];

const resultado = Math.round(//REDONDEA
    ventas.reduce((a, b) => a + b, 0)/ ventas.length//SACA PROMEDIO
);

console.log(resultado);