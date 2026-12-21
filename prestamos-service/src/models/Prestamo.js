
const mongoose = require('mongoose');

const prestamoSchema = new mongoose.Schema({

    usuarioId: {
        type: String,
        required: true
    },

    libroId: {
        type: String,
        required: true
    },

    fechaPrestamo: {
        type: Date,
        default: Date.now
    },

    fechaDevolucion: {
        type: Date,
        required: true
    },

    estado: {
        type: String,
        enum: ['Prestado', 'Devuelto'],
        default: 'Prestado'
    }

}, { timestamps: true });

module.exports = mongoose.model('Prestamo', prestamoSchema);
