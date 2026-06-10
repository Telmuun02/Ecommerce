import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { resolveImage } from "../data/imageMap";
import { useAuth } from "../context/AuthContext";
import "./Orders.css";

function Orders() {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const loadOrders = async () => {
      try {
        const data = await api.getOrders();

        if (data.success) {
          setOrders(data.orders);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [isLoggedIn, navigate]);

  if (loading) {
    return <p className="orders-page">Ачааллаж байна...</p>;
  }

  return (
    <section className="orders-page">
      <h1 className="section-title">Миний захиалгууд</h1>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <p>Танд одоогоор захиалга байхгүй байна.</p>
          <Link to="/shop" className="primary-btn">
            Дэлгүүр рүү очих
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <article className="order-card" key={order.id}>
              <div className="order-header">
                <div>
                  <h3>Захиалга #{order.id.slice(-6)}</h3>
                  <p>
                    {new Date(order.date).toLocaleString("mn-MN")}
                  </p>
                </div>
                <span className="order-status">{order.status}</span>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item" key={`${order.id}-${item.productId}`}>
                    <img
                      src={resolveImage(item.imageKey)}
                      alt={item.name}
                    />
                    <div>
                      <h4>{item.name}</h4>
                      <p>
                        {item.qty} × ₮{" "}
                        {item.price.toLocaleString("mn-MN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="order-total">
                Нийт: ₮ {order.total.toLocaleString("mn-MN")}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Orders;
