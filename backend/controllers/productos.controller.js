const {
  obtenerTodos,
  crear,
  actualizar,
  eliminar,
} = require("../models/producto.model");

async function listarProductos(req, res) {
  try {
    const productos = await obtenerTodos();
    res.json(productos);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message });
  }
}

async function crearProducto(req, res) {
  try {
    const { nombre, precio_min, precio_max, supermercado_barato } = req.body;

    if (!nombre || precio_min == null || precio_max == null || !supermercado_barato) {
      return res.status(400).json({ mensaje: "Faltan datos del producto" });
    }

    const id = await crear(req.body);
    res.status(201).json({ id, mensaje: "Producto creado" });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message });
  }
}

async function actualizarProducto(req, res) {
  try {
    const { id } = req.params;
    const filasActualizadas = await actualizar(id, req.body);

    if (filasActualizadas === 0) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    res.json({ mensaje: "Producto actualizado" });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message });
  }
}

async function eliminarProducto(req, res) {
  try {
    const { id } = req.params;
    const filasEliminadas = await eliminar(id);

    if (filasEliminadas === 0) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }

    res.json({ mensaje: "Producto eliminado" });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message });
  }
}

module.exports = {
  listarProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
};
