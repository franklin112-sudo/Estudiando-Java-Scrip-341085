
const clientes = [
  { nombre: 'Ana', correo: 'ana@mail.com' },
  { nombre: 'Luis', correo: 'luis@mail.com' }
];

// Función que busca un cliente por correo
const buscarCliente = (lista, correo) =>
  // find devuelve el cliente si lo encuentra
  // || sirve como "si no existe"
  lista.find(c => c.correo === correo) || "Cliente no encontrado";


console.log(buscarCliente(clientes, "ana@mail.com"));
console.log(buscarCliente(clientes, "no@mail.com"));