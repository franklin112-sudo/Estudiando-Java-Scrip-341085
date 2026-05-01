// Creamos la clase Producto
class Producto {
  constructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  // Creamos la clase Producto
  hayStock() {
    return this.stock > 0;
  }

  // Resta cantidad sin permitir negativos
  vender(cantidad) {
    this.stock = Math.max(this.stock - cantidad, 0);
  }

  // Aplica descuento con límite máximo del 50%
  precioFinal(porcentaje) {
    const p = Math.min(porcentaje, 50);
    return this.precio * (1 - p / 100);
  }
}

// Probamos la clase
const p1 = new Producto("Laptop", 2000000, 5);

console.log(p1.hayStock());
p1.vender(3);
console.log(p1.stock);
console.log(p1.precioFinal(60));