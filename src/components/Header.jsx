import { Link, NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Header({ cartItems, user, setUser }) {
  function handleLogout() {
    sessionStorage.removeItem("accessToken");
    setUser(null);
  }

  return (
    <header className="site-header container">
      <Link className="wordmark" to="/" aria-label="Eshop home">E-shop</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" className="nav-link" end>Home</NavLink>
        <NavLink to="/products" className="nav-link">Records</NavLink>
        <NavLink to="/cart" className="nav-link">Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})</NavLink>
        {!user && <NavLink to="/login" className="nav-link">Login</NavLink>}
        {user?.isAdmin && (
          <NavLink to="/admin/products" className="nav-link">Manage products</NavLink>
        )}
        {user && (
          <NavLink to={user.isAdmin ? "/admin/orders" : "/my-orders"} className="nav-link">
            {user.isAdmin ? "Manage orders" : "My Orders"}
          </NavLink>
        )}
        {user && (
          <button type="button" className="logout-button" aria-label="Logout" title="Logout" onClick={handleLogout}>
            <LogOut size={22} aria-hidden="true" />
          </button>
        )}
      </nav>
    </header>
  )
}
