import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../mock/AsyncMock";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    getProductById(itemId)
      .then((data) => setProduct(data))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: "2rem" }}>
        Cargando detalle...
      </p>
    );
  if (!product) return <p>Producto no encontrado</p>;

  return <ItemDetail product={product} />;
};

export default ItemDetailContainer;
