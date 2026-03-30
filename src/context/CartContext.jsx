import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();
const API = import.meta.env.VITE_API_URL || '/api';

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (user) {
      axios.get(`${API}/cart`).then(r => setCart(r.data)).catch(() => {});
      axios.get(`${API}/wishlist`).then(r => setWishlist(r.data)).catch(() => {});
    } else {
      // Load from localStorage when not logged in
      const local = JSON.parse(localStorage.getItem('lume_cart') || '[]');
      setCart(local);
      setWishlist([]);
    }
  }, [user]);

  const syncLocalCart = (items) => {
    localStorage.setItem('lume_cart', JSON.stringify(items));
  };

  const addToCart = async (product, qty = 1) => {
    if (user) {
      const { data } = await axios.post(`${API}/cart/add`, {
        productId: product._id, name: product.name,
        price: product.price, image: product.images?.[0], qty
      });
      setCart(data);
    } else {
      const updated = [...cart];
      const idx = updated.findIndex(i => i.productId === product._id);
      if (idx > -1) updated[idx].qty += qty;
      else updated.push({ productId: product._id, name: product.name, price: product.price, image: product.images?.[0], qty });
      setCart(updated);
      syncLocalCart(updated);
    }
    setCartOpen(true);
  };

  const updateQty = async (productId, qty) => {
    if (user) {
      const { data } = await axios.put(`${API}/cart/update`, { productId, qty });
      setCart(data);
    } else {
      let updated = [...cart];
      if (qty <= 0) updated = updated.filter(i => i.productId !== productId);
      else { const idx = updated.findIndex(i => i.productId === productId); if (idx > -1) updated[idx].qty = qty; }
      setCart(updated);
      syncLocalCart(updated);
    }
  };

  const removeFromCart = async (productId) => {
    if (user) {
      const { data } = await axios.delete(`${API}/cart/remove/${productId}`);
      setCart(data);
    } else {
      const updated = cart.filter(i => i.productId !== productId);
      setCart(updated);
      syncLocalCart(updated);
    }
  };

  const clearCart = async () => {
    if (user) await axios.delete(`${API}/cart/clear`);
    setCart([]);
    syncLocalCart([]);
  };

  const toggleWishlist = async (product) => {
    if (!user) return false;
    const { data } = await axios.post(`${API}/wishlist/toggle`, {
      productId: product._id, name: product.name,
      price: product.price, image: product.images?.[0]
    });
    setWishlist(data);
    return true;
  };

  const isWishlisted = (productId) => wishlist.some(i => i.productId === productId);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <CartContext.Provider value={{
      cart, wishlist, cartOpen, setCartOpen,
      addToCart, updateQty, removeFromCart, clearCart,
      toggleWishlist, isWishlisted, cartTotal, cartCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
