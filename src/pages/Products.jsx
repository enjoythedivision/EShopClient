import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import Loading from "../components/Loading";
import ProductGrid from "../components/ProductGrid";

export default function Products() {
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
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  if (isLoading) return <Loading />;

  const categories = [...new Set(products.map(product => String(product.productCategory)))];

  const visibleProducts = products.filter(
    (product) =>
      category === "" || product.productCategory === category,
  );

  if (sort === "ascending") {
    visibleProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "descending") {
    visibleProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="products container" id="main" tabIndex={-1}>
      <div className="page-heading">
        <h1>All records</h1>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="product-filters">
        <fieldset className="product-category-filter">
          <legend>Category</legend>
          <div className="product-category-options">
            {["", ...categories].map((value) => (
              <label key={value}>
                <input
                  type="radio"
                  name="record-category"
                  value={value}
                  checked={category === value}
                  onChange={(event) => setCategory(event.target.value)}
                />
                {value || "All categories"}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="product-filter-control">
          <label htmlFor="record-price-order">Price order</label>
          <select id="record-price-order" value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="">Default</option>
            <option value="ascending">Low to high</option>
            <option value="descending">High to low</option>
          </select>
        </div>
      </div>
      <ProductGrid products={visibleProducts} />
    </main>
  );
}
