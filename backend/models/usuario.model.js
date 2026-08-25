const pool = require("../config/database");

async function obtenerTodos() {
  const [filas] = await pool.query(
    "SELECT id, nombre, ciudad, fecha_registro, busquedas, estado FROM usuarios ORDER BY fecha_registro DESC",
  );
  return filas;
}

module.exports = { obtenerTodos };
