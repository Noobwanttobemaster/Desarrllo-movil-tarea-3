import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Perfil from "./pages/Perfil";
import Sumadora from "./pages/Sumadora";
import Traductor from "./pages/Traductor";
import TablaMultiplicar from "./pages/TablaMultiplicar";
import Experiencia from "./pages/Experiencia";
import "./App.css";

const menuItems = [
  { path: "/", label: "Página Inicial", icon: "👤" },
  { path: "/sumadora", label: "Sumadora", icon: "➕" },
  { path: "/traductor", label: "Traductor de Números", icon: "🔢" },
  { path: "/tabla", label: "Tabla de Multiplicar", icon: "✖️" },
  { path: "/experiencia", label: "Experiencia Personal", icon: "🎬" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="app">

        {menuOpen && (
          <div className="overlay" onClick={() => setMenuOpen(false)} />
        )}

        <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <span className="sidebar-title">Mi App</span>
            <button className="close-btn" onClick={() => setMenuOpen(false)}>✕</button>
          </div>
          <nav>
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `nav-item ${isActive ? "active" : ""}`
                }
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="main">
          <header className="topbar">
            <button className="menu-btn" onClick={() => setMenuOpen(true)}>
              ☰
            </button>
            <span className="app-name">Tarea React</span>
          </header>
          <div className="content">
            <Routes>
              <Route path="/" element={<Perfil />} />
              <Route path="/sumadora" element={<Sumadora />} />
              <Route path="/traductor" element={<Traductor />} />
              <Route path="/tabla" element={<TablaMultiplicar />} />
              <Route path="/experiencia" element={<Experiencia />} />
            </Routes>
          </div>
        </div>

      </div>
    </BrowserRouter>
  );
}