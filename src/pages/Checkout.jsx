import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const API = import.meta.env.VITE_API_URL || '/api';
const inp = { width: '100%', padding: '12px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.2s' };

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [addr, setAddr] = useState({ name: user?.name || '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '' });
  const [payment, setPayment] = useState('COD');
  const [placing, setPlacing] = useState(false);
  const [order, setOrder] = useState(null);

  if (!user) { navigate('/auth?redirect=checkout'); return null; }
  if (cart.length === 0 && !order) { navigate('/products'); return null; }

  const setA = (k, v) => setAddr(a => ({ ...a, [k]: v }));

  const placeOrder = async () => {
    setPlacing(true);
    try {
      const { data } = await axios.post(`${API}/orders`, {
        items: cart.map(i => ({ product: i.productId, name: i.name, price: i.price, qty: i.qty, image: i.image })),
        address: addr, total: cartTotal + (cartTotal >= 2000 ? 0 : 60), paymentMethod: payment
      });
      setOrder(data);
      await clearCart();
      setStep(3);
    } catch (err) { alert(err.response?.data?.message || 'Error placing order'); }
    finally { setPlacing(false); }
  };

  const deliveryFee = cartTotal >= 2000 ? 0 : 60;
  const total = cartTotal + deliveryFee;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '80vh', background: '#faf9ff' }}>
      {/* Steps header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0e8ff', padding: '20px 5%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0, maxWidth: 600, margin: '0 auto' }}>
          {[['1', 'Address'], ['2', 'Payment'], ['3', 'Confirmed']].map(([num, label], idx) => (
            <div key={num} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', background: step >= +num ? 'linear-gradient(135deg, #7c3aed, #d946ef)' : '#e5e7eb', color: step >= +num ? '#fff' : '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{step > +num ? '✓' : num}</div>
                <span style={{ fontSize: 13, fontWeight: step === +num ? 700 : 400, color: step >= +num ? '#7c3aed' : '#9ca3af' }}>{label}</span>
              </div>
              {idx < 2 && <div style={{ flex: 1, height: 2, background: step > +num ? 'linear-gradient(90deg, #7c3aed, #d946ef)' : '#e5e7eb', margin: '0 12px' }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 32, padding: '32px 5%', maxWidth: 1100, margin: '0 auto' }}>
        {/* Left */}
        <div>
          {step === 1 && (
            <div style={{ background: '#fff', borderRadius: 20, padding: 32, boxShadow: '0 4px 20px rgba(124,58,237,0.06)', border: '1px solid #f0e8ff' }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24, color: '#1a1a2e', fontFamily: "'Cormorant Garamond', serif" }}>Delivery Address</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Full Name *</label>
                  <input style={inp} value={addr.name} onChange={e => setA('name', e.target.value)} placeholder="Priya Sharma"
                    onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Phone *</label>
                  <input style={inp} value={addr.phone} onChange={e => setA('phone', e.target.value)} placeholder="+91 98765 43210"
                    onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                </div>
              </div>
              <div style={{ marginTop: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Address Line 1 *</label>
                <input style={inp} value={addr.line1} onChange={e => setA('line1', e.target.value)} placeholder="House / Flat / Block No."
                  onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              </div>
              <div style={{ marginTop: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Address Line 2</label>
                <input style={inp} value={addr.line2} onChange={e => setA('line2', e.target.value)} placeholder="Street, Area, Locality"
                  onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 14 }}>
                {[['city', 'City *', 'Mumbai'], ['state', 'State *', 'Maharashtra'], ['pincode', 'Pincode *', '400001']].map(([k, label, ph]) => (
                  <div key={k}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>{label}</label>
                    <input style={inp} value={addr[k]} onChange={e => setA(k, e.target.value)} placeholder={ph}
                      onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
                  </div>
                ))}
              </div>
              <button onClick={() => { if (!addr.name || !addr.phone || !addr.line1 || !addr.city || !addr.state || !addr.pincode) return alert('Fill all required fields'); setStep(2); }} style={{ marginTop: 24, padding: '14px 32px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>Continue to Payment →</button>
            </div>
          )}

          {step === 2 && (
            <div style={{ background: '#fff', borderRadius: 20, padding: 32, boxShadow: '0 4px 20px rgba(124,58,237,0.06)', border: '1px solid #f0e8ff' }}>
              <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8, color: '#1a1a2e', fontFamily: "'Cormorant Garamond', serif" }}>Payment Method</h2>
              <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 24 }}>All transactions are secure and encrypted</p>
              {[['COD', '💵', 'Cash on Delivery', 'Pay when your order arrives'], ['UPI', '📱', 'UPI / PhonePe / GPay', 'Instant payment, no charges'], ['CARD', '💳', 'Credit / Debit Card', 'Visa, Mastercard, RuPay accepted']].map(([key, icon, label, sub]) => (
                <div key={key} onClick={() => setPayment(key)} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '16px 18px', border: `2px solid ${payment === key ? '#7c3aed' : '#e5e7eb'}`, borderRadius: 14, marginBottom: 12, cursor: 'pointer', background: payment === key ? '#faf5ff' : '#fff', transition: 'all 0.2s' }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: payment === key ? 'linear-gradient(135deg, #7c3aed, #d946ef)' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: 15, color: '#1a1a2e' }}>{label}</p>
                    <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{sub}</p>
                  </div>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${payment === key ? '#7c3aed' : '#d1d5db'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {payment === key && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#7c3aed' }} />}
                  </div>
                </div>
              ))}
              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button onClick={() => setStep(1)} style={{ padding: '14px 24px', background: 'none', color: '#7c3aed', border: '2px solid #7c3aed', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>← Back</button>
                <button onClick={placeOrder} disabled={placing} style={{ flex: 1, padding: '14px', background: placing ? '#c4b5fd' : 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: placing ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{placing ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}</button>
              </div>
            </div>
          )}

          {step === 3 && order && (
            <div style={{ background: '#fff', borderRadius: 20, padding: 48, boxShadow: '0 4px 20px rgba(124,58,237,0.06)', border: '1px solid #f0e8ff', textAlign: 'center' }}>
              <div style={{ fontSize: 72, marginBottom: 20 }}>🎉</div>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }}>Order Placed!</h2>
              <p style={{ color: '#6b7280', fontSize: 16, marginBottom: 8 }}>Order ID: <strong style={{ color: '#7c3aed' }}>{order.orderId}</strong></p>
              <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 32, lineHeight: 1.7 }}>Your order has been confirmed. You'll receive an update when it ships. Estimated delivery: 3–5 business days.</p>
              <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button onClick={() => navigate('/orders')} style={{ padding: '14px 28px', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Track Order</button>
                <button onClick={() => navigate('/')} style={{ padding: '14px 28px', background: 'none', color: '#7c3aed', border: '2px solid #7c3aed', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif" }}>Continue Shopping</button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div style={{ background: '#fff', borderRadius: 20, padding: 28, boxShadow: '0 4px 20px rgba(124,58,237,0.06)', border: '1px solid #f0e8ff', height: 'fit-content', position: 'sticky', top: 160 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: '#1a1a2e' }}>Order Summary</h3>
          <div style={{ maxHeight: 280, overflowY: 'auto', marginBottom: 20 }}>
            {cart.map(item => (
              <div key={item.productId} style={{ display: 'flex', gap: 12, marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid #f9f7ff' }}>
                <img src={item.image} alt={item.name} style={{ width: 56, height: 56, objectFit: 'cover', borderRadius: 10 }} onError={e => e.target.src = 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=200'} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1a2e', lineHeight: 1.3 }}>{item.name}</p>
                  <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>Qty: {item.qty}</p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>₹{(item.price * item.qty).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div style={{ borderTop: '1px solid #f0e8ff', paddingTop: 16 }}>
            {[['Subtotal', `₹${cartTotal.toLocaleString()}`], ['Delivery', deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`], ['Total', `₹${total.toLocaleString()}`]].map(([label, val], i) => (
              <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontWeight: i === 2 ? 800 : 400, fontSize: i === 2 ? 18 : 14, color: i === 2 ? '#1a1a2e' : '#6b7280', paddingTop: i === 2 ? 10 : 0, borderTop: i === 2 ? '1px solid #f0e8ff' : 'none' }}>
                <span>{label}</span>
                <span style={{ color: i === 2 ? '#7c3aed' : val === 'FREE' ? '#10b981' : '#6b7280' }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
