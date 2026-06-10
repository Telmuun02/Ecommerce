import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { useAuth } from "../context/AuthContext";
import "./Cart.css";

function Cart({ cart, removeFromCart, clearCart }) {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleCheckout = async () => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const data = await api.placeOrder(
        cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty,
          imageKey: item.imageKey,
        }))
      );

      if (!data.success) {
        throw new Error(data.message || "Checkout failed");
      }

      clearCart();
      setMessage("Захиалга амжилттай бүртгэгдлээ!");
      setTimeout(() => navigate("/orders"), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="cart-page">
      <h1 className="section-title">Таны сагс</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Сагс хоосон байна 🛍</h2>
          <p>Бараа сонгоод сагсандаа нэмээрэй.</p>
          <Link to="/shop" className="primary-btn">
            Дэлгүүр рүү очих
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-left">
                  <div className="cart-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div>
                    <h3>{item.name}</h3>
                    <p>
                      {item.qty} × ₮{" "}
                      {item.price.toLocaleString("mn-MN")}
                    </p>
                  </div>
                </div>

                <div className="cart-right">
                  <h3>
                    ₮{" "}
                    {(item.price * item.qty).toLocaleString("mn-MN")}
                  </h3>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Хасах
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Нийт дүн:</h2>
            <h1>₮ {totalPrice.toLocaleString("mn-MN")}</h1>

            {error && <p className="form-error">{error}</p>}
            {message && <p className="form-success">{message}</p>}

            <button
              className="primary-btn"
              onClick={handleCheckout}
              disabled={loading}
            >
              {loading
                ? "Захиалга бүртгэж байна..."
                : isLoggedIn
                  ? "Checkout"
                  : "Нэвтрэх шаардлагатай"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;
