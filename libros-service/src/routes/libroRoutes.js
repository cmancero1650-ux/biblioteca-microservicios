
const express = require('express');
const router = express.Router();
const {
    registrarLibro,
    consultarLibrosDisponibles,
    consultarLibroPorId,
    actualizarDisponibilidad
} = require('../controllers/libroController');
router.post('/', registrarLibro);
router.get('/disponibles', consultarLibrosDisponibles);
router.get('/:id', consultarLibroPorId);
router.patch('/:id/disponibilidad', actualizarDisponibilidad);
module.exports = router;
