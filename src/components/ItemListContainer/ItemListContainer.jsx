import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../../mock/AsyncMock";
import ItemList from "../ItemList/ItemList";

const ItemListContainer = ({ greeting }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);

    const asyncFunc = categoryId ? getProductsByCategory : getProducts;
    const param = categoryId ? categoryId : undefined;

    asyncFunc(param)
      .then((data) => setItems(data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
        Cargando catálogo...
      </h2>
    );
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>{greeting}</h1>
      <h2 style={{ textAlign: "center" }}>
        {categoryId ? `Categoría: ${categoryId}` : "Todos los productos"}
      </h2>
      <ItemList products={items} />
    </div>
  );
};

export default ItemListContainer;
