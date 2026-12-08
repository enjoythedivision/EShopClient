import { useEffect, useState } from "react";
import { API_BASE_URL } from "../api/client";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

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

    fetchOrders();
  }, []);

  return (
    <>
      {orders.map((o) => (
        <div key={o.id}>
          <h2>Order #{o.id}</h2>
          <p>Date: {o.orderDate}</p>
          <p>Total: €{o.totalAmount.toFixed(2)}</p>
        </div>
      ))}
    </>
  );
}
