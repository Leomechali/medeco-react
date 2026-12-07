import logo from "../../assets/logo_me.jpg";
import { NavLink, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import CartWidget from "../CartWidget/CartWidget";
// import "./Navbar.css";

const NavBar = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout().catch((e) => console.error(e));
  };

  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src={logo}
            alt="ME"
            style={{ height: "30px", marginRight: "8px" }}
          />
          ME - DECO & AROMAS
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-between">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/category/Sahumerios">
              Sahumerios
            </Nav.Link>
            <Nav.Link as={NavLink} to="/category/Velas">
              Velas
            </Nav.Link>
            <Nav.Link as={NavLink} to="/category/Esencias">
              Esencias
            </Nav.Link>
            <Nav.Link as={NavLink} to="/category/Fuentes">
              Fuentes
            </Nav.Link>
            <Nav.Link as={NavLink} to="/category/Deco">
              Deco
            </Nav.Link>
          </Nav>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "0.85rem" }}>{user.email}</span>
              <button
                onClick={handleLogout}
                className="btn btn-outline-dark btn-sm"
              >
                Cerrar sesión
              </button>
              <CartWidget />
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Link to="/login" className="btn btn-outline-dark btn-sm">
                Ingresar
              </Link>
              <Link to="/register" className="btn btn-dark btn-sm">
                Registrarme
              </Link>
              <CartWidget />
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
