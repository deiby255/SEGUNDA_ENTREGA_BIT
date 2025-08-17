const { Schema, model } = require('mongoose');

const usuarioSchema = new Schema(
  {
    nombre: { type: String, required: true, trim: true },
    correo: { type: String, required: true, unique: true, lowercase: true, trim: true },
    contraseña: { type: String, required: true }, 
    rol: { type: String, enum: ['admin', 'usuario'], default: 'usuario', required: true }
  },
  { timestamps: true }
);

module.exports = model('Usuario', usuarioSchema);
