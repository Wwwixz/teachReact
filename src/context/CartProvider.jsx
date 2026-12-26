import { useState } from "react";
import { CartContext } from "./CartContext";
import useLocalStorage from "../hooks/useLocalStorage";
import { getProduct } from "../services/productsService";

function sanitizeCart(value) {
  if (!Array.isArray(value)) return [];
  const unique = new Map();
  value.forEach((item) => {
    const product = getProduct(item?.id);
    if (
      product?.inStock &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0
    )
      unique.set(product.id, {
        id: product.id,
        quantity: Math.min(item.quantity, 99),
      });
  });
  return [...unique.values()];
}
function sanitizeFavorites(value) {
  return Array.isArray(value)
    ? [...new Set(value.map((id) => getProduct(id)?.id).filter(Boolean))]
    : [];
}
export default function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage("nova.cart", [], sanitizeCart);
  const [favorites, setFavorites] = useLocalStorage(
    "nova.favorites",
    [],
    sanitizeFavorites,
  );
  const [notice, setNotice] = useState("");
  const cart = items.map((item) => ({
    ...getProduct(item.id),
    quantity: item.quantity,
  }));
  function addToCart(product) {
    if (!getProduct(product.id)?.inStock) return;
    setItems((previous) => {
      const found = previous.find((item) => item.id === product.id);
      return found
        ? previous.map((item) =>
            item.id === product.id
              ? { ...item, quantity: Math.min(99, item.quantity + 1) }
              : item,
          )
        : [...previous, { id: product.id, quantity: 1 }];
    });
    setNotice(product.name + " — в корзине");
  }
  function removeFromCart(id) {
    setItems((previous) => previous.filter((item) => item.id !== id));
  }
  function updateQuantity(id, quantity) {
    if (!Number.isInteger(quantity)) return;
    if (quantity <= 0) return removeFromCart(id);
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, quantity: Math.min(99, quantity) } : item,
      ),
    );
  }
  function toggleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((value) => value !== id)
        : [...previous, id],
    );
  }
  return (
    <CartContext.Provider
      value={{
        cart,
        favorites,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleFavorite,
        clearCart: () => setItems([]),
        count: cart.reduce((sum, item) => sum + item.quantity, 0),
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      }}
    >
      {children}
      {notice && (
        <div className="toast" role="status">
          <span>{notice}</span>
          <button
            aria-label="Закрыть уведомление"
            onClick={() => setNotice("")}
          >
            ×
          </button>
        </div>
      )}
    </CartContext.Provider>
  );
}
