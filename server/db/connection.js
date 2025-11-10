// ✅ server/db/connection.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "farmacia_unificada",
  port: 3306,
});

// ✅ Probar conexión (para debug)
export const testConnection = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Conexión correcta a MySQL");
  } catch (err) {
    console.error("❌ Error en la conexión a MySQL:", err);
  }
};

export default pool;





