import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "../ItemList/ItemList";
import { Spinner } from "react-bootstrap";
import Hero from "../Hero/Hero";

const ItemListContainer = ({ greeting }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    //1. CONECTAR A NUESTRA COLECCIÓN DE FIREBASE
    const prodCollection = categoryId
      ? query(collection(db, "products"), where("category", "==", categoryId))
      : collection(db, "products");

    //2. PEDIR LOS DATOS DE FIREBASE
    getDocs(prodCollection)
      .then((snapshot) => {
        // Mapeamos el id del documento de Firebase
        const productsList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setItems(productsList);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
        Cargando catálogo...
        <Spinner variant="dark" animation="border" style={{ marginLeft: "10px" }}/>
      </h2>
    );
  }

  // useEffect(() => {
  //   setLoading(true);

  //   const asyncFunc = categoryId ? getProductsByCategory : getProducts;
  //   const param = categoryId ? categoryId : undefined;

  //   asyncFunc(param)
  //     .then((data) => setItems(data))
  //     .catch((e) => console.error(e))
  //     .finally(() => setLoading(false));
  // }, [categoryId]);

  // if (loading) {
  //   return (
  //     <h2 style={{ textAlign: "center", marginTop: "2rem" }}>
  //       Cargando catálogo...
  //     </h2>
  //   );
  // }

return (
  <>
    {!categoryId && <Hero />}
    <div style={{ padding: "1rem" }} id="productos">
      {categoryId && <h1>{greeting}</h1>}
      <h2 style={{ textAlign: "center" }}>
        {categoryId ? `Categoría: ${categoryId}` : "Todos los productos"}
      </h2>
      <ItemList products={items} />
    </div>
  </>
);
};

export default ItemListContainer;
