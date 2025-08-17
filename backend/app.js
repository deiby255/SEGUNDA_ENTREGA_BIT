// aqui se carga variables de entorno desde backend/.env
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const { connectDB } = require('./src/config/db');
const apiRoutes = require('./src/routes');
const { errorHandler } = require('./src/middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// mostrar dónde estamos y si se leyó MONGODB_URI
console.log('DEBUG __dirname:', __dirname);
console.log('DEBUG MONGODB_URI:', process.env.MONGODB_URI ? 'OK' : 'UNDEFINED');

// Conexión a Mongo
connectDB(process.env.MONGODB_URI);

// Ruta raíz de verificación
app.get('/', (req, res) => {
  res.send('API BIT se encuentra funcionando correctamente');
});

// Rutas API v1
app.use('/api/v1', apiRoutes);

// Manejador de errores (siempre al final)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
