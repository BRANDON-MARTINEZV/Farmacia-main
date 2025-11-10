import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductGrid() {
  const [productos, setProductos] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch("http://localhost:5000/api/productos")
      .then((res) => res.json())
      .then((data) => setProductos(data))
      .catch((err) => console.error("Error al cargar productos:", err));
  }, []);

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 place-items-center">
      {productos.map((p) => (
        <div
          key={p.id}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 text-center hover:shadow-xl hover:scale-105 transition-transform duration-300 w-64 min-h-[360px] flex flex-col justify-between"
        >
          {/* ✅ Imagen bonita, grande, sin cuadrados */}
          <img
            src={p.imagen}
            alt={p.nombre}
            className="w-full h-48 object-contain mx-auto"
            loading="lazy"
          />

          <div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mt-4">
              {p.nombre}
            </h3>

            <p className="text-green-600 dark:text-green-400 font-bold mb-3">
              ${p.precio}
            </p>

            <button
              onClick={() => addToCart(p)}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 w-full transition-all"
            >
              Agregar al carrito 🛒
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
