export const CART_STORAGE_KEY = "eshop.cart.v1";

export function restoreCart(storage) {
  try {
    const items = JSON.parse(storage.getItem(CART_STORAGE_KEY));
    if (!Array.isArray(items)) return [];
    const ids = new Set();
    return items.filter((item) => {
      if (!item || !["string", "number"].includes(typeof item.id) ||
          typeof item.title !== "string" ||
          !Number.isFinite(item.price) || item.price < 0 ||
          !Number.isSafeInteger(item.quantity) || item.quantity < 1 || ids.has(item.id)) return false;
      ids.add(item.id);
      return true;
    });
  } catch {
    return [];
  }
}
