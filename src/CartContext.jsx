import { createContext, useContext, useState } from 'react';

const CartCtx = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  const addToCart = (item) => {
    setCart(prev => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
  };

  const changeQty = (id, delta) => {
    setCart(prev => {
      const next = { ...prev, [id]: (prev[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  };

  const removeItem = (id) => {
    setCart(prev => { const n = { ...prev }; delete n[id]; return n; });
  };

  const clearCart = () => setCart({});

  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <CartCtx.Provider value={{ cart, addToCart, changeQty, removeItem, clearCart, totalCount }}>
      {children}
    </CartCtx.Provider>
  );
}

export const useCart = () => useContext(CartCtx);
