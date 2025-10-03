// --- 1. Importación de Módulos ---
const express = require('express');
const { Pool } = require('pg'); // Importamos el cliente de PostgreSQL

// Carga las variables de entorno del archivo .env
require('dotenv').config();

// --- 2. Configuración Inicial ---
const app = express();
const PORT = process.env.PORT || 8080;

// Middleware para que Express pueda entender peticiones con cuerpo en formato JSON
app.use(express.json());

// --- 3. Configuración de la Conexión a PostgreSQL ---
// 'Pool' es recomendado porque gestiona un conjunto de conexiones de clientes
// de forma eficiente, reutilizándolas en lugar de abrir y cerrar una por cada consulta.
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// --- 4. Definición de los Endpoints (Rutas) ---

// Endpoint 1: Prueba de funcionamiento
app.get('/ping', (req, res) => {
  res.json({ mensaje: 'pong!' });
});

// Endpoint 2: Consultar todos los productos
app.get('/productos', async (req, res) => {
  try {
    const consulta = 'SELECT * FROM productos ORDER BY id ASC';
    const resultado = await pool.query(consulta);
    // Devolvemos el array de filas encontradas
    res.status(200).json(resultado.rows);
  } catch (error) {
    console.error('Error al consultar productos:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// Endpoint 3: Agregar un nuevo producto
app.post('/productos', async (req, res) => {
  // Extraemos los datos del cuerpo de la petición
  const { sku, nombre, descripcion, precio, stock } = req.body;

  // Validación básica
  if (!sku || !nombre || !precio || stock === undefined) {
    return res.status(400).json({ error: 'Faltan datos requeridos (sku, nombre, precio, stock).' });
  }

  try {
    // Primero, verificamos si el SKU ya existe para evitar errores de la base de datos
    const checkSkuQuery = 'SELECT * FROM productos WHERE sku = $1';
    const skuExistente = await pool.query(checkSkuQuery, [sku]);

    if (skuExistente.rows.length > 0) {
      return res.status(409).json({ error: `El SKU "${sku}" ya existe.` }); // 409 Conflict
    }

    // Usamos una consulta parametrizada para prevenir inyección SQL.
    // Los valores se pasan en un array separado, y pg se encarga de escaparlos de forma segura.
    const consulta = `
      INSERT INTO productos(sku, nombre, descripcion, precio, stock) 
      VALUES($1, $2, $3, $4, $5) 
      RETURNING *`; // 'RETURNING *' hace que la consulta devuelva la fila recién insertada.

    const valores = [sku, nombre, descripcion, precio, stock];

    const resultado = await pool.query(consulta, valores);

    // Devolvemos el producto recién creado con el status 201 (Created)
    res.status(201).json(resultado.rows[0]);
  } catch (error) {
    console.error('Error al agregar el producto:', error);
    res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// --- 5. Iniciar el Servidor ---
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});
