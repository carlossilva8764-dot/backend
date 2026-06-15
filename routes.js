// routes.js
// Definición de las rutas para el recurso "tareas".
// Aquí se implementan los 4 métodos CRUD: GET, POST, PUT y DELETE.

const express = require("express");
const router = express.Router();
const tasks = require("./data");

// ---------------------------------------------------------
// GET /api/tasks
// Lista todas las tareas
// ---------------------------------------------------------
router.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// ---------------------------------------------------------
// GET /api/tasks/:id
// Obtiene una tarea específica por su id
// ---------------------------------------------------------
router.get("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  res.status(200).json(task);
});

// ---------------------------------------------------------
// POST /api/tasks
// Crea una nueva tarea
// Campos obligatorios: titulo
// Validaciones:
//  - titulo debe existir
//  - completada (si viene) debe ser boolean
// ---------------------------------------------------------
router.post("/tasks", (req, res) => {
  const { titulo, descripcion, completada } = req.body;

  if (!titulo || typeof titulo !== "string") {
    return res
      .status(400)
      .json({ error: "El campo 'titulo' es obligatorio y debe ser un texto" });
  }

  if (completada !== undefined && typeof completada !== "boolean") {
    return res
      .status(400)
      .json({ error: "El campo 'completada' debe ser un valor booleano (true/false)" });
  }

  const newTask = {
    id: tasks.length + 1,
    titulo,
    descripcion: descripcion || "",
    completada: completada !== undefined ? completada : false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ---------------------------------------------------------
// PUT /api/tasks/:id
// Actualiza una tarea existente
// Solo se actualizan los campos enviados en el body
// ---------------------------------------------------------
router.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  const { titulo, descripcion, completada } = req.body;

  if (titulo !== undefined && typeof titulo !== "string") {
    return res.status(400).json({ error: "El campo 'titulo' debe ser un texto" });
  }

  if (completada !== undefined && typeof completada !== "boolean") {
    return res
      .status(400)
      .json({ error: "El campo 'completada' debe ser un valor booleano (true/false)" });
  }

  if (titulo !== undefined) task.titulo = titulo;
  if (descripcion !== undefined) task.descripcion = descripcion;
  if (completada !== undefined) task.completada = completada;

  res.status(200).json(task);
});

// ---------------------------------------------------------
// DELETE /api/tasks/:id
// Elimina una tarea por su id
// ---------------------------------------------------------
router.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  res.status(200).json({
    mensaje: "Tarea eliminada correctamente",
    tarea: deletedTask
  });
});

module.exports = router;
