import logo from "../../assets/logo_me.jpg";
import { NavLink, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import CartWidget from "../CartWidget/CartWidget";
import { useState } from "react";
// import "./Navbar.css";

const NavBar = () => {
  const [expanded, setExpanded] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout().catch((e) => console.error(e));
  };

  return (
    <Navbar
      expand="lg"
      className="navbar"
      expanded={expanded}
      onToggle={setExpanded}
    >
      {/* 1. Marca y logo */}
      <Link to="/" className="navbar-brand" onClick={() => setExpanded(false)}>
        <img src={logo} alt="ME" />
        <span>ME - DECO & AROMAS</span>
      </Link>
      <Navbar.Toggle aria-controls="menu-principal" />
      <Navbar.Collapse id="menu-principal" className="justify-content-between">
        {/* 2. Navegación / Links */}
        <div className="navbar-links">
          <NavLink to="/" onClick={() => setExpanded(false)}>
            Inicio
          </NavLink>
          <NavLink to="/category/Sahumerios" onClick={() => setExpanded(false)}>
            Sahumerios
          </NavLink>
          <NavLink to="/category/Velas" onClick={() => setExpanded(false)}>
            Velas
          </NavLink>
          <NavLink to="/category/Esencias" onClick={() => setExpanded(false)}>
            Esencias
          </NavLink>
          <NavLink to="/category/Fuentes" onClick={() => setExpanded(false)}>
            Fuentes
          </NavLink>
          <NavLink to="/category/Deco" onClick={() => setExpanded(false)}>
            Deco
          </NavLink>
        </div>

        {/* 3. Widget del carrito y botones de autenticación */}
        <div className="navbar-actions">
          {user ? (
            <>
              <span className="auth-email">{user.email}</span>
              <button
                onClick={handleLogout}
                className="btn-auth btn-auth-outline"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn-auth btn-auth-outline"
                onClick={() => setExpanded(false)}
              >
                Ingresar
              </Link>
              <Link
                to="/register"
                className="btn-auth btn-auth-solid"
                onClick={() => setExpanded(false)}
              >
                Registrarme
              </Link>
            </>
          )}
          <CartWidget onCloseMenu={() => setExpanded(false)} />
        </div>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default NavBar;
