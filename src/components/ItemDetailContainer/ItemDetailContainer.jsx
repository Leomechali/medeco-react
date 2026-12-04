import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../mock/AsyncMock";
import ItemDetail from "../ItemDetail/ItemDetail";
import { Spinner } from "react-bootstrap";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);

    const docRef = doc(db, "products", itemId);

    getDoc(docRef)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() });
        } else {
          setProduct(null);
        }
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [itemId]);


  // useEffect(() => {
  //   getProductById(itemId)
  //     .then((data) => setProduct(data))
  //     .catch((error) => console.error(error))
  //     .finally(() => setLoading(false));
  // }, [itemId]);

  if (loading)
  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      Cargando detalle...
      <Spinner variant="dark" animation="border" style={{ marginLeft: "10px" }} />
    </div>
  );
  if (!product) return <p>Producto no encontrado</p>;

  return <ItemDetail product={product} />;
};

export default ItemDetailContainer;
