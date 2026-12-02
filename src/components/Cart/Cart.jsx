import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { Button, Card } from "react-bootstrap";

const parsePrice = (price) => Number(String(price).replace(/[^0-9]/g, ""));

const Cart = () => {
  const { cart, removeItem, clear, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px' }}>
        <h2>Tu carrito está vacío 🛒</h2>
        <p>¿No encontraste tu sahumerio ideal? Volvé al catálogo y armonizá tu espacio.</p>
        <Link to="/" className="btn btn-dark">Ir al catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', padding: '20px' }}>
      <h2>Tu Carrito ({totalItems} productos)</h2>

      {cart.map((item) => (
        <Card key={item.id} style={{ display: 'flex', flexDirection: 'row', marginBottom: '16px', overflow: 'hidden' }}>
          <Card.Img src={item.img} style={{ width: '120px', height: '120px', objectFit: 'cover' }} />
          <Card.Body>
            <Card.Title>{item.name}</Card.Title>
            <Card.Text>
              Cantidad: {item.quantity} | Precio unitario: {item.price} | Subtotal: ${(parsePrice(item.price) * item.quantity).toLocaleString('es-AR')}
            </Card.Text>
            <Button variant="outline-danger" size="sm" onClick={() => removeItem(item.id)}>
              Eliminar
            </Button>
          </Card.Body>
        </Card>
      ))}

      <h3>Total: ${totalPrice.toLocaleString('es-AR')}</h3>

      <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
        <Button variant="outline-dark" onClick={clear}>Vaciar carrito</Button>
        <Button variant="dark" onClick={() => alert("¡Gracias por tu compra! Esto en el Módulo 7 va a Firebase")}>
          Finalizar Compra
        </Button>
      </div>
    </div>
  );
};

export default Cart;