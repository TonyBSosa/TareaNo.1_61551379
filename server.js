const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let usuarios = [
  { id: 1, nombre: "Tony Sosa", email: "tony@example.com" },
  { id: 2, nombre: "Ana Lopez", email: "ana@example.com" }
];

app.get("/", (req, res) => {
  res.json({
    mensaje: "API de ejemplo para demostrar metodos HTTP",
    metodos: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]
  });
});

app.get("/usuarios", (req, res) => {
  res.json({
    metodo: "GET",
    descripcion: "Obtiene la lista de usuarios",
    datos: usuarios
  });
});

app.post("/usuarios", (req, res) => {
  const nuevoUsuario = {
    id: usuarios.length + 1,
    nombre: req.body.nombre,
    email: req.body.email
  };

  usuarios.push(nuevoUsuario);

  res.status(201).json({
    metodo: "POST",
    descripcion: "Crea un nuevo usuario",
    datos: nuevoUsuario
  });
});

app.put("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = usuarios.findIndex((usuario) => usuario.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  usuarios[index] = {
    id,
    nombre: req.body.nombre,
    email: req.body.email
  };

  res.json({
    metodo: "PUT",
    descripcion: "Reemplaza completamente un usuario",
    datos: usuarios[index]
  });
});

app.patch("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const usuario = usuarios.find((item) => item.id === id);

  if (!usuario) {
    return res.status(404).json({ mensaje: "Usuario no encontrado" });
  }

  usuario.nombre = req.body.nombre || usuario.nombre;
  usuario.email = req.body.email || usuario.email;

  res.json({
    metodo: "PATCH",
    descripcion: "Actualiza parcialmente un usuario",
    datos: usuario
  });
});

app.delete("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  usuarios = usuarios.filter((usuario) => usuario.id !== id);

  res.json({
    metodo: "DELETE",
    descripcion: "Elimina un usuario",
    idEliminado: id
  });
});

app.head("/usuarios", (req, res) => {
  res.status(200).end();
});

app.options("/usuarios", (req, res) => {
  res.set("Allow", "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS");
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
});
