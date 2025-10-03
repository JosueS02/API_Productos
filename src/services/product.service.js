const productRepository = require('../repositories/product.repository');
const CreateProductDto = require('../dtos/create-product.dto');

class ProductService {
  async getAllProducts() {
    return await productRepository.findAll();
  }

  async createProduct(productData) {
    const existingProduct = await productRepository.findBySku(productData.sku);
    if (existingProduct) {
      const error = new Error(`El SKU "${productData.sku}" ya existe.`);
      error.statusCode = 409; 
      throw error;
    }

    const productDto = new CreateProductDto(productData);
    return await productRepository.create(productDto);
  }
}

module.exports = new ProductService();
