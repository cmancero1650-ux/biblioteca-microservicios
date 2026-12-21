
const express = require('express');
const router = express.Router();
const {
    registrarUsuario,
    consultarUsuarios
} = require('../controllers/usuarioController');
router.post('/', registrarUsuario);
router.get('/', consultarUsuarios);
module.exports = router;
