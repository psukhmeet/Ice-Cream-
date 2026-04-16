import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const qualityItems = [
  { icon: '🥛', title: 'Farm-Fresh Dairy', desc: 'We partner with local Punjab dairy farms to ensure our milk and cream are as fresh as they get. No preservatives, ever.' },
  { icon: '🍓', title: 'Seasonal Fruits', desc: 'Our fruit flavours change with the season — strawberry in spring, mango in summer — so you always get peak freshness.' },
  { icon: '🌿', title: 'No Artificial Colours', desc: 'We use turmeric for golden hues, beetroot for pink, and matcha for green. Nature\'s rainbow, no chemicals.' },
  { icon: '👨‍🍳', title: 'Handcrafted Daily', desc: 'Our ice creams are churned fresh every morning in small batches, preserving texture and intensity of flavour.' },
  { icon: '🔬', title: 'Quality Tested', desc: 'Every batch undergoes taste and hygiene checks before it reaches you. We never compromise on standards.' },
  { icon: '🌱', title: 'Eco-Friendly', desc: 'From biodegradable cups to recyclable packaging — we\'re committed to a sweeter planet too.' },
];

const features = [
  { icon: '🥛', label: '100% Fresh Dairy' },
  { icon: '🌸', label: 'Natural Flavours' },
  { icon: '🏅', label: 'Award-Winning Taste' },
  { icon: '🤝', label: 'Family-Run Since 2009' },
];

export default function About() {
  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>About Us</span>
          </div>
          <h1>Our Sweet <span style={{ color: 'var(--primary-dark)' }}>Story</span></h1>
          <p>From a small neighbourhood parlour to a beloved Punjab landmark — here's how it all began.</p>
        </div>
      </section>

      {/* ===== OUR STORY ===== */}
      <section className="about-story">
        <div className="container">
          <div className="about-grid">
            <Reveal className="about-img-wrap">
              <img src="/images/hero.png" alt="Chhabra Ice Cream Parlour – Our Story" loading="lazy" />
            </Reveal>

            <Reveal className="about-text" delay={1}>
              <h2>A Legacy Built on<br />Pure Flavour &amp; Love</h2>
              <p>
                It all began in 2009 when Shri Ramesh Chhabra, armed with a passion for desserts
                and a secret family recipe, opened a tiny ice cream stall in the heart of Civil Lines,
                Ludhiana. What started as a modest venture with just five flavours quickly became
                the talk of the town.
              </p>
              <p>
                Word spread fast — people drove miles for a scoop of our signature Kesar Pista and the
                unforgettable Belgian Dark Chocolate. Within two years, we moved from a street cart to
                our cozy parlour, welcoming families, couples, and children who made us a part of their
                most cherished memories.
              </p>
              <p>
                Today, Chhabra Ice Cream Parlour is more than a shop — it's a landmark. With{' '}
                <strong>50+ flavours</strong>, a dedicated team, and the same handcrafted passion as
                day one, we serve thousands of scoops of happiness every month.
              </p>

              <div className="about-features">
                {features.map((f) => (
                  <div key={f.label} className="about-feature">
                    <div className="f-icon">{f.icon}</div>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>

              <Link to="/products" className="btn btn-primary">
                Explore Our Menu →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== QUALITY SECTION ===== */}
      <section className="values-section">
        <div className="container">
          <Reveal className="section-title">
            <h2>Our Commitment to Quality</h2>
            <p>Every ingredient, every step, every scoop — perfected for you.</p>
          </Reveal>
          <div className="values-grid">
            {qualityItems.map((item, i) => (
              <Reveal key={item.title} delay={i} className="value-card">
                <div className="value-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section">
        <div className="container">
          <Reveal className="cta-content">
            <h2>Come Meet the Chhabra Family 🍦</h2>
            <p>We'd love to have you visit us. Drop by, say hello, and taste the difference that love makes.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-accent">📍 Find Us</Link>
              <Link to="/products" className="btn btn-ghost">🍦 View Menu</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
