import { createContext, useContext, useState } from "react";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

// Helper porque tu precio viene como "$3.500"
const parsePrice = (price) => Number(String(price).replace(/[^0-9]/g, ""));

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // AGREGAR - inmutable, sin duplicar
  const addItem = (item, quantity) => {
    setCart((prev) => {
      const existe = prev.find((p) => p.id === item.id);
      if (existe) {
        // Si existe, sumo cantidad con .map(), no modifico el original
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + quantity } : p
        );
      }
      // Si no existe, agrego copia con quantity
      return [...prev, { ...item, quantity }];
    });
  };

  const removeItem = (itemId) => {
    setCart((prev) => prev.filter((p) => p.id !== itemId));
  };

  const clear = () => setCart([]);

  const isInCart = (id) => cart.some((p) => p.id === id);

  // Cantidad total: suma de quantities, no cantidad de productos distintos
  const totalItems = cart.reduce((acc, p) => acc + p.quantity, 0);

  // Total en plata
  const totalPrice = cart.reduce((acc, p) => acc + parsePrice(p.price) * p.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addItem, removeItem, clear, isInCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}