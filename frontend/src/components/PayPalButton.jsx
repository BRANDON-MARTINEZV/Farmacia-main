import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { useCart } from "../context/CartContext";

export default function PaypalButton() {
  const { total, clearCart } = useCart();

  return (
    <PayPalScriptProvider
      options={{
        "client-id": "TU_CLIENT_ID_DEAdLXfua1fery_rXq_G-LWSfmE4hvS-t1o1LUzaEVOqS9xe2Y8EMU3uOYPcffqm__btVyr4sJJqrLOQCG", // 👈 reemplaza con tu ID real
        currency: "MXN",
      }}
    >
      <div className="mt-6">
        <PayPalButtons
          style={{ layout: "vertical" }}
          createOrder={(data, actions) => {
            return actions.order.create({
              purchase_units: [
                {
                  amount: {
                    value: total.toFixed(2),
                  },
                  description: "Compra en Bar Garage 53",
                },
              ],
            });
          }}
          onApprove={async (data, actions) => {
            const order = await actions.order.capture();
            console.log("Orden completada:", order);
            alert("✅ Pago exitoso. ¡Gracias por tu compra!");
            clearCart();
          }}
          onError={(err) => {
            console.error("Error con PayPal:", err);
            alert("❌ Hubo un problema con el pago.");
          }}
        />
      </div>
    </PayPalScriptProvider>
  );
}
