// ✅ server/routes/usuarios.js
import express from "express";
import pool from "../db/connection.js";
import bcrypt from "bcryptjs";

const router = express.Router();

/* ======================================
   ✅ OBTENER TODOS LOS USUARIOS
   (Admin y Supervisor)
====================================== */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, nombre, email, rol FROM usuarios ORDER BY id DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error al obtener usuarios:", err);
    res.status(500).json({ message: "Error al obtener usuarios" });
  }
});

/* ======================================
   ✅ CREAR USUARIO DESDE ADMIN PANEL
====================================== */
router.post("/", async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    // ¿Email ya registrado?
    const [existe] = await pool.query(
      "SELECT id FROM usuarios WHERE email = ?",
      [email]
    );

    if (existe.length > 0) {
      return res.status(409).json({ message: "El email ya está registrado" });
    }

    // Encriptar contraseña
    const hashed = await bcrypt.hash(password, 10);

    // Guardar en BD
    await pool.query(
      "INSERT INTO usuarios (nombre, email, password, rol) VALUES (?, ?, ?, ?)",
      [nombre, email, hashed, rol || "usuario"]
    );

    res.json({ message: "✅ Usuario creado correctamente" });
  } catch (err) {
    console.error("Error al crear usuario:", err);
    res.status(500).json({ message: "Error al crear usuario" });
  }
});

/* ======================================
   ✅ ELIMINAR USUARIO
====================================== */
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM usuarios WHERE id = ?", [req.params.id]);
    res.json({ message: "✅ Usuario eliminado correctamente" });
  } catch (err) {
    console.error("Error al eliminar usuario:", err);
    res.status(500).json({ message: "Error al eliminar usuario" });
  }
});

export default router;
