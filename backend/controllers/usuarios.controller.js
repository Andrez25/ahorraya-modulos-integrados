const { obtenerTodos } = require("../models/usuario.model");

async function listarUsuarios(req, res) {
  try {
    const usuarios = await obtenerTodos();
    res.json(usuarios);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message });
  }
}

module.exports = { listarUsuarios };
