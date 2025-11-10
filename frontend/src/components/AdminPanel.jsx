// ✅ src/components/AdminPanel.jsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaPills,
  FaSignOutAlt,
  FaTrashAlt,
  FaSun,
  FaMoon,
  FaChartBar,
  FaBars,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import "./AdminPanel.css";

const AdminPanel = ({ usuario }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [detallePedido, setDetallePedido] = useState(null);

  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: "",
    email: "",
    password: "",
    rol: "usuario",
  });

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    imagen: "",
    stock: "",
    categoria: "",
  });

  const [activeSection, setActiveSection] = useState("dashboard");
  const [theme, setTheme] = useState(localStorage.getItem("farmatec-theme") || "light");

  /* ===========================
        ✅ TEMA
     =========================== */
  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("theme-dark");
    else document.documentElement.classList.remove("theme-dark");

    localStorage.setItem("farmatec-theme", theme);
  }, [theme]);

  /* ===========================
      ✅ CARGA DE DATOS
     =========================== */
  const cargarDatos = async () => {
    try {
      const [resUsuarios, resProductos, resPedidos] = await Promise.all([
        fetch("http://localhost:5000/api/usuarios"),
        fetch("http://localhost:5000/api/productos"),
        fetch("http://localhost:5000/api/pedidos"),
      ]);

      setUsuarios(await resUsuarios.json());
      setProductos(await resProductos.json());
      setPedidos(await resPedidos.json());
    } catch (err) {
      console.error("Error cargando datos:", err);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  /* ===========================
      ✅ CRUD USUARIOS
     =========================== */
  const crearUsuario = async () => {
    await fetch("http://localhost:5000/api/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoUsuario),
    });

    setNuevoUsuario({
      nombre: "",
      email: "",
      password: "",
      rol: "usuario",
    });

    cargarDatos();
  };

  const eliminarUsuario = async (id) => {
    if (!window.confirm("¿Eliminar usuario?")) return;

    await fetch(`http://localhost:5000/api/usuarios/${id}`, { method: "DELETE" });
    cargarDatos();
  };

  /* ===========================
      ✅ CRUD PRODUCTOS
     =========================== */
  const crearProducto = async () => {
    await fetch("http://localhost:5000/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoProducto),
    });

    setNuevoProducto({
      nombre: "",
      descripcion: "",
      precio: "",
      imagen: "",
      stock: "",
      categoria: "",
    });

    cargarDatos();
  };

  const eliminarProducto = async (id) => {
    if (!window.confirm("¿Eliminar producto?")) return;

    await fetch(`http://localhost:5000/api/productos/${id}`, { method: "DELETE" });
    cargarDatos();
  };

  /* ===========================
      ✅ PEDIDOS
     =========================== */
  const verDetalle = async (id) => {
    const res = await fetch(`http://localhost:5000/api/pedidos/${id}`);
    const data = await res.json();
    setDetallePedido(data);
  };

  const actualizarEstado = async (id, estado) => {
    await fetch(`http://localhost:5000/api/pedidos/${id}/estado`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado }),
    });

    cargarDatos();
  };

  /* ===========================
      ✅ ESTADÍSTICAS
     =========================== */
  const ventasPorMes = pedidos.reduce((acc, p) => {
    const mes = new Date(p.fecha).toLocaleString("es-MX", { month: "short" });
    acc[mes] = (acc[mes] || 0) + Number(p.total);
    return acc;
  }, {});

  const dataVentas = Object.entries(ventasPorMes).map(([mes, total]) => ({
    mes,
    total,
  }));

  const categorias = productos.reduce((acc, p) => {
    const cat = p.categoria || "general";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const dataCategorias = Object.entries(categorias).map(([categoria, cantidad]) => ({
    categoria,
    cantidad,
  }));

  const COLORS = ["#1d4e89", "#de4d0e", "#2b6cb0", "#ff7a44"];

  /* ===========================
      ✅ RENDER
     =========================== */
  return (
    <div className="admin-root">
      <div className="container">

        {/* ✅ SIDEBAR */}
        <aside className="sidebar">
          <div className="brand">
            <FaPills size={22} />
            <h2>FarmaTec Admin</h2>
          </div>

          <nav className="menu">
            <button className={activeSection === "dashboard" ? "active" : ""}
              onClick={() => setActiveSection("dashboard")}>
              <FaChartBar /> Tablero
            </button>

            <button className={activeSection === "usuarios" ? "active" : ""}
              onClick={() => setActiveSection("usuarios")}>
              <FaUsers /> Usuarios
            </button>

            <button className={activeSection === "productos" ? "active" : ""}
              onClick={() => setActiveSection("productos")}>
              <FaPills /> Productos
            </button>

            <button className={activeSection === "pedidos" ? "active" : ""}
              onClick={() => setActiveSection("pedidos")}>
              <FaChartBar /> Pedidos
            </button>
          </nav>

          <div style={{ marginTop: "auto" }}>
            <small style={{ color: "var(--muted)" }}>Usuario:</small>
            <strong> {usuario} </strong>
          </div>
        </aside>

        {/* ✅ CONTENIDO */}
        <main className="content">
          <header className="header">
            <h3>
              {activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}
            </h3>
            <div className="actions">
              <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
                {theme === "light" ? <FaMoon /> : <FaSun />}
              </button>
              <button onClick={() => window.location.href = "/login"}>
                <FaSignOutAlt />
              </button>
            </div>
          </header>

          {/* ✅ Sección: Dashboard */}
          {activeSection === "dashboard" && (
            <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid">
                <div className="card">
                  <p className="title">Usuarios</p>
                  <p className="value">{usuarios.length}</p>
                </div>

                <div className="card">
                  <p className="title">Productos</p>
                  <p className="value">{productos.length}</p>
                </div>

                <div className="card">
                  <p className="title">Pedidos</p>
                  <p className="value">{pedidos.length}</p>
                </div>
              </div>

              {/* ✅ Gráfica Ventas */}
              <div className="section" style={{ marginTop: 20 }}>
                <h4>Estadísticas de Ventas</h4>
                <div style={{ width: "100%", height: 300 }}>
                  <ResponsiveContainer>
                    <BarChart data={dataVentas}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="total" fill="var(--primary)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* ✅ Gráfica Categorías */}
              <div className="section" style={{ marginTop: 20 }}>
                <h4>Categorías de Productos</h4>
                <div style={{ width: "100%", height: 300 }}>
                  <ResponsiveContainer>
                    <PieChart>
                      <Pie
                        data={dataCategorias}
                        dataKey="cantidad"
                        nameKey="categoria"
                        outerRadius={100}
                        label
                      >
                        {dataCategorias.map((entry, index) => (
                          <Cell key={index} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.section>
          )}

          {/* ✅ Sección: Usuarios */}
          {activeSection === "usuarios" && (
            <section className="section">
              <h4>Gestión de Usuarios</h4>

              <div className="controls">
                <input
                  placeholder="Nombre"
                  value={nuevoUsuario.nombre}
                  onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })}
                />

                <input
                  placeholder="Email"
                  type="email"
                  value={nuevoUsuario.email}
                  onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })}
                />

                <input
                  placeholder="Contraseña"
                  type="password"
                  value={nuevoUsuario.password}
                  onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, password: e.target.value })}
                />

                <select
                  value={nuevoUsuario.rol}
                  onChange={(e) => setNuevoUsuario({ ...nuevoUsuario, rol: e.target.value })}
                >
                  <option value="usuario">Usuario</option>
                  <option value="supervisor">Supervisor</option>
                  <option value="administrador">Administrador</option>
                </select>

                <button onClick={crearUsuario}>Agregar</button>
              </div>

              <ul className="list">
                {usuarios.map((u) => (
                  <li key={u.id} className="list-item">
                    <div>
                      <strong>{u.nombre}</strong>
                      <br />
                      <small style={{ color: "var(--muted)" }}>{u.rol}</small>
                    </div>

                    <button className="small-btn" onClick={() => eliminarUsuario(u.id)}>
                      <FaTrashAlt />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ✅ Sección: Productos */}
          {activeSection === "productos" && (
            <section className="section">
              <h4>Gestión de Productos</h4>

              <div className="controls">
                <input
                  placeholder="Nombre"
                  value={nuevoProducto.nombre}
                  onChange={(e) => setNuevoProducto({ ...nuevoProducto, nombre: e.target.value })}
                />

                <input
                  placeholder="Precio"
                  type="number"
                  value={nuevoProducto.precio}
                  onChange={(e) => setNuevoProducto({ ...nuevoProducto, precio: e.target.value })}
                />

                <input
                  placeholder="Stock"
                  type="number"
                  value={nuevoProducto.stock}
                  onChange={(e) => setNuevoProducto({ ...nuevoProducto, stock: e.target.value })}
                />

                <input
                  placeholder="Imagen URL"
                  value={nuevoProducto.imagen}
                  onChange={(e) => setNuevoProducto({ ...nuevoProducto, imagen: e.target.value })}
                />

                <input
                  placeholder="Categoría"
                  value={nuevoProducto.categoria}
                  onChange={(e) => setNuevoProducto({ ...nuevoProducto, categoria: e.target.value })}
                />

                <button onClick={crearProducto}>Agregar</button>
              </div>

              <ul className="list">
                {productos.map((p) => (
                  <li key={p.id} className="list-item">
                    <div>
                      <strong>{p.nombre}</strong>
                      <br />
                      <small style={{ color: "var(--muted)" }}>
                        ${p.precio} · Stock: {p.stock}
                      </small>
                    </div>

                    <button className="small-btn" onClick={() => eliminarProducto(p.id)}>
                      <FaTrashAlt />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ✅ Sección: Pedidos */}
          {activeSection === "pedidos" && (
            <section className="section">
              <h4>Gestión de Pedidos</h4>

              <ul className="list">
                {pedidos.map((p) => (
                  <li key={p.id} className="list-item">
                    <div>
                      <strong>{p.nombre_cliente}</strong>
                      <br />
                      <small style={{ color: "var(--muted)" }}>
                        {new Date(p.fecha).toLocaleString()} · {p.estado}
                      </small>
                    </div>

                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="small-btn" onClick={() => verDetalle(p.id)}>
                        Ver
                      </button>

                      <button
                        className="small-btn"
                        onClick={() => actualizarEstado(p.id, "pagado")}
                      >
                        Pagado
                      </button>

                      <button
                        className="small-btn"
                        onClick={() => actualizarEstado(p.id, "cancelado")}
                      >
                        Cancelar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {detallePedido && (
                <div style={{ marginTop: 20 }}>
                  <h5>Detalle del pedido #{detallePedido.id}</h5>
                  <ul className="list">
                    {detallePedido.detalles.map((d) => (
                      <li key={d.id} className="list-item">
                        {d.nombre_producto} × {d.cantidad} — ${d.precio}
                      </li>
                    ))}
                  </ul>

                  <p><strong>Total: ${detallePedido.total}</strong></p>
                </div>
              )}
            </section>
          )}

        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
