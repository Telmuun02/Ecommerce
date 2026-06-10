import Navbar from "./Navbar";

function Layout({children,cartCount}) {
  return (
    <div className="app">
      <Navbar cartCount={cartCount} />

      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
