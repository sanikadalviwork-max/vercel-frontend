import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const inp = { width: '100%', padding: '14px 16px', border: '1.5px solid #e5e7eb', borderRadius: 12, fontSize: 15, fontFamily: "'DM Sans', sans-serif", outline: 'none', boxSizing: 'border-box', marginBottom: 14, transition: 'border-color 0.2s' };

export default function AuthPage() {
  const [tab, setTab] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register, user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => { if (user) navigate(params.get('redirect') || '/'); }, [user]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(form.email, form.password);
      navigate(params.get('redirect') || '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(''); 
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      await register(form.name, form.email, form.phone, form.password);
      navigate(params.get('redirect') || '/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #faf9ff 0%, #f0e8ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 42, fontWeight: 700, background: 'linear-gradient(135deg, #7c3aed, #d946ef)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: 3 }}>LUME</div>
          <p style={{ color: '#9ca3af', fontSize: 14, marginTop: 4 }}>Electric Beauty</p>
        </div>

        <div style={{ background: '#fff', borderRadius: 24, padding: 40, boxShadow: '0 20px 60px rgba(124,58,237,0.12)', border: '1px solid #f0e8ff' }}>
          {/* Tabs */}
          <div style={{ display: 'flex', background: '#f9f7ff', borderRadius: 12, padding: 4, marginBottom: 28 }}>
            {['login', 'signup'].map(t => (
              <button key={t} onClick={() => { setTab(t); setError(''); }} style={{ flex: 1, padding: '10px', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans', sans-serif", background: tab === t ? '#fff' : 'transparent', color: tab === t ? '#7c3aed' : '#9ca3af', boxShadow: tab === t ? '0 2px 8px rgba(124,58,237,0.1)' : 'none', transition: 'all 0.2s', textTransform: 'capitalize' }}>{t === 'login' ? 'Sign In' : 'Create Account'}</button>
            ))}
          </div>

          {error && <div style={{ background: '#fef2f2', color: '#ef4444', padding: '12px 16px', borderRadius: 10, fontSize: 13, marginBottom: 18, fontWeight: 500 }}>{error}</div>}

          {tab === 'login' ? (
            <form onSubmit={handleLogin}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Email Address</label>
              <input style={inp} type="email" placeholder="you@email.com" value={form.email} onChange={e => set('email', e.target.value)} required
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Password</label>
              <input style={inp} type="password" placeholder="Your password" value={form.password} onChange={e => set('password', e.target.value)} required
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <div style={{ textAlign: 'right', marginBottom: 20, marginTop: -8 }}>
                <span style={{ fontSize: 13, color: '#7c3aed', cursor: 'pointer', fontWeight: 500 }}>Forgot Password?</span>
              </div>
              <button type="submit" disabled={loading} style={{ width: '100%', padding: 16, background: loading ? '#c4b5fd' : 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: 16, fontFamily: "'DM Sans', sans-serif", transition: 'transform 0.2s' }}
                onMouseEnter={e => !loading && (e.target.style.transform = 'translateY(-1px)')}
                onMouseLeave={e => e.target.style.transform = 'none'}>{loading ? 'Signing in...' : 'Sign In'}</button>
              <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6b7280' }}>No account? <span onClick={() => setTab('signup')} style={{ color: '#7c3aed', fontWeight: 600, cursor: 'pointer' }}>Create one free</span></p>
            </form>
          ) : (
            <form onSubmit={handleRegister}>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Full Name</label>
              <input style={inp} type="text" placeholder="Priya Sharma" value={form.name} onChange={e => set('name', e.target.value)} required
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Email Address</label>
              <input style={inp} type="email" placeholder="you@email.com" value={form.email} onChange={e => set('email', e.target.value)} required
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Phone (optional)</label>
              <input style={inp} type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)}
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Password</label>
              <input style={inp} type="password" placeholder="Min 6 characters" value={form.password} onChange={e => set('password', e.target.value)} required
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <label style={{ fontSize: 12, fontWeight: 600, color: '#374151', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Confirm Password</label>
              <input style={inp} type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set('confirm', e.target.value)} required
                onFocus={e => e.target.style.borderColor = '#7c3aed'} onBlur={e => e.target.style.borderColor = '#e5e7eb'} />
              <button type="submit" disabled={loading} style={{ width: '100%', padding: 16, background: loading ? '#c4b5fd' : 'linear-gradient(135deg, #7c3aed, #d946ef)', color: '#fff', border: 'none', borderRadius: 12, cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: 16, fontFamily: "'DM Sans', sans-serif" }}>{loading ? 'Creating account...' : 'Create Account'}</button>
              <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#6b7280' }}>Already have one? <span onClick={() => setTab('login')} style={{ color: '#7c3aed', fontWeight: 600, cursor: 'pointer' }}>Sign in</span></p>
            </form>
          )}
        </div>
        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: '#9ca3af' }}>By continuing, you agree to Lume's Terms of Service and Privacy Policy</p>
      </div>
    </div>
  );
}
