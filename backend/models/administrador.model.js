const pool = require("../config/database");

async function buscarPorUsuario(usuario) {
  const [filas] = await pool.query(
    "SELECT * FROM administradores WHERE usuario = ?",
    [usuario],
  );
  return filas[0];
}

module.exports = { buscarPorUsuario };
