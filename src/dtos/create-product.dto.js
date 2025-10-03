class CreateProductDto {
  constructor({ sku, nombre, descripcion, precio, stock }) {
    this.sku = sku;
    this.nombre = nombre;
    this.descripcion = descripcion;
    this.precio = precio;
    this.stock = stock;
  }
}

module.exports = CreateProductDto;
