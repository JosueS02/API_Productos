const productService = require('../services/product.service');

class ProductController {
  async getAll(req, res) {
    try {
      const productos = await productService.getAllProducts();
      res.status(200).json(productos);
    } catch (error) {
      console.error('Error al consultar productos:', error);
      res.status(500).json({ error: 'Error interno del servidor.' });
    }
  }

  async create(req, res) {
    try {
      const productData = req.body;
      const nuevoProducto = await productService.createProduct(productData);
      res.status(201).json(nuevoProducto);
    } catch (error) {
      console.error('Error al agregar el producto:', error);
      const statusCode = error.statusCode || 500;
      res.status(statusCode).json({ error: error.message });
    }
  }
}

module.exports = new ProductController();
