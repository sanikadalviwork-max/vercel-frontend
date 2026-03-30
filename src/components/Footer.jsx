import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#0f0a1e', color: '#fff', padding: '60px 8% 30px', fontFamily: "'DM Sans', sans-serif", marginTop: 80 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 50, marginBottom: 50 }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 700, background: 'linear-gradient(135deg, #a78bfa, #e879f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 14 }}>LUME</div>
          <p style={{ fontSize: 13, opacity: 0.5, lineHeight: 1.7 }}>Bio-active ingredients with high-voltage pigments. Designed in Mumbai for global radiance.</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
            {['Instagram', 'YouTube', 'Pinterest'].map(s => (
              <div key={s} style={{ width: 36, height: 36, border: '1px solid rgba(255,255,255,0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 12 }}>
                {s[0]}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#d946ef', marginBottom: 18, fontWeight: 700 }}>Shop</h4>
          {[['Skincare', '/products?category=skincare'], ['Makeup', '/products?category=makeup'], ['Lips', '/products?category=lips'], ['Eyes', '/products?category=eyes'], ['Bestsellers', '/products?filter=bestseller']].map(([label, path]) => (
            <Link key={label} to={path} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#d946ef'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>{label}</Link>
          ))}
        </div>
        <div>
          <h4 style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#d946ef', marginBottom: 18, fontWeight: 700 }}>Help</h4>
          {[['Track Order', '/orders'], ['My Profile', '/profile'], ['Returns Policy', '#'], ['Shipping Info', '#'], ['Contact Us', '#']].map(([label, path]) => (
            <Link key={label} to={path} style={{ display: 'block', color: 'rgba(255,255,255,0.5)', fontSize: 13, textDecoration: 'none', marginBottom: 10, transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#d946ef'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}>{label}</Link>
          ))}
        </div>
        <div>
          <h4 style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#d946ef', marginBottom: 18, fontWeight: 700 }}>Contact</h4>
          <p style={{ fontSize: 13, opacity: 0.5, lineHeight: 1.7 }}>support@lumebeauty.in<br />+91 98765 43210<br />Mon–Sat, 10am–7pm IST</p>
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 11, opacity: 0.4, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>We Accept</p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['VISA', 'UPI', 'EMI', 'COD'].map(p => (
                <span key={p} style={{ fontSize: 10, fontWeight: 700, padding: '4px 10px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 6, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5 }}>{p}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <p style={{ fontSize: 12, opacity: 0.35 }}>© 2024 Lume Beauty Pvt Ltd. All rights reserved.</p>
        <p style={{ fontSize: 12, opacity: 0.35 }}>Privacy Policy · Terms of Use · Cookie Policy</p>
      </div>
    </footer>
  );
}
