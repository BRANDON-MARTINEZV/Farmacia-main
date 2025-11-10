import pool from "../db/connection.js";


export const getCarrito = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM carrito");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener carrito" });
  }
};

export const addToCarrito = async (req, res) => {
  const { producto_id, cantidad } = req.body;
  try {
    await pool.query("INSERT INTO carrito (producto_id, cantidad) VALUES (?, ?)", [producto_id, cantidad]);
    res.json({ message: "Producto agregado al carrito" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al agregar al carrito" });
  }
};

export const removeFromCarrito = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM carrito WHERE id = ?", [id]);
    res.json({ message: "Producto eliminado del carrito" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar del carrito" });
  }
};
