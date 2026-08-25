const express = require("express");
const router = express.Router();
const {
  iniciarSesion,
  obtenerPerfil,
} = require("../controllers/autenticacion.controller");
const verificarToken = require("../middlewares/verificarToken");

router.post("/login", iniciarSesion);
router.get("/perfil", verificarToken, obtenerPerfil);

module.exports = router;
