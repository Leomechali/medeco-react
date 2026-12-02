import logo from "../../assets/logo_me.jpg";
import { NavLink, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import CartWidget from "../CartWidget/CartWidget";
import "./Navbar.css";

const NavBar = () => {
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
        <Navbar.Collapse>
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
          <CartWidget />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
