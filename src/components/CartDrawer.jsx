import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, cartTotal, updateQty, removeFromCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setCartOpen(false);
    if (!user) navigate('/auth?redirect=checkout');
    else navigate('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div onClick={() => setCartOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 3000, opacity: cartOpen ? 1 : 0, pointerEvents: cartOpen ? 'all' : 'none', transition: 'opacity 0.3s', backdropFilter: 'blur(4px)' }} />
      {/* Drawer */}
      <div style={{ position: 'fixed', top: 0, right: cartOpen ? 0 : '-100%', width: 420, height: '100%', background: '#fff', zIndex: 4000, transition: 'right 0.45s cubic-bezier(0.77,0,0.175,1)', display: 'flex', flexDirection: 'column', boxShadow: '-20px 0 60px rgba(124,58,237,0.15)', fontFamily: "'DM Sans', sans-serif" }}>
        {/* Header */}
        <div style={{ padding: '24px 28px', borderBottom: '1px solid #f0e8ff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 700, color: '#1a1a2e' }}>Your Bag</h2>
            <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={() => setCartOpen(false)} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', color: '#9ca3af', lineHeight: 1 }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px' }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🛍️</div>
              <p style={{ fontSize: 16, fontWeight: 500 }}>Your bag is empty</p>
              <p style={{ fontSize: 13, marginTop: 8 }}>Add some glow to your life</p>
              <button onClick={() => { setCartOpen(false); navigate('/products'); }} style={{ marginTop: 20, padding: '12px 28px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>Shop Now</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.productId} style={{ display: 'flex', gap: 14, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #f9f7ff' }}>
                <img src={item.image} alt={item.name} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 12 }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200'} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: 4, lineHeight: 1.3 }}>{item.name}</p>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#7c3aed' }}>₹{item.price}</p>
                  {/* Qty controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e5e7eb', borderRadius: 8, overflow: 'hidden' }}>
                      <button onClick={() => updateQty(item.productId, item.qty - 1)} style={{ width: 30, height: 30, border: 'none', background: '#f9f7ff', cursor: 'pointer', fontSize: 16, fontWeight: 600, color: '#7c3aed' }}>−</button>
                      <span style={{ width: 32, textAlign: 'center', fontSize: 14, fontWeight: 600 }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.productId, item.qty + 1)} style={{ width: 30, height: 30, border: 'none', background: '#f9f7ff', cursor: 'pointer', fontSize: 16, fontWeight: 600, color: '#7c3aed' }}>+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.productId)} style={{ fontSize: 12, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontFamily: "'DM Sans', sans-serif" }}>Remove</button>
                  </div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>₹{item.price * item.qty}</div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: '20px 28px', borderTop: '1px solid #f0e8ff', background: '#faf9ff' }}>
            {cartTotal >= 2000 ? (
              <div style={{ background: '#ecfdf5', color: '#065f46', padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 600, marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center' }}>✅ You get FREE delivery!</div>
            ) : (
              <div style={{ background: '#faf5ff', color: '#7c3aed', padding: '10px 14px', borderRadius: 10, fontSize: 13, fontWeight: 500, marginBottom: 16 }}>Add ₹{2000 - cartTotal} more for FREE delivery 🚚</div>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 18, marginBottom: 16 }}>
              <span>Total</span>
              <span style={{ color: '#7c3aed' }}>₹{cartTotal.toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} style={{ width: '100%', padding: '16px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, transition: 'transform 0.2s' }}
              onMouseEnter={e => e.target.style.transform = 'translateY(-1px)'}
              onMouseLeave={e => e.target.style.transform = 'translateY(0)'}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
