
const vendedores = [
  { nombre: 'Camila', totalVendido: 4500000 },
  { nombre: 'Andrés', totalVendido: 2800000 },
  { nombre: 'Sofía', totalVendido: 6200000 }
];

// Creamos un nuevo arreglo con la comisión
const conComision = vendedores.map(v => ({
  ...v,
  // 8% de comisión
  comision: v.totalVendido * 0.08
}));

// Sumamos todas las comisiones usando reduce
const totalComisiones = conComision.reduce((acc, v) => acc + v.comision, 0);

console.log(conComision);
console.log(totalComisiones);