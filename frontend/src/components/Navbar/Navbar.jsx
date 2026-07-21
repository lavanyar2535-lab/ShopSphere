import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">ShopSphere</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>Cart</li>
        <li>Orders</li>
        <li>Profile</li>
      </ul>
    </nav>
  );
}

export default Navbar;