const express = require("express");
const router = express.Router();
const { listarUsuarios } = require("../controllers/usuarios.controller");
const verificarToken = require("../middlewares/verificarToken");

router.get("/usuarios", verificarToken, listarUsuarios);

module.exports = router;
