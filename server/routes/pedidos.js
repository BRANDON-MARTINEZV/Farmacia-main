// ✅ server/routes/pedidos.js
import express from "express";
import pool from "../db/connection.js";

const router = express.Router();

/* ============================================
   ✅ Obtener TODOS los pedidos (Admin/Supervisor)
=============================================== */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM pedidos ORDER BY fecha DESC");
    res.json(rows);
  } catch (err) {
    console.error("Error al obtener pedidos:", err);
    res.status(500).json({ message: "Error al obtener pedidos" });
  }
});

/* ============================================
   ✅ Obtener pedido por ID + sus detalles
=============================================== */
router.get("/:id", async (req, res) => {
  try {
    const [pedido] = await pool.query(
      "SELECT * FROM pedidos WHERE id = ?",
      [req.params.id]
    );

    if (pedido.length === 0) {
      return res.status(404).json({ message: "Pedido no encontrado" });
    }

    const [detalles] = await pool.query(
      "SELECT * FROM detalle_pedidos WHERE pedido_id = ?",
      [req.params.id]
    );

    res.json({ ...pedido[0], detalles });
  } catch (err) {
    console.error("Error al obtener pedido:", err);
    res.status(500).json({ message: "Error al obtener pedido" });
  }
});

/* ============================================
   ✅ Crear pedido (desde React + PayPal)
=============================================== */
router.post("/", async (req, res) => {
  try {
    const { nombre_cliente, email_cliente, total, productos } = req.body;

    // Guardar pedido principal
    const [result] = await pool.query(
      "INSERT INTO pedidos (nombre_cliente, email_cliente, total, estado) VALUES (?, ?, ?, 'pendiente')",
      [nombre_cliente, email_cliente, total]
    );

    const pedidoId = result.insertId;

    // Guardar detalles
    for (const item of productos) {
      await pool.query(
        "INSERT INTO detalle_pedidos (pedido_id, nombre_producto, cantidad, precio) VALUES (?, ?, ?, ?)",
        [
          pedidoId,
          item.nombre,
          item.cantidad,
          item.precio
        ]
      );
    }

    res.json({ message: "✅ Pedido creado correctamente", pedidoId });

  } catch (err) {
    console.error("Error al crear pedido:", err);
    res.status(500).json({ message: "Error al crear pedido" });
  }
});

/* ============================================
   ✅ Actualizar ESTADO del pedido (Admin/Supervisor)
=============================================== */
router.put("/:id/estado", async (req, res) => {
  try {
    const { estado } = req.body;

    await pool.query(
      "UPDATE pedidos SET estado = ? WHERE id = ?",
      [estado, req.params.id]
    );

    res.json({ message: "✅ Estado actualizado correctamente" });

  } catch (err) {
    console.error("Error al actualizar estado:", err);
    res.status(500).json({ message: "Error al actualizar estado" });
  }
});

/* ============================================
   ✅ Eliminar pedido
=============================================== */
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM pedidos WHERE id = ?", [req.params.id]);
    res.json({ message: "✅ Pedido eliminado" });
  } catch (err) {
    console.error("Error al eliminar pedido:", err);
    res.status(500).json({ message: "Error al eliminar pedido" });
  }
});

export default router;
