import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const API = import.meta.env.VITE_API_URL || '/api';

const CATEGORIES = ['all', 'skincare', 'makeup', 'lips', 'eyes', 'face', 'fragrance', 'tools'];
const SORTS = [
  { value: '', label: 'Recommended' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'newest', label: 'Newest First' },
];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [priceRange, setPriceRange] = useState([0, 5000]);

  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';
  const filter = searchParams.get('filter') || '';
  const sort = searchParams.get('sort') || '';

  useEffect(() => {
    setLoading(true);
    setPage(1);
    fetchProducts(1);
  }, [category, search, filter, sort]);

  useEffect(() => {
    if (page > 1) fetchProducts(page);
  }, [page]);

  const fetchProducts = async (p = 1) => {
    try {
      const params = new URLSearchParams({ page: p, limit: 12 });
      if (category !== 'all') params.set('category', category);
      if (search) params.set('search', search);
      if (sort) params.set('sort', sort);
      if (filter === 'bestseller') params.set('bestseller', 'true');
      if (filter === 'new') params.set('isNew', 'true');
      if (priceRange[0]) params.set('minPrice', priceRange[0]);
      if (priceRange[1] < 5000) params.set('maxPrice', priceRange[1]);

      const { data } = await axios.get(`${API}/products?${params}`);
      setProducts(p === 1 ? data.products : prev => [...prev, ...data.products]);
      setTotal(data.total);
      setPages(data.pages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const setParam = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val && val !== 'all') p.set(key, val); else p.delete(key);
    setSearchParams(p);
  };

  const title = search ? `Results for "${search}"` : filter === 'bestseller' ? 'Bestsellers' : filter === 'new' ? 'New Arrivals' : category !== 'all' ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Products';

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ display: 'flex', minHeight: '80vh' }}>
        {/* Sidebar Filters */}
        <aside style={{ width: 240, flexShrink: 0, padding: '32px 24px', borderRight: '1px solid #f0e8ff', background: '#fff', position: 'sticky', top: 130, height: 'fit-content' }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#1a1a2e', marginBottom: 24 }}>Filters</h3>

          {/* Category */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Category</p>
            {CATEGORIES.map(cat => (
              <div key={cat} onClick={() => setParam('category', cat)} style={{ padding: '8px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: cat === category ? 700 : 400, color: cat === category ? '#7c3aed' : '#374151', background: cat === category ? '#f5f0ff' : 'transparent', marginBottom: 2, transition: 'all 0.15s', textTransform: 'capitalize' }}>
                {cat === 'all' ? 'All Products' : cat}
              </div>
            ))}
          </div>

          {/* Price */}
          <div style={{ marginBottom: 28 }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Price Range</p>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: '#374151' }}>₹{priceRange[0]}</span>
              <span style={{ color: '#9ca3af' }}>–</span>
              <span style={{ fontSize: 13, color: '#374151' }}>₹{priceRange[1] === 5000 ? '5000+' : priceRange[1]}</span>
            </div>
            <input type="range" min={0} max={5000} step={100} value={priceRange[1]} onChange={e => setPriceRange([priceRange[0], +e.target.value])} style={{ width: '100%', accentColor: '#7c3aed' }} />
            <button onClick={() => fetchProducts(1)} style={{ marginTop: 10, width: '100%', padding: '8px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Apply</button>
          </div>

          {/* Quick filters */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Quick Filters</p>
            {[['bestseller', '🔥 Bestsellers'], ['new', '✨ New Arrivals']].map(([key, label]) => (
              <div key={key} onClick={() => setParam('filter', filter === key ? '' : key)} style={{ padding: '8px 12px', borderRadius: 8, cursor: 'pointer', fontSize: 14, fontWeight: filter === key ? 700 : 400, color: filter === key ? '#7c3aed' : '#374151', background: filter === key ? '#f5f0ff' : 'transparent', marginBottom: 2, transition: 'all 0.15s' }}>{label}</div>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main style={{ flex: 1, padding: '32px 32px 60px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 700, color: '#1a1a2e' }}>{title}</h1>
              <p style={{ fontSize: 13, color: '#9ca3af', marginTop: 4 }}>{total} products</p>
            </div>
            <select value={sort} onChange={e => setParam('sort', e.target.value)} style={{ padding: '10px 16px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 13, fontFamily: "'DM Sans', sans-serif", color: '#374151', outline: 'none', background: '#fff', cursor: 'pointer' }}>
              {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </div>

          {loading && products.length === 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
              {[1,2,3,4,5,6].map(i => <div key={i} style={{ height: 400, background: '#f3f4f6', borderRadius: 20 }} />)}
            </div>
          ) : products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ca3af' }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🔍</div>
              <h3 style={{ fontSize: 20, fontWeight: 600, color: '#374151' }}>No products found</h3>
              <p style={{ marginTop: 8 }}>Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 24 }}>
                {products.map(p => <ProductCard key={p._id} product={p} />)}
              </div>
              {page < pages && (
                <div style={{ textAlign: 'center', marginTop: 48 }}>
                  <button onClick={() => setPage(page + 1)} disabled={loading} style={{ padding: '14px 40px', background: loading ? '#e5e7eb' : 'linear-gradient(135deg, #7c3aed, #d946ef)', color: loading ? '#9ca3af' : '#fff', border: 'none', borderRadius: 50, cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>
                    {loading ? 'Loading...' : 'Load More Products'}
                  </button>
                </div>
              )}
            </>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}
