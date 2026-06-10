
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <img
          src="/favicon.svg"
          alt="Nomad icon"
          className="hero-mark"
        />
        <p className="hero-eyebrow">
          Шинэ цуглуулга · 2025
        </p>

        <h1 className="hero-title">
          Монгол Premium Shop
        </h1>

        <p className="hero-sub">
          Монгол уламжлал ба орчин
          үеийн загварын нэгдэл.
        </p>

        <Link
          to="/shop"
          className="primary-btn"
        >
          Shop Now
        </Link>
      </div>
    </section>
  );
}

export default Home;