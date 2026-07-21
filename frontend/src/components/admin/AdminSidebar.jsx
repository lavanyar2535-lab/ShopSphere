import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./AdminSidebar.css";

function AdminSidebar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}

      <button
        className="mobile-menu-btn"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>

      {/* Overlay */}

      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      {/* Sidebar */}

      <aside
        className={`admin-sidebar ${
          isOpen ? "sidebar-open" : ""
        }`}
      >

        <div className="sidebar-top">

          <h2>🛒 ShopSphere</h2>

          <nav className="sidebar-links">

            <NavLink
              to="/admin"
              onClick={closeSidebar}
            >
              📊 Dashboard
            </NavLink>

            <NavLink
              to="/admin/products"
              onClick={closeSidebar}
            >
              📦 Products
            </NavLink>

            <NavLink
              to="/admin/orders"
              onClick={closeSidebar}
            >
              🧾 Orders
            </NavLink>

            <NavLink
              to="/admin/users"
              onClick={closeSidebar}
            >
              👥 Users
            </NavLink>

          </nav>

        </div>

        <div className="sidebar-bottom">

          <button
            className="logout-btn"
            onClick={logout}
          >
            🚪 Logout
          </button>

        </div>

      </aside>
    </>
  );
}

export default AdminSidebar;