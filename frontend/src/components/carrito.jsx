import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";

export default function Carrito() {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  if (cart.length === 0)
    return <p className="text-center text-gray-600 mt-10">Tu carrito está vacío</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Tu carrito 🛒</h2>
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center border-b py-2">
          <span>{item.nombre}</span>
          <span>${item.precio}</span>
          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500 hover:text-red-700"
          >
            Eliminar
          </button>
        </div>
      ))}
      <p className="text-xl font-semibold mt-4">Total: ${total.toFixed(2)}</p>

      {/* PayPal */}
      <div className="mt-6">
        <PayPalScriptProvider options={{ "client-id": "AS9EM9geFROiTu3H-Rq4RkxfTxZjbUuGKrKjrbKr8o1ZeD_Ze88G0RQxoznNysfcbIBt_fIrBES4uA_h" }}>
          <PayPalButtons
            style={{ layout: "vertical" }}
            createOrder={(data, actions) =>
              actions.order.create({
                purchase_units: [{ amount: { value: total.toFixed(2) } }],
              })
            }
            onApprove={async (data, actions) => {
  const order = await actions.order.capture();
  const nombre = order.payer.name.given_name;
  const email = order.payer.email_address;

  // ✅ Guardar en la base de datos
  await fetch("http://localhost:5000/api/pedidos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      nombre_cliente: nombre,
      email_cliente: email,
      total,
      productos: cart,
    }),
  });

  alert(`✅ Pago exitoso, gracias ${nombre}!`);
  clearCart();
}}

          />
        </PayPalScriptProvider>
      </div>
    </div>
  );
}
