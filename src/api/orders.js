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

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error creating order.");
  }

  if (response.status === 204) return;
  return response.json();
}
