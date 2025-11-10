// controllers/pedidosController.js
import db from "../db/connection.js";

export const crearPedido = async (req, res) => {
  try {
    const { productos, total } = req.body;

    // Guarda el pedido principal
    const [result] = await db.query(
      "INSERT INTO pedidos (fecha, total) VALUES (NOW(), ?)",
      [total]
    );

    const pedidoId = result.insertId;

    // Guarda cada producto del pedido
    for (const item of productos) {
      await db.query(
        "INSERT INTO detalle_pedidos (pedido_id, producto_id, cantidad, precio) VALUES (?, ?, ?, ?)",
        [pedidoId, item.id, item.cantidad, item.precio]
      );
    }

    res.json({ message: "✅ Pedido registrado correctamente", pedidoId });
  } catch (error) {
    console.error("Error al crear pedido:", error);
    res.status(500).json({ error: "Error al registrar el pedido" });
  }
};
