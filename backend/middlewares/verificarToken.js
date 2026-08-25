const jwt = require("jsonwebtoken");

function verificarToken(req, res, next) {
  const encabezado = req.headers["authorization"];

  if (!encabezado || !encabezado.startsWith("Bearer ")) {
    return res.status(401).json({ mensaje: "Token no proporcionado" });
  }

  const token = encabezado.split(" ")[1];

  try {
    const datos = jwt.verify(token, process.env.JWT_SECRETO);
    req.usuario = datos;
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: "Token invalido o expirado" });
  }
}

module.exports = verificarToken;
