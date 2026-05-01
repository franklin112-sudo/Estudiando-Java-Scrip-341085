
const pedidos = [
  { id: 1, estado: 'pendiente' },
  { id: 2, estado: 'entregado' },
  { id: 3, estado: 'pendiente' },
  { id: 4, estado: 'cancelado' },
  { id: 5, estado: 'en_proceso' },
  { id: 6, estado: 'entregado' }
];

// Usamos reduce para contar cuántos hay de cada estado
const conteo = pedidos.reduce((acc, p) => ({
  ...acc,
  // Si no existe el estado, empieza en 0 y suma 1
  [p.estado]: (acc[p.estado] || 0) + 1
}), {});

console.log(conteo);