const { Router } = require('express');
const productRoutes = require('./product.routes');

const router = Router();

router.get('/ping', (req, res) => {
  res.json({ mensaje: 'pong!' });
});

router.use(productRoutes);

module.exports = router;
