// index.js
// Servidor principal de la API.
// Aquí se configura Express, los middlewares y se montan las rutas.

const express = require("express");
const taskRoutes = require("./routes");

const app = express();
const PORT = 3000;

// Middleware para poder leer JSON en el body de las peticiones
app.use(express.json());

// Todas las rutas de tareas quedan bajo el prefijo /api
app.use("/api", taskRoutes);

// Ruta raíz de prueba
app.get("/", (req, res) => {
  res.status(200).json({ mensaje: "API de Tareas funcionando correctamente" });
});

// Middleware para manejar rutas que no existen (404)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
