const express = require('express');
require('dotenv').config();

const mainRouter = require('./src/routes');

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(express.json());

// Rutas principales de la aplicación
app.use('/', mainRouter);

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});
