require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("./config/database");

async function crearAdmin() {
  const usuario = process.env.ADMIN_USUARIO || "admin";
  const contrasena = process.env.ADMIN_CONTRASENA || "ahorraya2026";
  const hash = await bcrypt.hash(contrasena, 10);

  try {
    await pool.query(
      "INSERT INTO administradores (usuario, contrasena_hash) VALUES (?, ?)",
      [usuario, hash],
    );
    console.log("Administrador creado: " + usuario);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      console.log("Ese administrador ya existe.");
    } else {
      console.error("Error al crear administrador:", error.message);
    }
  } finally {
    pool.end();
  }
}

crearAdmin();
