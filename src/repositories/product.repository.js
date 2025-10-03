const pool = require('../config/db');

class ProductRepository {
  async findAll() {
    const consulta = 'SELECT * FROM productos ORDER BY id ASC';
    const { rows } = await pool.query(consulta);
    return rows;
  }

  async findBySku(sku) {
    const consulta = 'SELECT * FROM productos WHERE sku = $1';
    const { rows } = await pool.query(consulta, [sku]);
    return rows[0];
  }

  async create(createProductDto) {
    const { sku, nombre, descripcion, precio, stock } = createProductDto;
    const consulta = `
      INSERT INTO productos(sku, nombre, descripcion, precio, stock) 
      VALUES($1, $2, $3, $4, $5) 
      RETURNING *`;
    const valores = [sku, nombre, descripcion, precio, stock];
    const { rows } = await pool.query(consulta, valores);
    return rows[0];
  }
}
module.exports = new ProductRepository();
