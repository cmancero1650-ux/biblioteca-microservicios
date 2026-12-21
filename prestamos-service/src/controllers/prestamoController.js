
const Prestamo = require('../models/Prestamo');
const axios = require('axios');

const USUARIOS_URL = 'http://localhost:3001/api/usuarios';
const LIBROS_URL = 'http://localhost:3002/api/libros';
const registrarPrestamo = async (req, res) => {
    let libroReservado = false;
    let libroIdParaRevertir = null;

    try {
        const { usuarioId, libroId, fechaDevolucion } = req.body;

        if (!usuarioId || !libroId || !fechaDevolucion) {
            return res.status(400).json({
                mensaje: 'Debe proporcionar el usuario, el libro y la fecha de devolución.'
            });
        }

        const fecha = new Date(fechaDevolucion);

        if (isNaN(fecha.getTime()) || fecha <= new Date()) {
            return res.status(400).json({
                mensaje: 'La fecha de devolución debe ser válida y futura.'
            });
        }

        const respuestaUsuarios = await axios.get(USUARIOS_URL);

        const usuarioExiste = respuestaUsuarios.data.some(
            usuario => usuario._id === usuarioId
        );

        if (!usuarioExiste) {
            return res.status(404).json({
                mensaje: 'El usuario no existe.'
            });
        }

        const respuestaLibro = await axios.get(
            `${LIBROS_URL}/${libroId}`
        );

        const libro = respuestaLibro.data;

        if (!libro.disponible) {
            return res.status(409).json({
                mensaje: 'El libro no está disponible para préstamo.'
            });
        }

        await axios.patch(
            `${LIBROS_URL}/${libroId}/disponibilidad`,
            { disponible: false }
        );

        libroReservado = true;
        libroIdParaRevertir = libroId;

        const nuevoPrestamo = new Prestamo({
            usuarioId,
            libroId,
            fechaDevolucion: fecha
        });

        await nuevoPrestamo.save();

        return res.status(201).json({
            mensaje: 'Préstamo registrado correctamente. El libro ahora no está disponible.',
            prestamo: nuevoPrestamo
        });

    } catch (error) {
        console.error('Error al registrar préstamo:', error.message);

        if (libroReservado && libroIdParaRevertir) {
            try {
                await axios.patch(
                    `${LIBROS_URL}/${libroIdParaRevertir}/disponibilidad`,
                    { disponible: true }
                );
            } catch (errorReversion) {
                console.error(
                    'No se pudo restaurar la disponibilidad del libro:',
                    errorReversion.message
                );
            }
        }

        if (error.response) {
            return res.status(error.response.status).json({
                mensaje: error.response.data?.mensaje ||
                    'Error al comunicarse con otro microservicio.'
            });
        }

        return res.status(500).json({
            mensaje: 'Error interno al registrar el préstamo.'
        });
    }
};

const consultarPrestamos = async (req, res) => {
    try {
        const prestamos = await Prestamo.find().sort({ createdAt: -1 });

        return res.status(200).json(prestamos);

    } catch (error) {
        console.error('Error al consultar préstamos:', error.message);

        return res.status(500).json({
            mensaje: 'Error al consultar el historial de préstamos.'
        });
    }
};


const devolverPrestamo = async (req, res) => {
    let libroDevuelto = false;
    let libroIdParaRevertir = null;

    try {
        const prestamo = await Prestamo.findById(req.params.id);

        if (!prestamo) {
            return res.status(404).json({
                mensaje: 'El préstamo no existe.'
            });
        }

        if (prestamo.estado === 'Devuelto') {
            return res.status(409).json({
                mensaje: 'Este préstamo ya fue devuelto.'
            });
        }

        await axios.patch(
            `${LIBROS_URL}/${prestamo.libroId}/disponibilidad`,
            { disponible: true }
        );

        libroDevuelto = true;
        libroIdParaRevertir = prestamo.libroId;

        prestamo.estado = 'Devuelto';
        await prestamo.save();

        return res.status(200).json({
            mensaje: 'Libro devuelto correctamente. Ahora está disponible.',
            prestamo
        });

    } catch (error) {
        console.error('Error al devolver el libro:', error.message);


        if (libroDevuelto && libroIdParaRevertir) {
            try {
                await axios.patch(
                    `${LIBROS_URL}/${libroIdParaRevertir}/disponibilidad`,
                    { disponible: false }
                );
            } catch (errorReversion) {
                console.error(
                    'No se pudo revertir la disponibilidad del libro:',
                    errorReversion.message
                );
            }
        }

        if (error.response) {
            return res.status(error.response.status).json({
                mensaje: error.response.data?.mensaje ||
                    'Error al comunicarse con el microservicio de Libros.'
            });
        }

        return res.status(500).json({
            mensaje: 'Error interno al procesar la devolución.'
        });
    }
};

module.exports = {
    registrarPrestamo,
    consultarPrestamos,
    devolverPrestamo
};
