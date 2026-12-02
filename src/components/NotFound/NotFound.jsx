import { Link } from "react-router-dom";
const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '60px' }}>
      <h1>404 - Página no encontrada</h1>
      <p>La ruta que buscás no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
};
export default NotFound;