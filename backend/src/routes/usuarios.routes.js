const { Router } = require('express');
const { crearUsuario, listarUsuarios } = require('../controllers/usuarios.controller');

const router = Router();

router.post('/', crearUsuario);
router.get('/', listarUsuarios);

module.exports = router;
