
const express = require('express');
const router = express.Router();

const {
    registrarPrestamo,
    consultarPrestamos,
    devolverPrestamo
} = require('../controllers/prestamoController');
router.post('/', registrarPrestamo);

router.get('/', consultarPrestamos);

router.patch('/:id/devolver', devolverPrestamo);

module.exports = router;
