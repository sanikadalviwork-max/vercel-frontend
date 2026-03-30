import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';

const API = import.meta.env.VITE_API_URL || '/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('desc');
  const [adding, setAdding] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, title: '', body: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const [pincode, setPincode] = useState('');
  const [delivery, setDelivery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    Promise.all([
      axios.get(`${API}/products/${id}`),
      axios.get(`${API}/reviews/${id}`)
    ]).then(([p, r]) => {
      setProduct(p.data);
      setReviews(r.data);
      axios.get(`${API}/products?category=${p.data.category}&limit=4`).then(rel => setRelated(rel.data.products?.filter(x => x._id !== id).slice(0, 4) || []));
    }).catch(() => navigate('/products'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = async () => {
    setAdding(true);
    await addToCart(product, qty);
    setTimeout(() => setAdding(false), 1500);
  };

  const handleBuyNow = async () => {
    await addToCart(product, qty);
    if (!user) navigate('/auth?redirect=checkout');
    else navigate('/checkout');
  };

  const checkDelivery = () => {
    if (pincode.length === 6) setDelivery(`✅ Delivery available in 3-5 days to ${pincode}`);
    else setDelivery('❌ Enter valid 6-digit pincode');
  };

  const submitReview = async () => {
    if (!user) { navigate('/auth'); return; }
    setSubmittingReview(true);
    try {
      const { data } = await axios.post(`${API}/reviews`, { productId: id, ...newReview, userName: user.name });
      setReviews([data, ...reviews]);
      setNewReview({ rating: 5, title: '', body: '' });
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
    finally { setSubmittingReview(false); }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', fontFamily: "'DM Sans', sans-serif", color: '#9ca3af', fontSize: 18 }}>Loading...</div>;
  if (!product) return null;

  const disc = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Breadcrumb */}
      <div style={{ padding: '16px 5%', fontSize: 13, color: '#9ca3af' }}>
        <span onClick={() => navigate('/')} style={{ cursor: 'pointer', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color='#7c3aed'} onMouseLeave={e => e.target.style.color='#9ca3af'}>Home</span>
        <span style={{ margin: '0 8px' }}>›</span>
        <span onClick={() => navigate(`/products?category=${product.category}`)} style={{ cursor: 'pointer', textTransform: 'capitalize', transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color='#7c3aed'} onMouseLeave={e => e.target.style.color='#9ca3af'}>{product.category}</span>
        <span style={{ margin: '0 8px' }}>›</span>
        <span style={{ color: '#374151' }}>{product.name}</span>
      </div>

      {/* Main Product */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, padding: '20px 5% 60px', maxWidth: 1200, margin: '0 auto' }}>
        {/* Image */}
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', aspectRatio: '1', background: '#f9f7ff' }}>
            <img src={product.images?.[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600'} />
            {product.isBestseller && <span style={{ position: 'absolute', top: 16, left: 16, background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', fontSize: 11, fontWeight: 700, padding: '4px 12px', borderRadius: 20 }}>BESTSELLER</span>}
            {disc > 0 && <span style={{ position: 'absolute', top: 16, right: 16, background: '#fef3c7', color: '#d97706', fontSize: 13, fontWeight: 700, padding: '6px 12px', borderRadius: 20 }}>{disc}% OFF</span>}
          </div>
          {/* Trust badges */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 20 }}>
            {[['🌿', 'Cruelty Free'], ['🧪', 'Dermatologist Tested'], ['♻️', 'Eco Packaging'], ['🇮🇳', 'Made in India']].map(([icon, label]) => (
              <div key={label} style={{ textAlign: 'center', padding: '12px 8px', background: '#fff', borderRadius: 12, border: '1px solid #f0e8ff' }}>
                <div style={{ fontSize: 20 }}>{icon}</div>
                <p style={{ fontSize: 10, color: '#6b7280', marginTop: 4, fontWeight: 500 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p style={{ fontSize: 12, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600, marginBottom: 8 }}>{product.category}</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginBottom: 16, lineHeight: 1.2 }}>{product.name}</h1>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ background: product.rating >= 4 ? '#10b981' : '#f59e0b', color: '#fff', padding: '4px 10px', borderRadius: 8, fontSize: 14, fontWeight: 700 }}>★ {product.rating}</div>
            <span style={{ fontSize: 14, color: '#6b7280' }}>{product.reviewCount} ratings</span>
          </div>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 28 }}>
            <span style={{ fontSize: 32, fontWeight: 800, color: '#1a1a2e' }}>₹{product.price.toLocaleString()}</span>
            {product.originalPrice && <>
              <span style={{ fontSize: 20, color: '#9ca3af', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString()}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#10b981' }}>{disc}% off</span>
            </>}
          </div>

          {/* Quantity */}
          <div style={{ marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 10 }}>Quantity</p>
            <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #e5e7eb', borderRadius: 12, width: 'fit-content', overflow: 'hidden' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 44, height: 44, border: 'none', background: '#f9f7ff', cursor: 'pointer', fontSize: 20, color: '#7c3aed', fontWeight: 700 }}>−</button>
              <span style={{ width: 48, textAlign: 'center', fontSize: 16, fontWeight: 700 }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ width: 44, height: 44, border: 'none', background: '#f9f7ff', cursor: 'pointer', fontSize: 20, color: '#7c3aed', fontWeight: 700 }}>+</button>
            </div>
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
            <button onClick={handleAdd} style={{ flex: 1, padding: '16px', background: adding ? '#10b981' : 'transparent', color: adding ? '#fff' : '#7c3aed', border: '2px solid', borderColor: adding ? '#10b981' : '#7c3aed', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif", transition: 'all 0.3s' }}>
              {adding ? '✓ Added to Bag!' : 'Add to Bag'}
            </button>
            <button onClick={handleBuyNow} style={{ flex: 1, padding: '16px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif", transition: 'transform 0.2s' }}
              onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.target.style.transform = 'none'}>Buy Now</button>
            <button onClick={() => toggleWishlist(product)} style={{ width: 52, height: 52, border: '2px solid #f0e8ff', borderRadius: 12, background: isWishlisted(product._id) ? '#fdf4ff' : '#fff', cursor: 'pointer', fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {isWishlisted(product._id) ? '❤️' : '🤍'}
            </button>
          </div>

          {/* Delivery check */}
          <div style={{ background: '#f9f7ff', borderRadius: 14, padding: '18px', marginBottom: 24 }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 10 }}>Check Delivery</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <input value={pincode} onChange={e => setPincode(e.target.value)} placeholder="Enter Pincode" style={{ flex: 1, padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 13, fontFamily: "'DM Sans', sans-serif", outline: 'none' }} maxLength={6} />
              <button onClick={checkDelivery} style={{ padding: '10px 18px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>Check</button>
            </div>
            {delivery && <p style={{ fontSize: 13, marginTop: 10, color: delivery.startsWith('✅') ? '#059669' : '#ef4444', fontWeight: 500 }}>{delivery}</p>}
          </div>

          {/* Offers */}
          <div style={{ border: '1px solid #f0e8ff', borderRadius: 14, padding: 16 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#374151', marginBottom: 12 }}>Available Offers</p>
            {['💳 10% off on HDFC Bank Credit Cards', '🎁 Free gift on orders above ₹3000', '🚚 Free delivery above ₹2000'].map(o => (
              <p key={o} style={{ fontSize: 12, color: '#6b7280', marginBottom: 8, display: 'flex', gap: 8 }}>{o}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 5% 60px' }}>
        <div style={{ display: 'flex', borderBottom: '2px solid #f0e8ff', marginBottom: 32, gap: 0 }}>
          {[['desc', 'Description'], ['how', 'How to Use'], ['ingredients', 'Ingredients'], ['reviews', `Reviews (${reviews.length})`]].map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} style={{ padding: '14px 24px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 14, fontWeight: tab === key ? 700 : 400, color: tab === key ? '#7c3aed' : '#6b7280', borderBottom: `2px solid ${tab === key ? '#7c3aed' : 'transparent'}`, marginBottom: -2, fontFamily: "'DM Sans', sans-serif", transition: 'all 0.2s' }}>{label}</button>
          ))}
        </div>

        {tab === 'desc' && <p style={{ fontSize: 15, color: '#4b5563', lineHeight: 1.8 }}>{product.description || 'No description available.'}</p>}
        {tab === 'how' && <p style={{ fontSize: 15, color: '#4b5563', lineHeight: 1.8 }}>{product.howToUse || 'Apply as needed.'}</p>}
        {tab === 'ingredients' && <p style={{ fontSize: 15, color: '#4b5563', lineHeight: 1.8 }}>{product.ingredients || 'Full ingredient list available on packaging.'}</p>}

        {tab === 'reviews' && (
          <div>
            {/* Write review */}
            {user && (
              <div style={{ background: '#f9f7ff', borderRadius: 16, padding: 24, marginBottom: 32 }}>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Write a Review</h3>
                <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                  {[1,2,3,4,5].map(s => (
                    <button key={s} onClick={() => setNewReview(r => ({ ...r, rating: s }))} style={{ fontSize: 24, background: 'none', border: 'none', cursor: 'pointer', color: s <= newReview.rating ? '#d946ef' : '#e5e7eb' }}>★</button>
                  ))}
                </div>
                <input value={newReview.title} onChange={e => setNewReview(r => ({ ...r, title: e.target.value }))} placeholder="Review title" style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, marginBottom: 10, fontFamily: "'DM Sans', sans-serif", outline: 'none', boxSizing: 'border-box' }} />
                <textarea value={newReview.body} onChange={e => setNewReview(r => ({ ...r, body: e.target.value }))} placeholder="Share your experience..." rows={3} style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none', resize: 'vertical', boxSizing: 'border-box', marginBottom: 12 }} />
                <button onClick={submitReview} disabled={submittingReview} style={{ padding: '12px 28px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>{submittingReview ? 'Submitting...' : 'Submit Review'}</button>
              </div>
            )}
            {reviews.length === 0 ? <p style={{ color: '#9ca3af', fontSize: 15 }}>No reviews yet. Be the first!</p> : reviews.map(r => (
              <div key={r._id} style={{ borderBottom: '1px solid #f0e8ff', paddingBottom: 20, marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14 }}>{r.userName?.[0] || 'U'}</div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>{r.userName}</p>
                    <div style={{ color: '#d946ef', fontSize: 13 }}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                  </div>
                  <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9ca3af' }}>{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
                {r.title && <p style={{ fontSize: 15, fontWeight: 600, color: '#1a1a2e', marginBottom: 4 }}>{r.title}</p>}
                <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.7 }}>{r.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ padding: '40px 5% 60px', background: '#faf9ff' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 700, color: '#1a1a2e', marginBottom: 28 }}>You May Also Like</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
            {related.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}
