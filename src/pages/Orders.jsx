import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

const API = import.meta.env.VITE_API_URL || '/api';

const STATUS_CONFIG = {
  placed: { label: 'Order Placed', color: '#3b82f6', icon: '📦' },
  confirmed: { label: 'Confirmed', color: '#8b5cf6', icon: '✅' },
  shipped: { label: 'Shipped', color: '#f59e0b', icon: '🚚' },
  out_for_delivery: { label: 'Out for Delivery', color: '#f97316', icon: '🛵' },
  delivered: { label: 'Delivered', color: '#10b981', icon: '🎉' },
  cancelled: { label: 'Cancelled', color: '#ef4444', icon: '❌' },
};

export default function Orders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    if (!user) { navigate('/auth?redirect=orders'); return; }
    axios.get(`${API}/orders`).then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, [user]);

  if (!user) return null;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '80vh' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 5%' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>My Orders</h1>
        <p style={{ color: '#9ca3af', fontSize: 14, marginBottom: 32 }}>Track and manage your orders</p>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af', fontSize: 16 }}>Loading orders...</div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>📦</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>No orders yet</h3>
            <p style={{ color: '#9ca3af', marginBottom: 28 }}>Your beauty journey starts here</p>
            <button onClick={() => navigate('/products')} style={{ padding: '14px 32px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Shop Now</button>
          </div>
        ) : (
          orders.map(order => {
            const conf = STATUS_CONFIG[order.status] || STATUS_CONFIG.placed;
            const isExp = expanded === order._id;
            return (
              <div key={order._id} style={{ background: '#fff', borderRadius: 20, border: '1px solid #f0e8ff', marginBottom: 16, overflow: 'hidden', boxShadow: '0 4px 20px rgba(124,58,237,0.05)' }}>
                {/* Header */}
                <div onClick={() => setExpanded(isExp ? null : order._id)} style={{ padding: '20px 24px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' }}>
                    <div>
                      <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 2 }}>ORDER ID</p>
                      <p style={{ fontWeight: 700, fontSize: 15, color: '#7c3aed' }}>{order.orderId}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 2 }}>DATE</p>
                      <p style={{ fontWeight: 600, fontSize: 14, color: '#374151' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    </div>
                    <div>
                      <p style={{ fontSize: 12, color: '#9ca3af', marginBottom: 2 }}>TOTAL</p>
                      <p style={{ fontWeight: 700, fontSize: 15, color: '#1a1a2e' }}>₹{order.total?.toLocaleString()}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <span style={{ background: conf.color + '15', color: conf.color, padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 700 }}>{conf.icon} {conf.label}</span>
                    <span style={{ color: '#9ca3af', fontSize: 20 }}>{isExp ? '↑' : '↓'}</span>
                  </div>
                </div>

                {/* Expanded */}
                {isExp && (
                  <div style={{ borderTop: '1px solid #f0e8ff', padding: '20px 24px' }}>
                    {/* Status tracker */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 28, overflowX: 'auto', paddingBottom: 8 }}>
                      {['placed', 'confirmed', 'shipped', 'out_for_delivery', 'delivered'].map((s, idx) => {
                        const done = ['placed','confirmed','shipped','out_for_delivery','delivered'].indexOf(order.status) >= idx;
                        const c = STATUS_CONFIG[s];
                        return (
                          <div key={s} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                            <div style={{ textAlign: 'center', minWidth: 60 }}>
                              <div style={{ width: 32, height: 32, borderRadius: '50%', background: done ? 'linear-gradient(135deg, #7c3aed, #d946ef)' : '#f3f4f6', margin: '0 auto 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>{done ? '✓' : c.icon}</div>
                              <p style={{ fontSize: 10, color: done ? '#7c3aed' : '#9ca3af', fontWeight: done ? 700 : 400, whiteSpace: 'nowrap' }}>{c.label}</p>
                            </div>
                            {idx < 4 && <div style={{ flex: 1, height: 2, background: done ? 'linear-gradient(90deg, #7c3aed, #d946ef)' : '#e5e7eb', margin: '0 4px', marginTop: -20 }} />}
                          </div>
                        );
                      })}
                    </div>

                    {/* Items */}
                    <h4 style={{ fontSize: 14, fontWeight: 700, color: '#374151', marginBottom: 14 }}>Items ({order.items?.length})</h4>
                    {order.items?.map((item, i) => (
                      <div key={i} style={{ display: 'flex', gap: 14, marginBottom: 12, padding: '12px', background: '#faf9ff', borderRadius: 12 }}>
                        <img src={item.image} alt={item.name} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 10 }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200'} />
                        <div style={{ flex: 1 }}>
                          <p style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e' }}>{item.name}</p>
                          <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>Qty: {item.qty} × ₹{item.price}</p>
                        </div>
                        <p style={{ fontWeight: 700, color: '#1a1a2e' }}>₹{(item.price * item.qty).toLocaleString()}</p>
                      </div>
                    ))}

                    {/* Delivery address */}
                    {order.address && (
                      <div style={{ marginTop: 16, padding: '16px', background: '#f9f7ff', borderRadius: 12 }}>
                        <p style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>Delivery Address</p>
                        <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.6 }}>{order.address.name} · {order.address.phone}<br />{order.address.line1}, {order.address.line2 && order.address.line2 + ', '}{order.address.city}, {order.address.state} – {order.address.pincode}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
      <Footer />
    </div>
  );
}
