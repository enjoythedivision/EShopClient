import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import Loading from "../components/Loading";
import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Ignore this response if we have already left the page.
    let ignore = false;

    async function loadData() {
      try {
        const data = await getProducts();
        if (!ignore) {
          setProducts(data);
          setError("");
        }
      } catch (error) {
        if (!ignore) {
          setProducts([]);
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
  }, []);
  if (isLoading) return <Loading />;
  const categories = [...new Set(products.map(p => p.productCategory))];
  const featuredRecord = products.find(product => product.imageUrl && product.stock > 0)
    ?? products.find(product => product.imageUrl);

  return (
    <main className="home container" id="main" tabIndex={-1}>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero-copy">
          {featuredRecord && <span className="home-hero-badge">Pick of the month</span>}
          <h1 id="hero-title">{featuredRecord ? featuredRecord.artist : "Browse the catalogue"}</h1>
          {featuredRecord && <p className="home-hero-album">{featuredRecord.title}</p>}
          <Link className="home-hero-link" to={featuredRecord ? `/products/${featuredRecord.id}` : "/products"}>
            {featuredRecord ? "View record" : "Browse records"}
          </Link>
        </div>
        {featuredRecord ? (
          <Link className="home-hero-record" to={`/products/${featuredRecord.id}`}>
            <img
              src={featuredRecord.imageUrl}
              alt={`${featuredRecord.artist} — ${featuredRecord.title} album cover`}
              width="600"
              height="600"
              fetchPriority="high"
            />
            <span className="home-hero-record-caption">
              <span>€{featuredRecord.price.toFixed(2)}</span>
            </span>
          </Link>
        ) : (
          <div className="home-hero-photo">
            <img
              src="/images/vinyl-turntable.jpg"
              alt="Black and white close-up of a vinyl record on a turntable"
              width="1200"
              height="800"
              fetchPriority="high"
            />
          </div>
        )}
      </section>
      {categories.length > 0 && (
        <nav className="home-genres" aria-label="Record genres">
          <h2 className="home-genres-label">Browse by category</h2>
          <div className="category-links">
            {categories.map((category) => (
              <Link key={category} to={`/category/${encodeURIComponent(category)}`}>{category}</Link>
            ))}
          </div>
        </nav>
      )}
      <section aria-labelledby="collection-title">
        <div className="home-collection-heading">
          <h2 id="collection-title">The collection</h2>
          <Link to="/products">All records</Link>
        </div>
        {error && <p role="alert">{error}</p>}
        <ProductGrid products={products.slice(0, 8)} />
      </section>
    </main>
  );
}
