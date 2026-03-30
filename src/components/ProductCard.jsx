import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [hovering, setHovering] = useState(false);
  const wishlisted = isWishlisted(product._id);

  const handleAdd = async (e) => {
    e.stopPropagation();
    setAdding(true);
    await addToCart(product);
    setTimeout(() => setAdding(false), 1000);
  };

  const handleWishlist = async (e) => {
    e.stopPropagation();
    if (!user) { navigate('/auth'); return; }
    await toggleWishlist(product);
  };

  const discountPct = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div
      onClick={() => navigate(`/products/${product._id}`)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.35s', transform: hovering ? 'translateY(-8px)' : 'none', boxShadow: hovering ? '0 24px 48px rgba(124,58,237,0.15)' : '0 4px 20px rgba(0,0,0,0.05)', position: 'relative', display: 'flex', flexDirection: 'column', fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* Badges */}
      <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', flexDirection: 'column', gap: 6, zIndex: 2 }}>
        {product.isBestseller && <span style={{ background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, letterSpacing: 0.5 }}>BESTSELLER</span>}
        {product.isNew && <span style={{ background: '#10b981', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, letterSpacing: 0.5 }}>NEW</span>}
        {discountPct > 0 && <span style={{ background: '#fef3c7', color: '#d97706', fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>{discountPct}% OFF</span>}
      </div>
      {/* Wishlist btn */}
      <button onClick={handleWishlist} style={{ position: 'absolute', top: 12, right: 12, zIndex: 2, background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)', transition: 'transform 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
        <svg width="16" height="16" fill={wishlisted ? '#d946ef' : 'none'} stroke={wishlisted ? '#d946ef' : '#6b7280'} strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', height: 260 }}>
        <img src={product.images?.[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: hovering ? 'scale(1.08)' : 'scale(1)' }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600'} />
      </div>
      {/* Info */}
      <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <p style={{ fontSize: 12, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{product.category}</p>
        <h3 style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', lineHeight: 1.4, flex: 1, marginBottom: 10 }}>{product.name}</h3>
        {/* Rating */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
          <div style={{ background: product.rating >= 4 ? '#10b981' : '#f59e0b', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 7px', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 3 }}>
            ★ {product.rating}
          </div>
          <span style={{ fontSize: 11, color: '#9ca3af' }}>({product.reviewCount})</span>
        </div>
        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: '#1a1a2e' }}>₹{product.price.toLocaleString()}</span>
          {product.originalPrice && <span style={{ fontSize: 13, color: '#9ca3af', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>}
        </div>
        {/* Add to cart */}
        <button onClick={handleAdd} style={{ width: '100%', padding: '12px', background: adding ? '#10b981' : 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase', transition: 'all 0.3s', fontFamily: "'DM Sans', sans-serif" }}>
          {adding ? '✓ Added to Bag' : 'Add to Bag'}
        </button>
      </div>
    </div>
  );
}
