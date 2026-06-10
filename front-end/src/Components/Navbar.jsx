import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar({ cartCount }) {
  const { isLoggedIn, user, logout } = useAuth();

  return (
    <nav className="nav">
      <Link to="/" className="logo">
        NOMAD
      </Link>

      <div className="nav-links">
        <Link to="/">Нүүр</Link>
        <Link to="/shop">Дэлгүүр</Link>
        <Link to="/cart">🛍 Сагс ({cartCount})</Link>

        {isLoggedIn ? (
          <>
            <Link to="/orders">Захиалга</Link>
            <span className="nav-user">Hi, {user?.name}</span>
            <button type="button" onClick={logout}>
              Гарах
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
