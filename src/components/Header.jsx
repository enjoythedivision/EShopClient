import { Link, NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Header({ cartItems }) {
  function handleLogout() {
    sessionStorage.removeItem("accessToken");
  }

  return (
    <header className="site-header container">
      <Link className="wordmark" to="/" aria-label="Eshop home">E-shop</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" className="nav-link" end>Home</NavLink>
        <NavLink to="/products" className="nav-link">Records</NavLink>
        <NavLink to="/cart" className="nav-link">Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})</NavLink>
        <button type="button" className="logout-button" aria-label="Logout" title="Logout" onClick={handleLogout}>
          <LogOut size={22} aria-hidden="true" />
        </button>
      </nav>
    </header>
  )
}
