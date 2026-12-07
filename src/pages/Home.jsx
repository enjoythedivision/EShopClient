import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";

export default function Home({ products, error }) {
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
          <Link className="home-hero-link" to="/products">
            Shop all records <span aria-hidden="true">→</span>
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
              <span>View record <span aria-hidden="true">↗</span></span>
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
      <h2 className="home-products-heading">The collection</h2>
      {error && <p role="alert">{error}</p>}
      <ProductGrid products={products.slice(0, 8)} />
      <Link className="view-all" to="/products">
        View all products →
      </Link>
      <section className="home-categories">
        <h2>Browse by category</h2>
        <div className="category-links">
          {categories.map((category) => (
            <Link key={category} to={`/category/${category}`}>{category}</Link>
          ))}
        </div>
      </section>
    </main>
  );
}
