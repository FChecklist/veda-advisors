import Link from 'next/link'

const gold = '#C9A84C'
const darkGreen = '#0D2B1F'
const midGreen = '#1B3A2D'

export const metadata = {
  title: 'B2B and Corporate Sales Consulting in India',
  description: 'B2B, key account management and corporate sales consulting in India, by Rajat Agarwal. Stage 0 is free.',
}

export default function IndiaPage() {
  return (
    <div style={{ background: darkGreen, minHeight: '100vh', fontFamily: 'Inter, sans-serif', color: '#fff' }}>
      {/* Nav */}
      <nav style={{ borderBottom: `1px solid ${gold}22`, padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/">
          <img src="/images/MAIN - Short Logo Veda logo Slate Teak BG.png" alt="Veda Advisors" style={{ height: '40px' }} />
        </Link>
        <Link href="/stage0" style={{ background: gold, color: darkGreen, padding: '10px 20px', borderRadius: '6px', fontWeight: 700, fontSize: '14px', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Start Free Assessment
        </Link>
      </nav>

      {/* Hero */}
      <section style={{ padding: '80px 24px 60px', maxWidth: '800px', margin: '0 auto' }}>
        <p style={{ color: gold, textTransform: 'uppercase', letterSpacing: '3px', fontSize: '12px', fontWeight: 700, marginBottom: '20px' }}>
          🇮🇳 India — B2B and Corporate Sales
        </p>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 900, lineHeight: 1.15, marginBottom: '24px' }}>
          INDIAN BUSINESSES.<br />
          <span style={{ color: gold }}>INDIAN BUYERS.<br />KEY ACCOUNTS.</span>
        </h1>
        <p style={{ color: '#bbb', fontSize: '18px', lineHeight: 1.8, marginBottom: '32px', maxWidth: '600px' }}>
          Rajat Sir consults on B2B, key account management and corporate sales, drawing on 28 years in business — closing deals and negotiating.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Link href="/stage0" style={{ background: gold, color: darkGreen, padding: '16px 32px', borderRadius: '8px', fontWeight: 800, fontSize: '16px', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Start Stage 0 — Free →
          </Link>
          <a href="https://wa.me/919650397480" target="_blank" rel="noopener"
            style={{ background: '#25D366', color: '#fff', padding: '16px 24px', borderRadius: '8px', fontWeight: 700, fontSize: '16px', textDecoration: 'none' }}>
            📱 WhatsApp Rajat Sir
          </a>
        </div>
      </section>

      {/* India-specific proof */}
      <section style={{ background: midGreen, padding: '60px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={{ color: gold, textTransform: 'uppercase', letterSpacing: '3px', fontSize: '12px', fontWeight: 700, marginBottom: '32px', textAlign: 'center' }}>
            Experience Behind the Advice
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginBottom: '48px' }}>
            {[
              { value: '150,000+', label: 'professionals trained', title: 'Training' },
              { value: '1,000+', label: 'sessions delivered', title: 'Sessions' },
            ].map(s => (
              <div key={s.title} style={{ background: darkGreen, border: `1px solid ${gold}33`, borderRadius: '12px', padding: '24px' }}>
                <p style={{ color: gold, fontSize: '22px', fontWeight: 900, marginBottom: '4px' }}>{s.value}</p>
                <p style={{ color: '#888', fontSize: '12px', marginBottom: '12px' }}>{s.label}</p>
                <p style={{ color: '#fff', fontWeight: 600 }}>{s.title}</p>
              </div>
            ))}
            <div style={{ background: darkGreen, border: `1px solid ${gold}33`, borderRadius: '12px', padding: '24px' }}>
              <p style={{ color: gold, fontSize: '22px', fontWeight: 900, marginBottom: '4px' }}>28</p>
              <p style={{ color: '#888', fontSize: '12px', marginBottom: '12px' }}>years experience</p>
              <p style={{ color: '#fff', fontWeight: 600 }}>In business</p>
              <p style={{ color: '#777', fontSize: '13px' }}>High stakes deals and negotiations</p>
            </div>
          </div>
        </div>
      </section>

      {/* India-specific content */}
      <section style={{ padding: '60px 24px', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '32px' }}>
          Why Selling to Indian Companies Is Different —<br />
          <span style={{ color: gold }}>And Why That Matters</span>
        </h2>
        {[
          { title: 'Indian Buyers Need a Different Approach', body: 'A pitch that works in another market may not work with an Indian company or a family-run business. The relationship dynamics, the buying process, the negotiation style — all different.' },
          { title: 'You Know the Right People — You Just Don\'t Know How to Approach Them', body: 'Many businesses are one or two connections away from the right decision maker. The problem is not only access. It is approach. The work is planning how to approach YOUR specific account.' },
          { title: 'The Godfather Offer in the Indian Context', body: 'In India, the deal is often made before the purchase order. The relationship, the storytelling, the structure of the offer — these are different here. Rajat Sir shows you how to structure a deal an Indian buyer cannot refuse.' },
        ].map((item, i) => (
          <div key={i} style={{ borderLeft: `3px solid ${gold}`, paddingLeft: '24px', marginBottom: '32px' }}>
            <h3 style={{ color: gold, fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>{item.title}</h3>
            <p style={{ color: '#bbb', lineHeight: 1.8 }}>{item.body}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section style={{ background: midGreen, borderTop: `1px solid ${gold}22`, borderBottom: `1px solid ${gold}22`, padding: '60px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '16px' }}>
          Stage 0 Is Free.<br /><span style={{ color: gold }}>Start Today.</span>
        </h2>
        <p style={{ color: '#888', marginBottom: '32px', fontSize: '16px' }}>
          7 questions. 10 minutes. Rajat Sir reviews every submission personally.
        </p>
        <Link href="/stage0" style={{ display: 'inline-block', background: gold, color: darkGreen, padding: '18px 48px', borderRadius: '8px', fontWeight: 800, fontSize: '17px', textDecoration: 'none', textTransform: 'uppercase', letterSpacing: '1px' }}>
          Begin Stage 0 — Free →
        </Link>
      </section>

      <footer style={{ padding: '24px', textAlign: 'center', color: '#555', fontSize: '13px' }}>
        © 2026 Veda Advisors | Rajat Rajkamal Agarwal | <a href="mailto:rajatkamalagarwal@gmail.com" style={{ color: '#666' }}>rajatkamalagarwal@gmail.com</a>
      </footer>
    </div>
  )
}
