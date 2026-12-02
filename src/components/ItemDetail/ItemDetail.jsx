import ItemCount from "../ItemCount/ItemCount";
import "./ItemDetail.css";

const ItemDetail = ({ product }) => {
  const handleOnAdd = (cantidad) => {
    console.log(`Agregaste ${cantidad} de ${product.name} al carrito`);
    // Acá en el proyecto final va a ir el addItem del Context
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