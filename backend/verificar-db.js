require("dotenv").config();
const pool = require("./config/database");

async function verificar() {
  try {
    const [tablas] = await pool.query("SHOW TABLES");
    console.log("Tablas encontradas:", tablas);

    const [conteo] = await pool.query("SELECT COUNT(*) AS total FROM usuarios");
    console.log("Filas en usuarios:", conteo[0].total);
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    pool.end();
  }
}

verificar();
