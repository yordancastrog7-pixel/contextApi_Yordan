import { products } from "../data/products";
import ProductCard from "./ProductCard";
import "../styles/ProductList.css";

function ProductList() {
  return (
    <section className="product-list">
      <h2>Nuestros Productos</h2>

      <div className="products-container">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductList;