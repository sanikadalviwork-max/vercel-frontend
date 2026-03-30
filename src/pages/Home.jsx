import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const API = import.meta.env.VITE_API_URL || '/api';

const HERO_SLIDES = [
  { title: 'Glow in Stereo.', sub: 'Advanced Skincare & Makeup for the Modern Era.', cta: 'Shop Bestsellers', href: '/products?filter=bestseller', bg: 'linear-gradient(135deg, #7c3aed 0%, #d946ef 60%, #f472b6 100%)' },
  { title: 'Electric Skin.', sub: 'Bio-active serums and pigments — crafted in Mumbai.', cta: 'Explore Skincare', href: '/products?category=skincare', bg: 'linear-gradient(135deg, #1e1b4b 0%, #7c3aed 60%, #a78bfa 100%)' },
  { title: 'Colour Loud.', sub: 'High-voltage pigments that last all day and night.', cta: 'Shop Makeup', href: '/products?category=makeup', bg: 'linear-gradient(135deg, #831843 0%, #d946ef 60%, #f472b6 100%)' },
];

const CATEGORIES_DISPLAY = [
  { label: 'Skincare', icon: '✨', path: '/products?category=skincare', color: '#7c3aed' },
  { label: 'Lips', icon: '💋', path: '/products?category=lips', color: '#d946ef' },
  { label: 'Eyes', icon: '👁️', path: '/products?category=eyes', color: '#8b5cf6' },
  { label: 'Face', icon: '🌟', path: '/products?category=face', color: '#a855f7' },
  { label: 'Bestsellers', icon: '🔥', path: '/products?filter=bestseller', color: '#d946ef' },
  { label: 'New Arrivals', icon: '🆕', path: '/products?filter=new', color: '#7c3aed' },
];

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [bestsellers, setBestsellers] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setSlide(s => (s + 1) % HERO_SLIDES.length), 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/products?limit=4&sort=rating`),
      axios.get(`${API}/products?limit=4&sort=newest`)
    ]).then(([b, n]) => {
      setBestsellers(b.data.products || []);
      setNewArrivals(n.data.products || []);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const cur = HERO_SLIDES[slide];

  return (
    <div>
      {/* Hero */}
      <div style={{ background: cur.bg, minHeight: 520, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center', padding: '80px 5%', transition: 'background 0.8s ease', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.06) 0%, transparent 40%)', pointerEvents: 'none' }} />
        <p style={{ fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 20, fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>Mumbai · Global Radiance</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 700, color: '#fff', marginBottom: 18, lineHeight: 1.1 }}>{cur.title}</h1>
        <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', marginBottom: 40, maxWidth: 520, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.6 }}>{cur.sub}</p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => navigate(cur.href)} style={{ padding: '16px 36px', background: '#fff', color: '#7c3aed', border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5, transition: 'transform 0.2s' }}
            onMouseEnter={e => e.target.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.target.style.transform = 'none'}>{cur.cta}</button>
          <button onClick={() => navigate('/products')} style={{ padding: '16px 36px', background: 'transparent', color: '#fff', border: '1.5px solid rgba(255,255,255,0.6)', borderRadius: 50, cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>Explore All</button>
        </div>
        {/* Slide dots */}
        <div style={{ position: 'absolute', bottom: 24, display: 'flex', gap: 8 }}>
          {HERO_SLIDES.map((_, i) => (
            <div key={i} onClick={() => setSlide(i)} style={{ width: i === slide ? 24 : 8, height: 8, borderRadius: 50, background: i === slide ? '#fff' : 'rgba(255,255,255,0.4)', cursor: 'pointer', transition: 'all 0.3s' }} />
          ))}
        </div>
      </div>

      {/* Announcement bar */}
      <div style={{ background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', textAlign: 'center', padding: '12px', fontSize: 13, fontWeight: 600, letterSpacing: 0.5 }}>
        🚚 FREE Delivery on orders above ₹2000 &nbsp;|&nbsp; 🎁 Gift wrapping available &nbsp;|&nbsp; ✨ Use code LUME15 for 15% off your first order
      </div>

      {/* Category grid */}
      <div style={{ padding: '60px 5%' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9ca3af', fontWeight: 600 }}>Discover</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginTop: 8 }}>Shop by Category</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16, maxWidth: 900, margin: '0 auto' }}>
          {CATEGORIES_DISPLAY.map(cat => (
            <div key={cat.label} onClick={() => navigate(cat.path)} style={{ background: '#fff', borderRadius: 20, padding: '28px 20px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.3s', border: '1.5px solid #f0e8ff', boxShadow: '0 4px 16px rgba(124,58,237,0.06)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 32px rgba(124,58,237,0.15)'; e.currentTarget.style.borderColor = cat.color; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(124,58,237,0.06)'; e.currentTarget.style.borderColor = '#f0e8ff'; }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{cat.icon}</div>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e', letterSpacing: 0.5 }}>{cat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bestsellers */}
      <div style={{ padding: '20px 5% 60px', background: '#faf9ff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9ca3af', fontWeight: 600 }}>Most Loved</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginTop: 8 }}>Bestsellers</h2>
          </div>
          <button onClick={() => navigate('/products?filter=bestseller')} style={{ background: 'none', border: '1.5px solid #7c3aed', color: '#7c3aed', padding: '10px 22px', borderRadius: 50, cursor: 'pointer', fontWeight: 600, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>View All</button>
        </div>
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 24 }}>
            {[1,2,3,4].map(i => <div key={i} style={{ height: 420, background: '#f3f4f6', borderRadius: 20, animation: 'pulse 1.5s infinite' }} />)}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 24 }}>
            {bestsellers.map(p => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </div>

      {/* Banner strip */}
      <div style={{ background: 'linear-gradient(135deg, #1e1b4b, #4c1d95)', padding: '60px 8%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 30 }}>
        <div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 700, color: '#fff', marginBottom: 12 }}>The Lume Philosophy</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 16, maxWidth: 480, lineHeight: 1.7 }}>Bio-active ingredients mixed with high-voltage pigments. Cruelty-free, dermatologist-tested formulations that perform.</p>
        </div>
        <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap' }}>
          {[['🌿', 'Cruelty Free'], ['🧪', 'Dermatologist Tested'], ['♻️', 'Eco Packaging'], ['✨', 'Made in India']].map(([icon, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{icon}</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600, letterSpacing: 0.5 }}>{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div style={{ padding: '60px 5%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 32 }}>
          <div>
            <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9ca3af', fontWeight: 600 }}>Fresh Drops</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginTop: 8 }}>New Arrivals</h2>
          </div>
          <button onClick={() => navigate('/products?filter=new')} style={{ background: 'none', border: '1.5px solid #7c3aed', color: '#7c3aed', padding: '10px 22px', borderRadius: 50, cursor: 'pointer', fontWeight: 600, fontSize: 13, fontFamily: "'DM Sans', sans-serif" }}>View All</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 24 }}>
          {newArrivals.map(p => <ProductCard key={p._id} product={p} />)}
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ background: '#faf9ff', padding: '60px 5%', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: '#9ca3af', fontWeight: 600 }}>Real Glow</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginTop: 8, marginBottom: 40 }}>What Our Customers Say</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, maxWidth: 1000, margin: '0 auto' }}>
          {[
            { name: 'Priya S.', city: 'Mumbai', text: 'The Violet Night Serum changed my skin completely. I wake up with such a glow!', rating: 5 },
            { name: 'Ananya K.', city: 'Delhi', text: 'Obsessed with the Electric Velvet Blush. The pigment is insane and it lasts all day.', rating: 5 },
            { name: 'Riya M.', city: 'Bangalore', text: 'Delivery was super fast and the packaging is gorgeous. Will definitely order again!', rating: 5 },
          ].map(t => (
            <div key={t.name} style={{ background: '#fff', borderRadius: 20, padding: '28px', textAlign: 'left', boxShadow: '0 4px 20px rgba(124,58,237,0.07)', border: '1px solid #f0e8ff' }}>
              <div style={{ color: '#d946ef', fontSize: 18, marginBottom: 12 }}>{'★'.repeat(t.rating)}</div>
              <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.7, marginBottom: 16, fontStyle: 'italic' }}>"{t.text}"</p>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e' }}>{t.name} <span style={{ color: '#9ca3af', fontWeight: 400 }}>· {t.city}</span></p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
