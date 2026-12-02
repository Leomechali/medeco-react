import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import ItemCount from "../ItemCount/ItemCount";
import "./ItemDetail.css";

const ItemDetail = ({ product }) => {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleOnAdd = (cantidad) => {
    addItem(product, cantidad);
    setAdded(true);
  };

  return (
    <div className="item-detail-container">
      <img src={product.img} alt={product.name} className="item-detail-img" />

      <div className="item-detail-info">
        <span className="item-detail-category">{product.category}</span>
        <h2>{product.name}</h2>
        <p className="item-detail-description">{product.description}</p>
        <p><strong>Descripción completa:</strong> {product.description} Ideal para armonizar tu espacio, 100% artesanal. Hecho en ME - DECO & AROMAS.</p>
        <p className="item-detail-price">{product.price.toLocaleString()}</p>
        <p>Stock disponible: <strong>{product.stock} unidades</strong></p>

        {/* Reutilizamos ItemCount, le pasamos el stock REAL del producto */}
        <ItemCount stock={product.stock} initial={1} onAdd={handleOnAdd} />
      </div>
    </div>
  );
};

export default ItemDetail;