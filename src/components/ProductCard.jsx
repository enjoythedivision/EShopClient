import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`}>
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={`${product.artist} — ${product.title} album cover`} width="400" height="400" loading="lazy" />
        ) : (
          <div className="product-artwork">
            <span className="product-artwork-placeholder">No artwork available</span>
          </div>
        )}
        <h3>{product.artist}</h3>
        <p className="product-card-title">{product.title}</p>
      </Link>
      <div className="product-card-meta">
        <span>€{product.price.toFixed(2)}</span>
        {product.stock === 0 && (
          <span className="product-card-stock">Out of stock</span>
        )}
      </div>
    </article>
  );
}
