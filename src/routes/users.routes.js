const { Router } = require('express');
const router = Router();

router.get('/', (req, res) => {
  res.send('Listado de usuarios');
});

router.post('/', (req, res) => {
  res.send('Crear un usuario');
});

router.put('/', (req, res) => {
  res.send('Actualizar un usuario');
});

router.delete('/', (req, res) => {
  res.send('Eliminar un usuario');
});

module.exports = router;