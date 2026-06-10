import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import { useAuth } from "./context/AuthContext";
import { api } from "./api/api";
import { normalizeProduct } from "./data/imageMap";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Detail from "./pages/Detail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";

const CART_KEY = "nomad_cart";

function App() {
  const { isLoggedIn } = useAuth();
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem(CART_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    const syncCart = async () => {
      const data = await api.getCart();

      if (data.success && data.cart.length > 0) {
        setCart(data.cart.map(normalizeProduct));
      } else if (cart.length > 0) {
        await api.updateCart(cart);
      }
    };

    syncCart();
  }, [isLoggedIn]);

  const syncCartToServer = async (nextCart) => {
    if (!isLoggedIn) {
      return;
    }

    await api.updateCart(
      nextCart.map((item) => ({ id: item.id, qty: item.qty }))
    );
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      const next = existing
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, qty: item.qty + 1 }
              : item
          )
        : [...prev, { ...product, qty: 1 }];

      syncCartToServer(next);
      return next;
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const next = prev.filter((item) => item.id !== id);
      syncCartToServer(next);
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    syncCartToServer([]);
  };

  const toggleWish = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <Navbar cartCount={cartCount} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/shop"
          element={
            <Shop
              addToCart={addToCart}
              toggleWish={toggleWish}
              wishlist={wishlist}
            />
          }
        />

        <Route
          path="/detail/:id"
          element={<Detail addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
