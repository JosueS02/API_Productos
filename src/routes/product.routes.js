const { Router } = require('express');
const productController = require('../controllers/product.controller');

const router = Router();

router.get('/productos', productController.getAll);
router.post('/productos', productController.create);

module.exports = router;
