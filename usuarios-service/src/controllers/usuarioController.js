
const Usuario = require('../models/Usuario');
const registrarUsuario = async (req, res) => {
    try {
        const { nombre, cedula, correo, telefono } = req.body;
        if (!nombre || !cedula || !correo || !telefono) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios.'
            });
        }
        const usuarioExistente = await Usuario.findOne({
            $or: [{ cedula }, { correo }]
        });

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'La cédula o el correo ya están registrados.'
            });
        }
        const nuevoUsuario = new Usuario({
            nombre,
            cedula,
            correo,
            telefono
        });

        await nuevoUsuario.save();

        return res.status(201).json({
            mensaje: 'Usuario registrado correctamente.',
            usuario: nuevoUsuario
        });

    } catch (error) {
        console.error('Error al registrar usuario:', error);

        return res.status(500).json({
            mensaje: 'Error interno al registrar el usuario.'
        });
    }
};
const consultarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find();

        return res.status(200).json(usuarios);

    } catch (error) {
        console.error('Error al consultar usuarios:', error);

        return res.status(500).json({
            mensaje: 'Error interno al consultar usuarios.'
        });
    }
};
module.exports = {
    registrarUsuario,
    consultarUsuarios
};
