const pool = require("../config/database");

async function obtenerTodos() {
  const [filas] = await pool.query(
    "SELECT id, nombre, precio_min, precio_max, supermercado_barato, veces_buscado FROM productos ORDER BY veces_buscado DESC",
  );
  return filas;
}

async function crear(datos) {
  const [resultado] = await pool.query(
    "INSERT INTO productos (nombre, precio_min, precio_max, supermercado_barato, veces_buscado) VALUES (?, ?, ?, ?, 0)",
    [datos.nombre, datos.precio_min, datos.precio_max, datos.supermercado_barato],
  );
  return resultado.insertId;
}

async function actualizar(id, datos) {
  const [resultado] = await pool.query(
    "UPDATE productos SET nombre = ?, precio_min = ?, precio_max = ?, supermercado_barato = ? WHERE id = ?",
    [datos.nombre, datos.precio_min, datos.precio_max, datos.supermercado_barato, id],
  );
  return resultado.affectedRows;
}

async function eliminar(id) {
  const [resultado] = await pool.query("DELETE FROM productos WHERE id = ?", [
    id,
  ]);
  return resultado.affectedRows;
}

module.exports = { obtenerTodos, crear, actualizar, eliminar };
