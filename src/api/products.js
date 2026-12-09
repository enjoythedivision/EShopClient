import { checkSession } from "./checkSession";
import { API_BASE_URL } from "./client";

export async function getProducts() {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: "GET",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error fetching products.");
  }

  return response.json();
}

export async function getProduct(id) {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
    method: "GET",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error fetching product.");
  }

  return response.json();
}

export async function getProductsByCategory(category) {
  const response = await fetch(`${API_BASE_URL}/products/category/${encodeURIComponent(category)}`, {
    method: "GET",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error fetching products.");
  }

  return response.json();
}

// Admin actions send the token so the API can check the user's role.
export async function deleteProduct(id) {
  const token = sessionStorage.getItem("accessToken");
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  checkSession(response, token);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error deleting product.");
  }
}

export async function createProduct(productData) {
  const token = sessionStorage.getItem("accessToken");
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(productData),
  });

  checkSession(response, token);

  if (response.status === 400) {
    const data = await response.json();
    const messages = Object.values(data.errors || {});
    throw new Error(messages.flat().join(" ") || "Please check the product details.");
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error creating product.");
  }

  if (response.status === 204) return;
  return response.json();
}

export async function updateProduct(id, productData) {
  const token = sessionStorage.getItem("accessToken");
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(productData),
  });

  checkSession(response, token);

  if (response.status === 400) {
    const data = await response.json();
    const messages = Object.values(data.errors || {});
    throw new Error(messages.flat().join(" ") || "Please check the product details.");
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error updating product.");
  }

  if (response.status === 204) return;
  return response.json();
}

export async function restockProduct(id, quantity) {
  const token = sessionStorage.getItem("accessToken");
  const response = await fetch(`${API_BASE_URL}/products/${id}/restock?quantity=${quantity}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  checkSession(response, token);

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Could not restock product.");
  }
}
