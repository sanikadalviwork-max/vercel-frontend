import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const S = {
  nav: { position: 'sticky', top: 0, zIndex: 1000, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(20px)', borderBottom: '1px solid #f0e8ff', fontFamily: "'DM Sans', sans-serif" },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 5%', height: 64 },
  logo: { fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, background: 'linear-gradient(135deg, #7c3aed, #d946ef)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', textDecoration: 'none', letterSpacing: 3 },
  center: { display: 'flex', gap: 32, alignItems: 'center' },
  navLink: { fontSize: 13, fontWeight: 500, color: '#374151', textDecoration: 'none', letterSpacing: 1, textTransform: 'uppercase', transition: 'color 0.2s', padding: '4px 0', borderBottom: '1.5px solid transparent' },
  right: { display: 'flex', gap: 20, alignItems: 'center' },
  iconBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: '#374151', position: 'relative', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 13, transition: 'color 0.2s' },
  badge: { position: 'absolute', top: -8, right: -8, background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', borderRadius: '50%', width: 18, height: 18, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 },
  searchBar: { borderTop: '1px solid #f3f0ff', padding: '10px 5%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12 },
  searchInput: { width: '100%', maxWidth: 600, padding: '11px 20px', border: '1.5px solid #e5e7eb', borderRadius: 50, fontSize: 14, outline: 'none', fontFamily: "'DM Sans', sans-serif", transition: 'border-color 0.2s' },
  cats: { display: 'flex', gap: 0, borderTop: '1px solid #f3f0ff', overflowX: 'auto' },
  cat: { padding: '10px 20px', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, color: '#6b7280', cursor: 'pointer', whiteSpace: 'nowrap', borderBottom: '2px solid transparent', transition: 'all 0.2s', textDecoration: 'none', display: 'block' },
  dropdown: { position: 'absolute', top: '100%', right: 0, background: '#fff', border: '1px solid #f0e8ff', borderRadius: 12, padding: 8, minWidth: 160, boxShadow: '0 20px 40px rgba(124,58,237,0.1)', zIndex: 2000 },
  dropItem: { display: 'block', padding: '10px 16px', fontSize: 13, color: '#374151', textDecoration: 'none', borderRadius: 8, transition: 'background 0.15s', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", border: 'none', background: 'none', width: '100%', textAlign: 'left' },
};

const CATEGORIES = [
  { label: 'All', path: '/products' },
  { label: 'Skincare', path: '/products?category=skincare' },
  { label: 'Makeup', path: '/products?category=makeup' },
  { label: 'Lips', path: '/products?category=lips' },
  { label: 'Eyes', path: '/products?category=eyes' },
  { label: 'Face', path: '/products?category=face' },
  { label: 'Bestsellers', path: '/products?filter=bestseller' },
  { label: 'New Arrivals', path: '/products?filter=new' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount, setCartOpen } = useCart();
  const [search, setSearch] = useState('');
  const [showDrop, setShowDrop] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropRef = useRef();

  useEffect(() => {
    const handleClick = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setShowDrop(false); };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <nav style={S.nav}>
      <div style={S.top}>
        <Link to="/" style={S.logo}>LUME</Link>
        <div style={S.center}>
          {CATEGORIES.slice(0, 4).map(c => (
            <Link key={c.label} to={c.path} style={{ ...S.navLink, borderBottomColor: location.pathname + location.search === c.path ? '#7c3aed' : 'transparent', color: location.pathname + location.search === c.path ? '#7c3aed' : '#374151' }}>{c.label}</Link>
          ))}
        </div>
        <div style={S.right}>
          {/* Wishlist */}
          <button style={S.iconBtn} onClick={() => navigate('/wishlist')} title="Wishlist">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          {/* Cart */}
          <button style={{ ...S.iconBtn, position: 'relative' }} onClick={() => setCartOpen(true)}>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            {cartCount > 0 && <span style={S.badge}>{cartCount}</span>}
          </button>
          {/* Account */}
          <div style={{ position: 'relative' }} ref={dropRef}>
            <button style={S.iconBtn} onClick={() => user ? setShowDrop(!showDrop) : navigate('/auth')}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span style={{ fontSize: 13 }}>{user ? user.name.split(' ')[0] : 'Login'}</span>
            </button>
            {showDrop && user && (
              <div style={S.dropdown}>
                <Link to="/profile" style={S.dropItem} onClick={() => setShowDrop(false)}>My Profile</Link>
                <Link to="/orders" style={S.dropItem} onClick={() => setShowDrop(false)}>My Orders</Link>
                <Link to="/wishlist" style={S.dropItem} onClick={() => setShowDrop(false)}>Wishlist</Link>
                <hr style={{ border: 'none', borderTop: '1px solid #f0e8ff', margin: '4px 0' }} />
                <button style={{ ...S.dropItem, color: '#ef4444' }} onClick={() => { logout(); setShowDrop(false); }}>Logout</button>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Search - Centered */}
      <div style={S.searchBar}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: 10, width: '100%', maxWidth: 680 }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <svg style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', pointerEvents: 'none' }} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input
              style={{ ...S.searchInput, paddingLeft: 44, width: '100%', boxSizing: 'border-box' }}
              placeholder="Search for products, brands, categories..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              onFocus={e => { e.target.style.borderColor = '#7c3aed'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'; }}
              onBlur={e => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none'; }}
            />
          </div>
          <button type="submit" style={{ padding: '11px 26px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, fontSize: 13, fontFamily: "'DM Sans', sans-serif", whiteSpace: 'nowrap' }}>Search</button>
        </form>
      </div>
      {/* Category strip */}
      <div style={S.cats}>
        {CATEGORIES.map(c => (
          <Link key={c.label} to={c.path} style={{ ...S.cat, borderBottomColor: location.pathname + location.search === c.path ? '#7c3aed' : 'transparent', color: location.pathname + location.search === c.path ? '#7c3aed' : '#6b7280' }}>{c.label}</Link>
        ))}
      </div>
    </nav>
  );
}
