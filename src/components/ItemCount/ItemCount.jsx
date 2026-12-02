import { useState } from "react";
import { Button } from "react-bootstrap";

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [count, setCount] = useState(initial);

  const increment = () => {
    if (count < stock) setCount(count + 1); // No supera stock
  };

  const decrement = () => {
    if (count > 0) setCount(count - 1); // No baja de 0
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px' }}>
        <Button variant="outline-dark" onClick={decrement} disabled={count === 0}>-</Button>
        <span style={{ minWidth: '30px', textAlign: 'center' }}>{count}</span>
        <Button variant="outline-dark" onClick={increment} disabled={count === stock}>+</Button>
      </div>
      <Button variant="dark" onClick={() => onAdd(count)} disabled={stock === 0}>
        {stock === 0 ? "Sin stock" : "Agregar al carrito"}
      </Button>
    </div>
  );
};

export default ItemCount;