
const productos = [
 { nombre: 'A', vendidos: 120 },
 { nombre: 'B', vendidos: 45 },
 { nombre: 'C', vendidos: 200 },
 { nombre: 'D', vendidos: 80 },
 { nombre: 'E', vendidos: 150 }
];

// Obtenemos el top 3 de productos más vendidos
const top3 = productos
    // Obtenemos el top 3 de productos más vendidos
    .sort((a, b)=> b.vendidos - a.vendidos)

    // Tomamos los primeros 3 productos
    .slice(0, 3)

    // Extraemos solo los nombres
    .map(p => p.nombre);

// Mostramos el resultado final
console.log(top3);