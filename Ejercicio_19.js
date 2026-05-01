// Función para aplicar descuento con límites
const aplicarDescuento = (precio, porcentaje) => {
  // Math.max evita valores menores a 0
  // Math.min evita valores mayores a 50
  const p = Math.min(Math.max(porcentaje, 0), 50);

  // Aplicamos el descuento
  return precio * (1 - p / 100);
};

console.log(aplicarDescuento(100000, 20)) // 80000
console.log(aplicarDescuento(100000, 80)) // 50000 (se topa en 50)
console.log(aplicarDescuento(100000, -5)) // 100000 (se topa en 0)