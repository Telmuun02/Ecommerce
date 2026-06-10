import { useEffect, useState } from "react";
import { api } from "../api/api";
import { normalizeProduct } from "../data/imageMap";
import fallbackProducts from "../data/products";
import ProductCard from "../Components/ProductCard";

function Shop({ addToCart, toggleWish, wishlist }) {
  const [filter, setFilter] = useState("Бүгд");
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await api.getProducts();

        if (data.success && data.products.length > 0) {
          setProducts(data.products.map(normalizeProduct));
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts =
    filter === "Бүгд"
      ? products
      : products.filter((p) => p.cat === filter);

  const categories = [
    "Бүгд",
    ...new Set(products.map((product) => product.cat)),
  ];

  if (loading) {
    return (
      <section className="shop-page">
        <h1 className="section-title">Бүтээгдэхүүн</h1>
        <p>Ачааллаж байна...</p>
      </section>
    );
  }

  return (
    <section className="shop-page">
      <h1 className="section-title">Бүтээгдэхүүн</h1>

      <div className="filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={filter === cat ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
            toggleWish={toggleWish}
            wishlist={wishlist}
          />
        ))}
      </div>
    </section>
  );
}

export default Shop;
