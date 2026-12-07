import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer container">
      <span>E-shop</span>
      <nav className="footer-links" aria-label="Shop information">
        <Link to="/info/shipping">Shipping</Link>
        <Link to="/info/returns">Returns</Link>
        <Link to="/info/privacy">Privacy</Link>
        <Link to="/info/terms">Terms</Link>
      </nav>
      <small>© {new Date().getFullYear()}</small>
    </footer>
  )
}
