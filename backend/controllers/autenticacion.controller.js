const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { buscarPorUsuario } = require("../models/administrador.model");

async function iniciarSesion(req, res) {
  try {
    const { usuario, contrasena } = req.body;

    if (!usuario || !contrasena) {
      return res
        .status(400)
        .json({ mensaje: "Usuario y contrasena son requeridos" });
    }

    const administrador = await buscarPorUsuario(usuario);

    if (!administrador) {
      return res
        .status(401)
        .json({ mensaje: "Usuario o contrasena incorrectos" });
    }

    const coincide = await bcrypt.compare(
      contrasena,
      administrador.contrasena_hash,
    );

    if (!coincide) {
      return res
        .status(401)
        .json({ mensaje: "Usuario o contrasena incorrectos" });
    }

    const token = jwt.sign(
      { id: administrador.id, usuario: administrador.usuario },
      process.env.JWT_SECRETO,
      { expiresIn: process.env.JWT_EXPIRA || "1h" },
    );

    res.json({ token, usuario: administrador.usuario });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message });
  }
}

function obtenerPerfil(req, res) {
  res.json({ usuario: req.usuario });
}

module.exports = { iniciarSesion, obtenerPerfil };
