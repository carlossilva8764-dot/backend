// data.js
// Array de tareas que actúa como "base de datos" en memoria.
// Cada tarea tiene: id, titulo, descripcion y completada (true/false).

let tasks = [
  {
    id: 1,
    titulo: "Aprender Express.js",
    descripcion: "Revisar la documentación oficial y crear un servidor básico",
    completada: false
  },
  {
    id: 2,
    titulo: "Crear API RESTful",
    descripcion: "Implementar las operaciones CRUD para el recurso 'tareas'",
    completada: false
  },
  {
    id: 3,
    titulo: "Probar endpoints",
    descripcion: "Verificar GET, POST, PUT y DELETE con Postman",
    completada: true
  }
];

module.exports = tasks;
