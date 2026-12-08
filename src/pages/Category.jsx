import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";
import { getProductsByCategory } from "../api/products";

export default function Category() {
  const { category } = useParams();
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Ignore this response if we have already left the page.
    let ignore = false;

    async function loadData() {
      setIsLoading(true);
      setError("");
      try {
        const data = await getProductsByCategory(category);
        if (!ignore) {
          setResults(data);
          setError("");
        }
      } catch (error) {
        if (!ignore) {
          setResults([]);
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
  }, [category]);
  if (isLoading) return <Loading />;

  return (
    <main className="products container" id="main">
      <h1>{category}</h1>
      {error && <p role="alert">{error}</p>}
      <ProductGrid products={results} />
    </main>
  );
}
