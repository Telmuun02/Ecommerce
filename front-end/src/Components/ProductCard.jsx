import { Link } from "react-router-dom";

function ProductCard({product, addToCart, toggleWish,wishlist}) {
  return (
    <div className="product-card">
      <Link
        to={`/detail/${product.id}`}
        className="product-image"
      >
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-info">
        <p className="product-cat">
          {product.cat}
        </p>

        <h3 className="product-name">
          {product.name}
        </h3>

        <h4 className="product-price">
          ₮{" "}
          {product.price.toLocaleString(
            "mn-MN"
          )}
        </h4>

        <div className="product-tags">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="tag"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="product-actions">
          <button
            className="cart-btn"
            onClick={() =>
              addToCart(product)
            }
          >
            Сагс +
          </button>

          <button
            className="wish-btn"
            onClick={() =>
              toggleWish(product.id)
            }
          >
            {wishlist.includes(
              product.id
            )
              ? "♥"
              : "♡"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
