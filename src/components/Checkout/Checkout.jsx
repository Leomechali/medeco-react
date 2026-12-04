import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const Checkout = () => {
  const { user, loading } = useAuth();
  const { cart, totalPrice, clear } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  
  if (loading) return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando...</p>;
  if (!user) return <Navigate to="/login" />;
  if (cart.length === 0 && !orderId) return <Navigate to="/" />;

  if (orderId) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h2>¡Gracias por tu compra! 🎉</h2>
        <p>Tu orden fue registrada con éxito.</p>
        <h3 style={{ background: '#f0f0f0', padding: '10px', display: 'inline-block' }}>ID de orden: {orderId}</h3>
        <p>Guardalo para hacer seguimiento.</p>
        <Link to="/" className="btn btn-dark">Volver al catálogo</Link>
      </div>
    );
  }

  const finalizarCompra = (e) => {
    e.preventDefault();
    setError("");

    // Validación de formulario
    if (!name || !phone || !address || !city) {
      setError("Completá todos los campos obligatorios");
      return;
    }

    setSending(true);

    const order = {
      buyer: { name, phone, address, city, email: user.email },
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: totalPrice,
      userId: user.uid,
      userEmail: user.email,
      createdAt: serverTimestamp(),
    };

    addDoc(collection(db, "orders"), order)
      .then((docRef) => {
        setOrderId(docRef.id);
        clear(); 
      })
      .catch((err) => {
        console.error(err);
        setError("Error al generar la orden. Intentá de nuevo.");
      })
      .finally(() => setSending(false));
  };

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px' }}>
      <h2>Checkout</h2>
      <p>Comprando como: <strong>{user.email}</strong></p>
      <p>Total a pagar: <strong>${totalPrice.toLocaleString('es-AR')}</strong></p>

      <form onSubmit={finalizarCompra} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
        <input type="text" placeholder="Nombre y apellido *" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="tel" placeholder="Teléfono *" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        <input type="text" placeholder="Dirección *" value={address} onChange={(e) => setAddress(e.target.value)} required />
        <input type="text" placeholder="Ciudad *" value={city} onChange={(e) => setCity(e.target.value)} required />
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit" className="btn btn-dark" disabled={sending}>
          {sending ? "Generando orden..." : "Confirmar compra"}
        </button>
      </form>
    </div>
  );
};

export default Checkout;