const { Router } = require('express');
const usuariosRoutes = require('./usuarios.routes');

const router = Router();

router.get('/health', (req, res) => {
  res.json({ ok: true, service: 'api', timestamp: new Date().toISOString() });
});

router.use('/usuarios', usuariosRoutes);

module.exports = router;
