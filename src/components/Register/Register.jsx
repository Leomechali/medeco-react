import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    register(email, password)
      .then(() => navigate("/"))
      .catch((err) => {
        console.error(err);
        if (err.code === "auth/email-already-in-use") setError("Ese email ya está registrado");
        else if (err.code === "auth/weak-password") setError("La contraseña tiene que tener al menos 6 caracteres");
        else setError("Error al registrarse");
      });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px' }}>
      <h2>Crear cuenta</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Contraseña (min 6 caracteres)" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="btn btn-dark">Registrarme</button>
      </form>
      <p style={{ marginTop: '12px' }}>¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link></p>
    </div>
  );
};

export default Register;