# To-Do API — Express.js

API RESTful básica para gestionar una lista de **tareas** (to-do list), construida con **Node.js** y **Express**. Permite realizar operaciones **CRUD** (Crear, Leer, Actualizar y Eliminar) sobre un conjunto de datos almacenado en un archivo externo (`data.js`), sin base de datos ni autenticación.

## ¿Qué hace la API?

Cada tarea tiene la siguiente estructura:

```json
{
  "id": 1,
  "titulo": "Aprender Express.js",
  "descripcion": "Revisar la documentación oficial",
  "completada": false
}
```

La API permite:

- Listar todas las tareas o una en particular.
- Crear nuevas tareas.
- Actualizar tareas existentes (parcial o totalmente).
- Eliminar tareas.
- Validar campos obligatorios y tipos de datos.
- Devolver errores con códigos HTTP adecuados (`400`, `404`, `200`, `201`).

## Estructura del proyecto

```
todo-api/
├── index.js       # Servidor principal (configuración de Express)
├── routes.js      # Definición de las rutas y lógica CRUD
├── data.js        # Array de tareas (datos en memoria)
├── package.json   # Dependencias y scripts
└── README.md
```

## Instalación y ejecución

1. Clonar el repositorio y entrar a la carpeta del proyecto:

   ```bash
   git clone <url-del-repositorio>
   cd todo-api
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Ejecutar el servidor:

   ```bash
   npm start
   ```

   El servidor quedará disponible en:

   ```
   http://localhost:3000
   ```

## Endpoints disponibles

| Método | Endpoint           | Descripción                       |
|--------|--------------------|------------------------------------|
| GET    | `/api/tasks`       | Lista todas las tareas             |
| GET    | `/api/tasks/:id`   | Obtiene una tarea por su id        |
| POST   | `/api/tasks`       | Crea una nueva tarea               |
| PUT    | `/api/tasks/:id`   | Actualiza una tarea existente      |
| DELETE | `/api/tasks/:id`   | Elimina una tarea                  |

## Ejemplos de pruebas

### 1. GET → Listar todas las tareas

**Petición (curl):**

```bash
curl http://localhost:3000/api/tasks
```

**Respuesta JSON:**

```json
[
  {
    "id": 1,
    "titulo": "Aprender Express.js",
    "descripcion": "Revisar la documentación oficial y crear un servidor básico",
    "completada": false
  },
  {
    "id": 2,
    "titulo": "Crear API RESTful",
    "descripcion": "Implementar las operaciones CRUD para el recurso 'tareas'",
    "completada": false
  }
]
```

### 2. POST → Crear un nuevo registro

**Petición (curl) con todos los campos obligatorios:**

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Repasar middlewares","descripcion":"Ver como funciona express.json()","completada":false}'
```

**Respuesta JSON (código 201):**

```json
{
  "id": 4,
  "titulo": "Repasar middlewares",
  "descripcion": "Ver como funciona express.json()",
  "completada": false
}
```

**Ejemplo de error (falta el campo "titulo", código 400):**

```bash
curl -i -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"descripcion":"sin titulo"}'
```

```json
{
  "error": "El campo 'titulo' es obligatorio y debe ser un texto"
}
```

### 3. PUT → Actualizar un registro existente

**Petición (curl) con ID y los campos a modificar:**

```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completada":true}'
```

**Respuesta JSON:**

```json
{
  "id": 1,
  "titulo": "Aprender Express.js",
  "descripcion": "Revisar la documentación oficial y crear un servidor básico",
  "completada": true
}
```

**Ejemplo de error (id inexistente, código 404):**

```bash
curl -i http://localhost:3000/api/tasks/999
```

```json
{
  "error": "Tarea no encontrada"
}
```

### 4. DELETE → Eliminar un registro

**Petición (curl) con ID del registro a eliminar:**

```bash
curl -X DELETE http://localhost:3000/api/tasks/2
```

**Respuesta JSON:**

```json
{
  "mensaje": "Tarea eliminada correctamente",
  "tarea": {
    "id": 2,
    "titulo": "Crear API RESTful",
    "descripcion": "Implementar las operaciones CRUD para el recurso 'tareas'",
    "completada": false
  }
}
```
## Manejo de errores

| Código | Significado                                  |
|--------|-----------------------------------------------|
| 200    | Operación exitosa (GET, PUT, DELETE)           |
| 201    | Recurso creado correctamente (POST)            |
| 400    | Datos inválidos o campos obligatorios faltantes|
| 404    | Recurso no encontrado                          |

## Decisiones de diseño

- Se separó el proyecto en `index.js` (configuración del servidor) y `routes.js` (rutas y lógica de negocio) para mantener el código ordenado, sin necesidad de modularización avanzada (controladores/modelos).
- Los datos se almacenan en `data.js` como un array de objetos en memoria, simulando una base de datos simple.
- El `id` de cada nueva tarea se genera como `tasks.length + 1`.
- Las validaciones verifican tanto la **presencia** de campos obligatorios (`titulo`) como su **tipo de dato** (`completada` debe ser boolean).
- Todas las respuestas (éxito y error) se devuelven en formato **JSON**.
