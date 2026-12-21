const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const usuarioRoutes = require('./src/routes/usuarioRoutes');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/usuarios', usuarioRoutes);
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Usuarios funcionando correctamente.'
    });
});
const PORT = process.env.PORT || 3001;
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión con MongoDB Atlas exitosa.');

        app.listen(PORT, () => {
            console.log(`Microservicio Usuarios activo en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB Atlas:', error.message);
    });
