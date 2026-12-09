import { checkSession } from "./checkSession";
import { API_BASE_URL } from "./client";

export async function createOrder(order) {
  const token = sessionStorage.getItem("accessToken");

  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(order),
  });

  checkSession(response, token);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error creating order.");
  }

  if (response.status === 204) return;
  return response.json();
}

export async function getOrders() {
  const token = sessionStorage.getItem("accessToken");
  const response = await fetch(`${API_BASE_URL}/orders`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  checkSession(response, token);

  if (!response.ok) {
    throw new Error("Could not load orders. Please check that you are signed in.");
  }

  return response.json();
}

export async function deleteOrder(id) {
  const token = sessionStorage.getItem("accessToken");
  const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  checkSession(response, token);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Could not delete order.");
  }
}
