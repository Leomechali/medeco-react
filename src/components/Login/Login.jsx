import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    login(email, password)
      .then(() => navigate("/"))
      .catch((err) => {
        console.error(err);
        if (err.code === "auth/invalid-credential") setError("Email o contraseña incorrectos");
        else setError("Error al iniciar sesión. Intentá de nuevo.");
      });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px' }}>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="btn btn-dark">Entrar</button>
      </form>
      <p style={{ marginTop: '12px' }}>¿No tenés cuenta? <Link to="/register">Registrate</Link></p>
    </div>
  );
};

export default Login;