import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

const parsePrice = (price) => typeof price === "number" ? price : Number(String(price).replace(/[^0-9]/g, ""));

export function CartProvider({ children }) {
const [cart, setCart] = useState(() => {
  try {
    const guardado = localStorage.getItem("cart");
    return guardado ? JSON.parse(guardado) : [];
  } catch (e) {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart));
}, [cart]);

  const addItem = (item, quantity) => {
    setCart((prev) => {
      const existe = prev.find((p) => p.id === item.id);
      if (existe) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        );
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem = (itemId) => {
    setCart((prev) => prev.filter((p) => p.id !== itemId));
  };

  const clear = () => setCart([]);

  const isInCart = (id) => cart.some((p) => p.id === id);

  const totalItems = cart.reduce((acc, p) => acc + p.quantity, 0);

  const totalPrice = cart.reduce((acc, p) => acc + parsePrice(p.price) * p.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clear, isInCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}