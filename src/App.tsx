import Navbar from "./components/Navbar";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

import "./styles/App.css";

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;