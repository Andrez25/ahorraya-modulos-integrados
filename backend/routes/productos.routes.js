const express = require("express");
const router = express.Router();
const {
  listarProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto,
} = require("../controllers/productos.controller");
const verificarToken = require("../middlewares/verificarToken");

router.get("/productos", verificarToken, listarProductos);
router.post("/productos", verificarToken, crearProducto);
router.put("/productos/:id", verificarToken, actualizarProducto);
router.delete("/productos/:id", verificarToken, eliminarProducto);

module.exports = router;
