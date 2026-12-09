import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts, getProduct, createProduct, updateProduct, deleteProduct, restockProduct } from "../api/products";

const emptyForm = {
  title: "", artist: "", description: "", price: "", stock: "0",
  imageUrl: "", productCategory: "Rock",
};

export default function AdminProducts({ user }) {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user?.isAdmin) return;

    async function loadProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      }
    }

    loadProducts();
  }, [user?.isAdmin]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function cancelEdit() {
    setEditingId(null);
    setFormData(emptyForm);
  }

  function startEdit(product) {
    setEditingId(product.id);
    setFormData({
      title: product.title,
      artist: product.artist,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl || "",
      productCategory: product.productCategory,
    });
    setError("");
    setMessage("");
    document.getElementById("admin-title").focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (isSubmitting || !user?.isAdmin) return;
    setIsSubmitting(true);
    setError("");
    setMessage("");

    const productData = {
      title: formData.title,
      artist: formData.artist,
      description: formData.description,
      price: Number(formData.price),
      imageUrl: formData.imageUrl,
      productCategory: formData.productCategory,
    };

    try {
      if (editingId !== null) {
        const updated = await updateProduct(editingId, productData);
        setProducts((previous) => previous.map((product) =>
          product.id === editingId ? updated : product,
        ));
        setMessage("Product updated.");
      } else {
        productData.stock = Number(formData.stock);
        const created = await createProduct(productData);
        setProducts((previous) => [...previous, created]);
        setMessage("Product added.");
      }
      cancelEdit();
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDelete(product) {
    if (isSubmitting || !user?.isAdmin) return;
    if (!window.confirm(`Delete "${product.title}"?`)) return;
    setIsSubmitting(true);
    setError("");
    setMessage("");

    try {
      await deleteProduct(product.id);
      setProducts((previous) => previous.filter((item) => item.id !== product.id));
      if (editingId === product.id) cancelEdit();
      setMessage("Product deleted.");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRestock(e, product) {
    e.preventDefault();
    if (isSubmitting || !user?.isAdmin) return;
    const form = e.currentTarget;
    const quantity = Number(form.elements.quantity.value);
    if (!Number.isInteger(quantity) || quantity <= 0) return;
    setIsSubmitting(true);
    setError("");
    setMessage("");

    let stockWasAdded = false;
    try {
      await restockProduct(product.id, quantity);
      stockWasAdded = true;
      form.reset();
      setMessage("Stock added successfully.");
      const updated = await getProduct(product.id);
      setProducts((previous) => previous.map((item) =>
        item.id === product.id ? updated : item,
      ));
    } catch (error) {
      if (stockWasAdded) {
        setError("Stock was added, but the displayed quantity could not be refreshed. Refresh the page to see the current stock. Do not repeat the restock for this quantity.");
      } else {
        setError(error.message);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  let submitButtonText = "Add product";
  if (editingId !== null) {
    submitButtonText = "Save changes";
  }
  if (isSubmitting) {
    submitButtonText = "Please wait…";
  }

  if (!user?.isAdmin) {
    return (
      <main className="admin-products container" id="main" tabIndex={-1}>
        <h1>Admin access required</h1>
        <p>Sign in with an admin account to manage products.</p>
        <Link to="/login">Go to login</Link>
      </main>
    );
  }

  return (
    <main className="admin-products container" id="main" tabIndex={-1}>
      <h1>Manage products</h1>
      {error && <p className="auth-message auth-error" role="alert">{error}</p>}
      {message && <p className="auth-message auth-success" role="status">{message}</p>}
      <div className="admin-products-layout">
        <section aria-labelledby="product-form-title">
          <h2 id="product-form-title">{editingId !== null ? "Edit product" : "Add product"}</h2>
          <form onSubmit={handleSubmit}>
            <fieldset disabled={isSubmitting} className="admin-product-fields">
              <label htmlFor="admin-title">Title</label>
              <input id="admin-title" name="title" value={formData.title} onChange={handleChange} required maxLength={150} />
              <label htmlFor="admin-artist">Artist</label>
              <input id="admin-artist" name="artist" value={formData.artist} onChange={handleChange} required maxLength={100} />
              <label htmlFor="admin-description">Description</label>
              <textarea id="admin-description" name="description" value={formData.description} onChange={handleChange} maxLength={1000} rows={4} />
              <label htmlFor="admin-price">Price (€)</label>
              <input id="admin-price" name="price" type="number" min="0.01" max="99999.99" step="0.01" value={formData.price} onChange={handleChange} required />
              {editingId === null && (
                <>
                  <label htmlFor="admin-stock">Initial stock</label>
                  <input id="admin-stock" name="stock" type="number" min="0" max="2147483647" step="1" value={formData.stock} onChange={handleChange} required />
                </>
              )}
              <label htmlFor="admin-image">Artwork URL</label>
              <input id="admin-image" name="imageUrl" type="url" required placeholder="https://example.com/cover.jpg" value={formData.imageUrl} onChange={handleChange} />
              <label htmlFor="admin-category">Category</label>
              <select id="admin-category" name="productCategory" value={formData.productCategory} onChange={handleChange}>
                <option value="Rock">Rock</option>
                <option value="Metal">Metal</option>
                <option value="Jazz">Jazz</option>
                <option value="HipHop">Hip hop</option>
                <option value="Electronic">Electronic</option>
              </select>
              <div className="admin-product-actions">
                <button type="submit">{submitButtonText}</button>
                {editingId !== null && <button type="button" onClick={cancelEdit}>Cancel</button>}
              </div>
            </fieldset>
          </form>
        </section>
        <section aria-labelledby="product-list-title">
          <h2 id="product-list-title">Products ({products.length})</h2>
          <div className="admin-product-list">
            {products.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <div>
                  <h3>{product.title}</h3>
                  <p>{product.artist}</p>
                  <p>€{product.price.toFixed(2)} · Stock: {product.stock}</p>
                </div>
                <div className="admin-product-actions">
                  <button type="button" onClick={() => startEdit(product)} disabled={isSubmitting}>Edit</button>
                  <button type="button" className="admin-delete" onClick={() => handleDelete(product)} disabled={isSubmitting}>Delete</button>
                </div>
                <form className="admin-restock" onSubmit={(e) => handleRestock(e, product)}>
                  <label htmlFor={`restock-${product.id}`}>Add stock</label>
                  <input id={`restock-${product.id}`} name="quantity" type="number" min="1" max="2147483647" step="1" defaultValue="1" required disabled={isSubmitting} />
                  <button type="submit" disabled={isSubmitting}>Restock</button>
                </form>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
