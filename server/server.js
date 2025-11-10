import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

import pool, { testConnection } from "./db/connection.js";

import authRoutes from "./routes/auth.js";
import productosRoutes from "./routes/productos.js";
import pedidosRoutes from "./routes/pedidos.js";

dotenv.config();
const app = express();

// ✅ CORS compatible con CRA
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// ✅ Test BD
testConnection();

// ✅ Ruta absoluta
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ✅ Servir imágenes
app.use("/images", express.static(path.join(__dirname, "public/images")));

// ✅ Rutas API
app.use("/api/auth", authRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/pedidos", pedidosRoutes);

// ✅ Ruta prueba
app.get("/api/test", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT NOW() AS fecha");
    res.json({ ok: true, fecha: rows[0].fecha });
  } catch (error) {
    res.status(500).json({ ok: false, error });
  }
});

// ✅ Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Servidor backend corriendo en http://localhost:${PORT}`)
);
