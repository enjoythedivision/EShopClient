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

// These functions are reserved for the future admin interface.
export async function deleteProduct(id) {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error deleting product.");
  }
}

export async function createProduct(productData) {
  const response = await fetch(`${API_BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error creating product.");
  }

  if (response.status === 204) return;
  return response.json();
}

export async function updateProduct(id, productData) {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Error updating product.");
  }

  if (response.status === 204) return;
  return response.json();
}
