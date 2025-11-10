import express from "express";
import pool from "../db/connection.js";

const router = express.Router();

/* ===============================
   ✅ OBTENER TODOS LOS PRODUCTOS
================================= */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos ORDER BY id DESC");

    const productosConImagenURL = rows.map((producto) => ({
      ...producto,
      imagen: producto.imagen
        ? `http://localhost:5000/images/${producto.imagen}`
        : null,
    }));

    res.json(productosConImagenURL);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al obtener productos" });
  }
});

/* ===============================
   ✅ CREAR PRODUCTO
================================= */
router.post("/", async (req, res) => {
  const { nombre, descripcion, precio, imagen, stock, categoria } = req.body;

  if (!nombre || !precio) {
    return res.status(400).json({ message: "Nombre y precio son obligatorios" });
  }

  try {
    await pool.query(
      "INSERT INTO productos (nombre, descripcion, precio, imagen, stock, categoria) VALUES (?, ?, ?, ?, ?, ?)",
      [
        nombre,
        descripcion || "",
        precio,
        imagen || "",
        stock || 0,
        categoria || "General",
      ]
    );

    res.json({ message: "✅ Producto agregado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al agregar producto" });
  }
});

/* ===============================
   ✅ ELIMINAR PRODUCTO
================================= */
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM productos WHERE id = ?", [req.params.id]);
    res.json({ message: "✅ Producto eliminado" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al eliminar producto" });
  }
});

export default router;
