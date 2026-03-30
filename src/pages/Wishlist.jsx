import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
        <div style={{ fontSize: 64 }}>🤍</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: '#1a1a2e' }}>Sign in to see your Wishlist</h2>
        <button onClick={() => navigate('/auth')} style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Sign In</button>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '80vh' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 5%' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>My Wishlist</h1>
        <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 32 }}>{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</p>

        {wishlist.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🤍</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>Your wishlist is empty</h3>
            <p style={{ color: '#9ca3af', marginBottom: 28 }}>Save items you love for later</p>
            <button onClick={() => navigate('/products')} style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Explore Products</button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 24 }}>
            {wishlist.map(item => (
              <div key={item.productId} style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #f0e8ff' }}>
                <div style={{ position: 'relative', height: 220, overflow: 'hidden', cursor: 'pointer' }} onClick={() => navigate(`/products/${item.productId}`)}>
                  <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600'} />
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <p style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', marginBottom: 8 }}>{item.name}</p>
                  <p style={{ fontSize: 16, fontWeight: 800, color: '#7c3aed', marginBottom: 14 }}>₹{item.price?.toLocaleString()}</p>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button onClick={() => navigate(`/products/${item.productId}`)} style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 12, fontFamily: "'DM Sans', sans-serif" }}>View</button>
                    <button onClick={() => toggleWishlist({ _id: item.productId, images: [item.image], name: item.name, price: item.price })} style={{ padding: '10px 14px', background: '#fdf2f8', color: '#d946ef', border: '1.5px solid #f0e8ff', borderRadius: 10, cursor: 'pointer', fontSize: 16 }}>🗑️</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
