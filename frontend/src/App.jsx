// ✅ src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProductGrid from "./components/ProductGrid";
import Carrito from "./components/carrito";
import Login from "./components/login";
import AdminPanel from "./components/AdminPanel";
import SupervisorPanel from "./components/SupervisorPanel";
import { CartProvider } from "./context/CartContext";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// 🧭 Íconos del mapa
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// 🔐 Roles desde localStorage
const getRol = () => localStorage.getItem("rol");

const RutaAdmin = ({ children }) =>
  getRol() === "administrador" ? children : <Navigate to="/login" />;

const RutaSupervisor = ({ children }) =>
  getRol() === "supervisor" || getRol() === "administrador"
    ? children
    : <Navigate to="/login" />;

/* ===========================================================
🏠 HOME
=========================================================== */
function Home() {
  return (
    <div className="bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen text-gray-800 dark:text-gray-100">
      {/* 🏥 Hero principal */}
      <section className="text-center py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-500 text-white">
        <h1 className="text-5xl font-extrabold mb-4">Bienvenido a FarmaTec+</h1>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          Tu bienestar es nuestra prioridad. Encuentra los mejores productos de salud, belleza y cuidado personal al mejor precio.
        </p>
        <a
          href="/productos"
          className="bg-white text-green-700 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition-all"
        >
          Ver Productos 💊
        </a>
      </section>

      {/* 🧴 Categorías */}
      <section className="max-w-6xl mx-auto py-16 px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            icon: "💊",
            title: "Medicamentos confiables",
            desc: "Todos nuestros productos son certificados y aprobados por COFEPRIS.",
            color: "from-green-400 to-green-600",
          },
          {
            icon: "🚚",
            title: "Entregas rápidas",
            desc: "Recibe tu pedido el mismo día en CDMX o al siguiente en todo México.",
            color: "from-emerald-400 to-emerald-600",
          },
          {
            icon: "❤️",
            title: "Atención personalizada",
            desc: "Te ayudamos a encontrar el producto adecuado según tus necesidades.",
            color: "from-teal-400 to-teal-600",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div
              className={`w-14 h-14 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-3xl mb-4 mx-auto`}
            >
              {item.icon}
            </div>
            <h3 className="text-xl font-semibold text-center mb-2">{item.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 text-center">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* ⭐ Productos populares */}
     <section className="bg-green-100 dark:bg-green-950 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10 text-green-700 dark:text-green-400">
            Productos Populares
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { img: "/images/paracetamol.jpg", nombre: "Paracetamol 500mg", precio: "35.00" },
              { img: "/images/vitaminac.jpg", nombre: "Vitamina C 1g", precio: "60.00" },
              { img: "/images/gel.jpg", nombre: "Gel antibacterial", precio: "45.00" },
            ].map((p) => (
              <div
                key={p.nombre}
                className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow hover:shadow-xl transition"
              >
                <img
                  src={`http://localhost:5000${p.img}`} 
                  alt={p.nombre}
                  className="w-32 h-32 mx-auto object-contain mb-4 rounded"
                  />

                <h3 className="text-lg font-semibold">{p.nombre}</h3>
                <p className="text-green-600 font-bold mb-3">${p.precio}</p>
                <a
                  href="/productos"
                  className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"

                >
                  Ver más
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ===========================================================
🛍️ PRODUCTOS
=========================================================== */
function Productos() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Encabezado */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-extrabold text-green-700 dark:text-green-400 mb-3">
            🛍️ Nuestros Productos
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explora nuestro catálogo completo de medicamentos, suplementos y productos de higiene.  
            ¡Encuentra justo lo que necesitas para cuidar tu salud y bienestar!
          </p>
        </div>

        {/* Buscador */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* Filtros por categoría */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {["Todos", "Medicina", "Suplemento", "Higiene", "Otros"].map((cat) => (
            <button
              key={cat}
              className="px-5 py-2 bg-white dark:bg-gray-800 rounded-full shadow-md text-sm font-medium text-green-600 dark:text-green-300 hover:bg-green-600 hover:text-white transition"
            >
              {cat}
            </button>
          ))}
        </div>

        <ProductGrid />

        {/* 🛒 Botón para ver carrito */}
        <div className="text-center mt-12">
          <a
            href="/carrito"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-all"
          >
            Ver Carrito 🛒
          </a>
        </div>
      </div>
    </div>
  );
}

/* ===========================================================
📞 CONTACTO
=========================================================== */
function Contacto() {
  const position = [19.4270258, -99.1378357];
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col items-center text-center text-gray-800 dark:text-gray-100 px-4 py-10">
      <h2 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-4">
        Contáctanos 📞
      </h2>
      <p className="max-w-xl mb-6">
        ¿Tienes alguna duda o necesitas ayuda? Nuestro equipo está listo para atenderte.
      </p>
              <p><strong>📍 Dirección:</strong> Av. Salud 123, CDMX</p>
        <p><strong>📧 Correo:</strong> contacto@farmatec.com</p>
        <p><strong>☎️ Teléfono:</strong> (55) 1234-5678</p>
        <p><strong>🕒 Horarios:</strong> Lunes a Sábado, 9:00 a 20:00 hrs</p>
      

      <div className="w-full max-w-3xl h-[400px] rounded-xl shadow-lg overflow-hidden mb-10">
        <MapContainer center={position} zoom={16} scrollWheelZoom={false} className="w-full h-full z-0">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              📍 <b>Farmacia FarmaTec+</b> <br />
              Av. Salud 123, CDMX
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

/* ===========================================================
🌐 APP PRINCIPAL
=========================================================== */
function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <RutaAdmin>
                <AdminPanel usuario={localStorage.getItem("usuario")} />
              </RutaAdmin>
            }
          />
          <Route
            path="/supervisor"
            element={
              <RutaSupervisor>
                <SupervisorPanel usuario={localStorage.getItem("usuario")} />
              </RutaSupervisor>
            }
          />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
