
const catalogo = [
{ id: 1, nombre: 'Silla', precio: 150000 },
{ id: 2, nombre: 'Mesa', precio: 350000 }
];

const nuevoCatalogo = catalogo.map(p =>({...p,//COPIA EL PRODUCTO
    precioConIav: p.precio * 1.19//AGRRGA IVA
}))

console.log(nuevoCatalogo); 