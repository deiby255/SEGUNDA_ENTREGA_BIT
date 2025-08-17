const Usuario = require('../models/Usuario');

// POST /api/v1/usuarios
async function crearUsuario(req, res, next) {
  try {
    const { nombre, correo, contraseña, rol } = req.body;
    const existe = await Usuario.findOne({ correo });
    if (existe) return res.status(409).json({ message: 'El correo ya está registrado' });

    const nuevo = await Usuario.create({ nombre, correo, contraseña, rol });
    res.status(201).json(nuevo);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/usuarios
async function listarUsuarios(req, res, next) {
  try {
    const usuarios = await Usuario.find().select('-contraseña');
    res.json(usuarios);
  } catch (err) {
    next(err);
  }
}

module.exports = { crearUsuario, listarUsuarios };
