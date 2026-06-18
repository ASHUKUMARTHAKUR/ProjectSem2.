import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import products from "./components/products";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <div className="hero">
        <h1>Welcome to Amazon Clone</h1>
      </div>

      <div className="products">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}

export default App;