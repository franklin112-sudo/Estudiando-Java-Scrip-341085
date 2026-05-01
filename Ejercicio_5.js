
const pedidoA = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }];
const pedidoB = [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 0 }];

// every devuelve true si TODOS cumplen la condición
const validarPedido = pedido =>
    pedido.every(p => p.cantidad > 0);

console.log(("pedidoA"),validarPedido(pedidoA));
console.log(("pedidoB"),validarPedido(pedidoB));