import { Link, NavLink } from "react-router-dom";

export default function Header({ cartItems }) {
  return (
    <header className="site-header container">
      <Link className="wordmark" to="/" aria-label="Eshop home">E-shop</Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" className="nav-link" end>Home</NavLink>
        <NavLink to="/products" className="nav-link">Records</NavLink>
        <NavLink to="/cart" className="nav-link">Cart ({cartItems.reduce((total, item) => total + item.quantity, 0)})</NavLink>
      </nav>
    </header>
  )
}
