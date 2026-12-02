import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import ItemListContainer from "./components/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./components/ItemDetailContainer/ItemDetailContainer";

function App() {
  return (
    <>
      <NavBar />
      <ItemDetailContainer productId="1" />
      <ItemListContainer greeting="Bienvenidos a ME - DECO & AROMAS" />
    </>
  );
}

export default App;