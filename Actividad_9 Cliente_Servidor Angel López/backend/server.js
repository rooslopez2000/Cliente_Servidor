
const express = require('express');
const app = express();
app.use(express.json());

let productos = [
  { id: 1, nombre: "Laptop", categoria: "Tecnología", cantidad: 10, precio: 800 },
  { id: 2, nombre: "Mouse", categoria: "Accesorios", cantidad: 50, precio: 15 }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.post('/api/productos', (req, res) => {
  const nuevo = { id: productos.length + 1, ...req.body };
  productos.push(nuevo);
  res.json(nuevo);
});

app.listen(3000, () => {
  console.log('Servidor Inventario ejecutándose en http://localhost:3000');
});
