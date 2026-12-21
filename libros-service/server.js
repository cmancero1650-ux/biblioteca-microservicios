
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const libroRoutes = require('./src/routes/libroRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/libros', libroRoutes);

app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Libros funcionando correctamente.'
    });
});

const PORT = process.env.PORT || 3002;

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión con MongoDB Atlas exitosa.');

        app.listen(PORT, () => {
            console.log(`Microservicio Libros activo en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB Atlas:', error.message);
    });
