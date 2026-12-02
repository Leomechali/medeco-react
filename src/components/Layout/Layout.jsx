import { Outlet } from "react-router-dom";
import NavBar from "../NavBar/NavBar";

const Layout = () => {
  return (
    <>
      <NavBar />
      <main>
        <Outlet /> {/* Acá React Router inyecta la ruta que corresponda */}
      </main>
      <footer style={{ textAlign: 'center', padding: '20px', background: '#f8f9fa', marginTop: '40px' }}>
        <p>© 2026 ME - DECO & AROMAS - Resistencia, Chaco</p>
      </footer>
    </>
  );
};

export default Layout;