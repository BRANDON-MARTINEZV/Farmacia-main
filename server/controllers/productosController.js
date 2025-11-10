import pool from "../db/connection.js";

export const getProductos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM productos");

    // Agregar URL completa a las imágenes
    const productosConImagenURL = rows.map((producto) => ({
      ...producto,
      imagen: producto.imagen
        ? `http://localhost:5000/images/${producto.imagen}`
        : null,
    }));

    res.json(productosConImagenURL);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Error al obtener productos" });
  }
};
