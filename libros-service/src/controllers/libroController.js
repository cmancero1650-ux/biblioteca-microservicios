
const Libro = require('../models/Libro');

const registrarLibro = async (req, res) => {
    try {
        const { titulo, autor, isbn, categoria } = req.body;

                if (!titulo || !autor || !isbn || !categoria) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios.'
            });
        }

                const libroExistente = await Libro.findOne({ isbn });

        if (libroExistente) {
            return res.status(409).json({
                mensaje: 'Ya existe un libro registrado con ese ISBN.'
            });
        }

           const nuevoLibro = new Libro({
            titulo,
            autor,
            isbn,
            categoria
        });

        await nuevoLibro.save();

        return res.status(201).json({
            mensaje: 'Libro registrado correctamente.',
            libro: nuevoLibro
        });

    } catch (error) {
        console.error('Error al registrar libro:', error.message);

        if (error.code === 11000) {
            return res.status(409).json({
                mensaje: 'Ya existe un libro registrado con ese ISBN.'
            });
        }

        return res.status(500).json({
            mensaje: 'Error interno al registrar el libro.'
        });
    }
};

const consultarLibrosDisponibles = async (req, res) => {
    try {
        const libros = await Libro.find({ disponible: true });

        return res.status(200).json(libros);

    } catch (error) {
        console.error('Error al consultar libros:', error.message);

        return res.status(500).json({
            mensaje: 'Error interno al consultar los libros.'
        });
    }
};

const consultarLibroPorId = async (req, res) => {
    try {
        const libro = await Libro.findById(req.params.id);

        if (!libro) {
            return res.status(404).json({
                mensaje: 'Libro no encontrado.'
            });
        }

        return res.status(200).json(libro);

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                mensaje: 'El identificador del libro no es válido.'
            });
        }

        console.error('Error al consultar libro:', error.message);

        return res.status(500).json({
            mensaje: 'Error interno al consultar el libro.'
        });
    }
};

const actualizarDisponibilidad = async (req, res) => {
    try {
        const { disponible } = req.body;

             if (typeof disponible !== 'boolean') {
            return res.status(400).json({
                mensaje: 'El campo disponible debe ser true o false.'
            });
        }

        let libro;

        if (disponible === false) {

                       libro = await Libro.findOneAndUpdate(
                {
                    _id: req.params.id,
                    disponible: true
                },
                { disponible: false },
                { new: true, runValidators: true }
            );

            if (!libro) {
                const existe = await Libro.exists({
                    _id: req.params.id
                });

                if (!existe) {
                    return res.status(404).json({
                        mensaje: 'Libro no encontrado.'
                    });
                }

                return res.status(409).json({
                    mensaje: 'El libro ya no está disponible.'
                });
            }

        } else {

                        libro = await Libro.findByIdAndUpdate(
                req.params.id,
                { disponible: true },
                { new: true, runValidators: true }
            );

            if (!libro) {
                return res.status(404).json({
                    mensaje: 'Libro no encontrado.'
                });
            }
        }

        return res.status(200).json({
            mensaje: 'Disponibilidad actualizada correctamente.',
            libro
        });

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                mensaje: 'El identificador del libro no es válido.'
            });
        }

        console.error('Error al actualizar disponibilidad:', error.message);

        return res.status(500).json({
            mensaje: 'Error interno al actualizar la disponibilidad.'
        });
    }
};

module.exports = {
    registrarLibro,
    consultarLibrosDisponibles,
    consultarLibroPorId,
    actualizarDisponibilidad
};
