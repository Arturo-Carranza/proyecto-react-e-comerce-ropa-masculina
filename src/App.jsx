import "./App.css";
import NavBar from "./components/NavBar";
import ItemListContainer from "./components/ItemListContainer";

export default function App() {
  return (
    <div className="app">
      <NavBar cartCount={3} />

      <ItemListContainer
        greeting="¡Bienvenido a Good Loking Clothes!"
        subtitle="Encontrá remeras, camisas, jeans y sneakers con estilo."
      />
    </div>
  );
}