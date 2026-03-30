import Footer from '../components/Footer';
 
export default function Shipping() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: '#faf9ff', minHeight: '100vh' }}>
      <div style={{ background: 'linear-gradient(135deg, #7c3aed, #d946ef)', padding: '60px 8%', textAlign: 'center' }}>
        <p style={{ fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 12, fontWeight: 600 }}>Fast & Reliable</p>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 700, color: '#fff', margin: 0 }}>Shipping Info</h1>
      </div>
 
      <div style={{ maxWidth: 820, margin: '0 auto', padding: '60px 5%' }}>
 
        {/* Free shipping banner */}
        <div style={{ background: 'linear-gradient(135deg, #10b981, #059669)', borderRadius: 20, padding: '28px 36px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ fontSize: 40 }}>🚚</span>
          <div>
            <h3 style={{ color: '#fff', fontWeight: 700, fontSize: 18, margin: '0 0 6px' }}>FREE Delivery on orders above ₹2,000!</h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, margin: 0 }}>Pan-India delivery available. Fast, tracked, and reliable.</p>
          </div>
        </div>
 
        {/* Delivery table */}
        <div style={{ background: '#fff', borderRadius: 20, padding: '36px', marginBottom: 24, border: '1px solid #f0e8ff', boxShadow: '0 4px 20px rgba(124,58,237,0.06)' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: '#1a1a2e', marginBottom: 24 }}>📬 Delivery Timelines</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f5f0ff' }}>
                {['Location', 'Estimated Delivery', 'Shipping Fee'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: '#7c3aed', textTransform: 'uppercase', letterSpacing: 0.5 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Metro Cities (Mumbai, Delhi, Bangalore, etc.)', '1–2 Business Days', 'FREE above ₹2000 / ₹60 below'],
                ['Tier 2 Cities', '2–4 Business Days', 'FREE above ₹2000 / ₹80 below'],
                ['Rest of India', '4–7 Business Days', 'FREE above ₹2000 / ₹100 below'],
                ['Remote / J&K / NE States', '7–10 Business Days', '₹150 flat'],
              ].map(([loc, time, fee], i) => (
                <tr key={loc} style={{ borderBottom: '1px solid #f0e8ff', background: i % 2 === 0 ? '#fff' : '#faf9ff' }}>
                  <td style={{ padding: '14px 16px', fontSize: 14, color: '#374151' }}>{loc}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14, color: '#374151', fontWeight: 600 }}>{time}</td>
                  <td style={{ padding: '14px 16px', fontSize: 14, color: '#7c3aed', fontWeight: 600 }}>{fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
 
        {[
          {
            title: '📦 Order Processing',
            content: 'Orders placed before 2:00 PM IST (Mon–Sat) are dispatched the same day. Orders placed after 2:00 PM or on Sundays/holidays are dispatched the next business day. You will receive a tracking link via SMS and email once your order is shipped.'
          },
          {
            title: '🔍 Order Tracking',
            content: 'Once your order is dispatched, you\'ll receive an SMS and email with your tracking number. You can also track your order anytime from the "My Orders" section in your account. Our courier partners include Delhivery, BlueDart, and XpressBees.'
          },
          {
            title: '📮 COD (Cash on Delivery)',
            content: 'COD is available on orders up to ₹5,000. An additional handling fee of ₹40 is charged for COD orders. COD is not available for certain pin codes in remote areas.'
          },
        ].map(({ title, content }) => (
          <div key={title} style={{ background: '#fff', borderRadius: 20, padding: '36px', marginBottom: 24, border: '1px solid #f0e8ff', boxShadow: '0 4px 20px rgba(124,58,237,0.06)' }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 700, color: '#1a1a2e', marginBottom: 14 }}>{title}</h2>
            <p style={{ color: '#4b5563', lineHeight: 1.8, fontSize: 15, margin: 0 }}>{content}</p>
          </div>
        ))}
 
        <div style={{ background: 'linear-gradient(135deg, #1e1b4b, #4c1d95)', borderRadius: 20, padding: '36px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 700, color: '#fff', marginBottom: 12 }}>Questions About Your Order?</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, marginBottom: 24 }}>Reach us at shipping@lumebeauty.in or call +91 98765 43210</p>
          <a href="mailto:shipping@lumebeauty.in" style={{ padding: '14px 32px', background: '#fff', color: '#7c3aed', borderRadius: 50, fontWeight: 700, fontSize: 14, textDecoration: 'none', display: 'inline-block' }}>Email Us</a>
        </div>
      </div>
      <Footer />
    </div>
  );
}
 