import { useEffect, useState } from "react";
import { getProductById } from "../../mock/AsyncMock";
import ItemDetail from "../ItemDetail/ItemDetail";

// Por ahora el id viene por props, en el Módulo 5 va a venir de la URL con useParams
const ItemDetailContainer = ({ productId }) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductById(productId)
      .then((data) => setProduct(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [productId]);

  if (loading) return <p style={{textAlign: 'center', marginTop: '2rem'}}>Cargando detalle...</p>;
  if (!product) return <p>Producto no encontrado</p>;

  // Le pasamos el producto completo por props
  return <ItemDetail product={product} />;
};

export default ItemDetailContainer;