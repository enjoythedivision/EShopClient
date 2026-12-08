import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api/products.js";

export default function Product({ addToCart }) {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Ignore this response if we have already left the page.
    let ignore = false;

    async function loadData() {
      setIsLoading(true);
      setError("");
      try {
        const data = await getProduct(id);
        if (!ignore) {
          setProduct(data);
          setError("");
        }
      } catch (error) {
        if (!ignore) {
          setProduct(null);
          setError(error.message);
        }
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadData();

    return () => {
      ignore = true;
    };
  }, [id]);

  return (
    <main className="product-page container" id="main" tabIndex={-1}>
      <Link className="product-back" to="/products">
        Back to records
      </Link>

      {error ? (
        <p role="alert">{error}</p>
      ) : isLoading || !product ? (
        <p>Loading product...</p>
      ) : (
        <article className="product-detail">
          <div className="product-artwork">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.title}
              />
            ) : (
              <span className="product-artwork-placeholder">
                No artwork available
              </span>
            )}
          </div>

          <div className="product-info">
            <Link to={`/category/${encodeURIComponent(product.productCategory)}`}>{product.productCategory}</Link>
            <h1>{product.title}</h1>
            <p className="product-artist">{product.artist}</p>
            <p className="product-price">€{product.price.toFixed(2)}</p>

            <div className="product-description">
              <h2>Description</h2>
              <p>{product.description}</p>
            </div>

            <button className="product-button" disabled={product.stock === 0} onClick={() => addToCart(product)}>
              {product.stock === 0 ? "Out of stock" : "Add to cart"}
            </button>

            <dl className="product-facts">
              <div>
                <dt>Availability</dt>
                <dd>
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </dd>
              </div>
            </dl>
          </div>
        </article>
      )}
    </main>
  );
}
