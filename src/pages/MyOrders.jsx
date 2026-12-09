import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders, deleteOrder } from "../api/orders";

export default function MyOrders({ user }) {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) return;
    let ignore = false;

    async function fetchOrders() {
      try {
        const data = await getOrders();
        if (!ignore) {
          setOrders(data);
          setError("");
        }
      } catch (error) {
        if (!ignore) setError(error.message);
      }
    }

    fetchOrders();

    return () => {
      ignore = true;
    };
  }, [user]);

  async function handleDelete(id) {
    if (isSubmitting || !user?.isAdmin) return;
    if (!window.confirm(`Permanently delete order #${id}? This will not restore stock.`)) return;
    setIsSubmitting(true);
    setError("");
    setMessage("");

    try {
      await deleteOrder(id);
      setOrders((previous) => previous.filter((order) => order.id !== id));
      setMessage("Order deleted.");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!user) {
    return (
      <main className="my-orders container" id="main" tabIndex={-1}>
        <h1>Orders</h1>
        <p><Link to="/login">Sign in</Link> to view your orders.</p>
      </main>
    );
  }

  return (
    <main className="my-orders container" id="main" tabIndex={-1}>
      <h1>{user.isAdmin ? "Manage orders" : "My orders"}</h1>
      {error && <p className="auth-message auth-error" role="alert">{error}</p>}
      {message && <p className="auth-message auth-success" role="status">{message}</p>}
      {orders !== null && orders.length === 0 && !error && <p>No orders yet.</p>}
      <div className="my-orders-list">
        {orders !== null && orders.map((order) => (
          <article className="my-order" key={order.id}>
            <div className="my-order-header">
              <div>
                <h2>Order #{order.id}</h2>
                <p className="my-order-date">
                  {new Date(order.orderDate).toLocaleDateString("en-GB")}
                </p>
              </div>
              <p className="my-order-total">
                <span>Total</span>
                <strong>€{order.totalAmount.toFixed(2)}</strong>
              </p>
            </div>
            {user.isAdmin && (
              <div className="my-order-customer">
                <p>{order.customerName} · {order.email}</p>
                <p>{order.shippingAddress}</p>
              </div>
            )}
            <ul className="my-order-items">
              {order.items.map((item, index) => (
                <li key={index}>
                  <div>
                    <span>{item.productTitle}</span>
                    <small>{item.productArtist}</small>
                  </div>
                  <span>{item.quantity} × €{item.unitPrice.toFixed(2)}</span>
                </li>
              ))}
            </ul>
            {user.isAdmin && (
              <div className="admin-product-actions">
                <button type="button" className="admin-delete" onClick={() => handleDelete(order.id)} disabled={isSubmitting}>
                  Delete order
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
