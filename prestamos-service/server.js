
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const prestamoRoutes = require('./src/routes/prestamoRoutes');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/prestamos', prestamoRoutes);
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Microservicio de Préstamos funcionando correctamente.'
    });
});
const PORT = process.env.PORT || 3003;
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión con MongoDB Atlas exitosa.');

        app.listen(PORT, () => {
            console.log(`Microservicio Préstamos activo en el puerto ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB Atlas:', error.message);
    });
