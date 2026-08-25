require("dotenv").config();
const express = require("express");
const path = require("path");
const pool = require("./config/database");
const rutasAutenticacion = require("./routes/autenticacion.routes");
const rutasUsuarios = require("./routes/usuarios.routes");
const rutasProductos = require("./routes/productos.routes");

const app = express();
const PUERTO = process.env.PUERTO || 3000;

app.use(express.json());

app.get("/api/estado", async (req, res) => {
  try {
    const [filas] = await pool.query("SELECT 1 + 1 AS resultado");
    res.json({ estado: "ok", prueba: filas[0].resultado });
  } catch (error) {
    res.status(500).json({ estado: "error", mensaje: error.message });
  }
});

app.use("/api", rutasAutenticacion);
app.use("/api", rutasUsuarios);
app.use("/api", rutasProductos);

app.use("/login", express.static(path.join(__dirname, "../login")));
app.use("/dashboard", express.static(path.join(__dirname, "../dashboard")));

app.get("/", (req, res) => {
  res.redirect("/login/index.html");
});

app.listen(PUERTO, () => {
  console.log("Servidor backend de AhorraYa corriendo en el puerto " + PUERTO);
});
