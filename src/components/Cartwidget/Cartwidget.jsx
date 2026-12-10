import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { BsCart3 } from "react-icons/bs";

const CartWidget = ({ onCloseMenu }) => {
  const { totalItems } = useCart();

  return (
    <Link to="/cart" onClick={onCloseMenu} style={{ position: 'relative', color: '#000000', fontSize: '1.5rem', textDecoration: 'none' }}>
      <BsCart3 />
      {totalItems > 0 && (
        <span style={{
          position: 'absolute', top: '-8px', right: '-12px',
          background: '#b08968', color: 'white',
          borderRadius: '50%', width: '20px', height: '20px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.7rem', fontWeight: 'bold'
        }}>
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export default CartWidget;