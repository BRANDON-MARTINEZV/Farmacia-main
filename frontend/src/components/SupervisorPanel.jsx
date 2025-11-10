// ✅ src/components/SupervisorPanel.jsx
import React, { useEffect, useState } from "react";
import { FaPills, FaChartBar, FaSignOutAlt, FaSun, FaMoon } from "react-icons/fa";
import "./AdminPanel.css"; // ✅ reutilizamos tu mismo diseño

const SupervisorPanel = ({ usuario }) => {
  const [theme, setTheme] = useState(localStorage.getItem("farmatec-theme") || "light");
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [detallePedido, setDetallePedido] = useState(null);
  const [activeSection, setActiveSection] = useState("pedidos");

  /* ✅ TEMA */
  useEffect(() => {
    if (theme === "dark") document.documentElement.classList.add("theme-dark");
    else document.documentElement.classList.remove("theme-dark");

    localStorage.setItem("farmatec-theme", theme);
  }, [theme]);

  /* ✅ CARGAR DATOS */
  const cargarDatos = async () => {
    try {
      const [resProductos, resPedidos] = await Promise.all([
        fetch("http://localhost:5000/api/productos"),
        fetch("http://localhost:5000/api/pedidos")
      ]);

      setProductos(await resProductos.json());
      setPedidos(await resPedidos.json());
    } catch (err) {
      console.error("Error cargando datos:", err);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  /* ✅ VER DETALLE DE PEDIDO */
  const verDetalle = async (id) => {
    const res = await fetch(`http://localhost:5000/api/pedidos/${id}`);
    const data = await res.json();
    setDetallePedido(data);
  };

  /* ✅ ACTUALIZAR ESTADO */
  const actualizarEstado = async (id, nuevoEstado) => {
    await fetch(`http://localhost:5000/api/pedidos/${id}/estado`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado: nuevoEstado })
    });

    cargarDatos();
  };

  return (
    <div className="admin-root">
      <div className="container">

        {/* ========================
            ✅ SIDEBAR
        ========================== */}
        <aside className="sidebar">
          <div className="brand">
            <FaPills size={22} />
            <h2>Supervisor</h2>
          </div>

          <nav className="menu">
            <button
              className={activeSection === "productos" ? "active" : ""}
              onClick={() => setActiveSection("productos")}
            >
              <FaPills /> Productos
            </button>

            <button
              className={activeSection === "pedidos" ? "active" : ""}
              onClick={() => setActiveSection("pedidos")}
            >
              <FaChartBar /> Pedidos
            </button>
          </nav>

          <div style={{ marginTop: "auto" }}>
            <small style={{ color: "var(--muted)" }}>Usuario:</small>
            <strong> {usuario} </strong>
          </div>
        </aside>

        {/* ========================
            ✅ CONTENT
        ========================== */}
        <main className="content">
          <header className="header">
            <h3>
              {activeSection === "productos"
                ? "Productos"
                : activeSection === "pedidos"
                ? "Pedidos"
                : ""}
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

          {/* ✅ PRODUCTOS */}
          {activeSection === "productos" && (
            <section className="section">
              <h4>Lista de Productos</h4>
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
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* ✅ PEDIDOS */}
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

              {/* ✅ DETALLE */}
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
                  <p>
                    <strong>Total: ${detallePedido.total}</strong>
                  </p>
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default SupervisorPanel;
