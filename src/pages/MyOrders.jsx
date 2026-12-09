import { useEffect, useState } from "react";
import { API_BASE_URL } from "../api/client";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchOrders() {
      const token = sessionStorage.getItem("accessToken");
      const response = await fetch(`${API_BASE_URL}/orders`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok)
        throw new Error("Couldn't fetch your orders. Try again.");
      const data = await response.json();
      setOrders(data);
    }

    fetchOrders().catch((error) => setError(error.message));
  }, []);

  return (
    <main className="my-orders container" id="main" tabIndex={-1}>
      <h1>My orders</h1>
      {error && <p role="alert">{error}</p>}
      {orders.length === 0 && !error && (
        <p>You haven't placed any orders yet.</p>
      )}
      <div className="my-orders-list">
        {orders.map((o) => (
          <article className="my-order" key={o.id}>
            <div>
              <h2>Order #{o.id}</h2>
              <p className="my-order-date">
                Placed on {new Date(o.orderDate).toLocaleDateString("en-GB")}
              </p>
            </div>
            <p className="my-order-total">
              <span>Total</span>
              <strong>€{o.totalAmount.toFixed(2)}</strong>
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
