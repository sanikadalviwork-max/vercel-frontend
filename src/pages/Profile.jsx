// Profile.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/Footer';

const API = import.meta.env.VITE_API_URL || '/api';
const inp = { width: '100%', padding: '12px 14px', border: '1.5px solid #e5e7eb', borderRadius: 10, fontSize: 14, fontFamily: "'DM Sans', sans-serif", outline: 'none', boxSizing: 'border-box', marginBottom: 14 };

export function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) { navigate('/auth'); return; }
    setForm({ name: user.name || '', phone: user.phone || '' });
  }, [user]);

  const save = async () => {
    setSaving(true);
    try {
      await axios.put(`${API}/auth/profile`, form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) { alert('Error saving'); }
    finally { setSaving(false); }
  };

  if (!user) return null;

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", minHeight: '80vh' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 5%' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 36, fontWeight: 700, color: '#1a1a2e', marginBottom: 32 }}>My Profile</h1>

        {/* Avatar */}
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 36, background: '#fff', borderRadius: 20, padding: 24, border: '1px solid #f0e8ff' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #7c3aed, #d946ef)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, color: '#fff', fontWeight: 700 }}>{user.name?.[0]?.toUpperCase()}</div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1a1a2e' }}>{user.name}</h2>
            <p style={{ fontSize: 14, color: '#9ca3af', marginTop: 4 }}>{user.email}</p>
          </div>
        </div>

        {/* Edit form */}
        <div style={{ background: '#fff', borderRadius: 20, padding: 32, border: '1px solid #f0e8ff', marginBottom: 20 }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20, color: '#1a1a2e' }}>Personal Information</h3>
          <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Full Name</label>
          <input style={inp} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
          <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Email (cannot change)</label>
          <input style={{ ...inp, background: '#f9f9f9', color: '#9ca3af' }} value={user.email} disabled />
          <label style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', display: 'block', marginBottom: 6 }}>Phone Number</label>
          <input style={inp} value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210"
            onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
          <button onClick={save} disabled={saving} style={{ padding: '13px 28px', background: saved ? '#10b981' : 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontFamily: "'DM Sans', sans-serif", transition: 'all 0.3s' }}>
            {saved ? '✓ Saved!' : saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        {/* Quick links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {[['📦', 'My Orders', '/orders'], ['❤️', 'Wishlist', '/wishlist']].map(([icon, label, path]) => (
            <div key={label} onClick={() => navigate(path)} style={{ background: '#fff', borderRadius: 16, padding: '20px', border: '1px solid #f0e8ff', cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center', transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#7c3aed'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#f0e8ff'}>
              <span style={{ fontSize: 24 }}>{icon}</span>
              <span style={{ fontWeight: 600, fontSize: 15, color: '#1a1a2e' }}>{label}</span>
            </div>
          ))}
        </div>

        <button onClick={() => { logout(); navigate('/'); }} style={{ marginTop: 24, width: '100%', padding: '14px', background: 'none', color: '#ef4444', border: '2px solid #fecaca', borderRadius: 12, cursor: 'pointer', fontWeight: 700, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>Logout</button>
      </div>
      <Footer />
    </div>
  );
}

export default Profile;
