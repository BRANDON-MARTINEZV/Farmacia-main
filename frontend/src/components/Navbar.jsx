// ✅ src/components/Navbar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { SunIcon, MoonIcon, ShoppingCartIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Obtener sesión actual
  const rol = localStorage.getItem("rol");
  const usuario = localStorage.getItem("usuario");

  /* =============================
        ✅ THEME DARK / LIGHT
     ============================= */
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  /* =============================
        ✅ LOGOUT
     ============================= */
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("rol");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  /* =============================
        ✅ LINK ACTIVO
     ============================= */
  const linkClass = (path) =>
    `hover:text-gray-200 ${
      location.pathname === path ? "underline font-semibold" : ""
    }`;

  return (
    <nav className="bg-green-600 text-white shadow-md dark:bg-green-800 transition-all">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        
        {/* ✅ LOGO */}
        <h1 className="text-2xl font-bold cursor-pointer" onClick={() => navigate("/")}>
          FarmaTec+
        </h1>

        <ul className="flex space-x-6 items-center">

          {/* ✅ ENLACES PARA TODOS */}
          <li><Link to="/" className={linkClass("/")}>Inicio</Link></li>
          <li><Link to="/productos" className={linkClass("/productos")}>Productos</Link></li>
          <li><Link to="/contacto" className={linkClass("/contacto")}>Contacto</Link></li>

          {/* ✅ SI HAY USUARIO MOSTRAR CARRITO */}
          {rol === "usuario" && (
            <li>
              <Link
                to="/carrito"
                className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition-all"
                title="Ver carrito"
              >
                <ShoppingCartIcon className="h-5 w-5 text-white" />
                <span>Carrito</span>
              </Link>
            </li>
          )}

          {/* ✅ PANEL ADMIN (SOLO ADMINISTRADOR) */}
          {rol === "administrador" && (
            <li>
              <Link
                to="/admin"
                className="bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition"
              >
                Panel Admin
              </Link>
            </li>
          )}

          {/* ✅ PANEL SUPERVISOR (SOLO SUPERVISOR) */}
          {rol === "supervisor" && (
            <li>
              <Link
                to="/supervisor"
                className="bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition"
              >
                Supervisor
              </Link>
            </li>
          )}

          {/* ✅ MOSTRAR USUARIO SI INICIÓ SESIÓN */}
          {usuario && (
            <li className="text-sm text-white/90 italic">
              Hola, {usuario}
            </li>
          )}

          {/* ✅ BOTÓN LOGIN SI NO HAY SESIÓN */}
          {!rol && (
            <li>
              <Link
                to="/login"
                className="bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition"
              >
                Iniciar Sesión
              </Link>
            </li>
          )}

          {/* ✅ BOTÓN LOGOUT SI HAY SESIÓN */}
          {rol && (
            <li>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                Cerrar Sesión
              </button>
            </li>
          )}

          {/* ✅ BOTÓN TEMA */}
          <li>
            <button
              onClick={toggleTheme}
              className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all"
              title="Cambiar tema"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5 text-yellow-300" />
              ) : (
                <MoonIcon className="h-5 w-5 text-gray-100" />
              )}
            </button>
          </li>

        </ul>
      </div>
    </nav>
  );
}
