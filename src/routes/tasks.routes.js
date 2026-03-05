const { Router } = require('express');
const router = Router();

router.get('/', (req, res) => {
  res.send('Listado de tareas');
});

router.post('/', (req, res) => {
  res.send('Crear una tarea');
});

router.put('/', (req, res) => {
  res.send('Actualizar una tarea');
});

router.delete('/', (req, res) => {
  res.send('Eliminar una tarea');
});

module.exports = router;