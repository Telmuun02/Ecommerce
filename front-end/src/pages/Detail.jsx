import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/api";
import { normalizeProduct } from "../data/imageMap";
import fallbackProducts from "../data/products";

function Detail({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await api.getProduct(id);

        if (data.success) {
          setProduct(normalizeProduct(data.product));
        } else {
          const fallback = fallbackProducts.find(
            (p) => String(p.id) === String(id)
          );
          setProduct(fallback || null);
        }
      } catch (error) {
        const fallback = fallbackProducts.find(
          (p) => String(p.id) === String(id)
        );
        setProduct(fallback || null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return <p>Ачааллаж байна...</p>;
  }

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return (
    <section className="detail-page">
      <div className="detail-left">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
      </div>

      <div className="detail-right">
        <p className="detail-cat">{product.cat}</p>

        <h1 className="detail-title">{product.name}</h1>

        <h2 className="detail-price">
          ₮ {product.price.toLocaleString("mn-MN")}
        </h2>

        <p className="detail-desc">{product.desc}</p>

        <div className="tags">
          {product.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <button
          className="primary-btn"
          onClick={() => addToCart(product)}
        >
          Сагсанд нэмэх
        </button>
      </div>
    </section>
  );
}

export default Detail;
