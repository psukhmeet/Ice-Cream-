import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import ProductCard from '../components/ProductCard';

/* ---------- Data ---------- */
const featuredProducts = [
  {
    id: 1,
    name: 'Strawberry Waffle Cone',
    category: 'Cones',
    description: 'A crispy golden waffle cone loaded with creamy fresh strawberry gelato.',
    price: 60,
    unit: 'cone',
    imageSrc: '/images/cone.png',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Triple Delight Cup',
    category: 'Cups',
    description: 'Three generous scoops of chocolate, mango & vanilla — topped with sprinkles.',
    price: 90,
    unit: 'cup',
    imageSrc: '/images/cup.png',
    badge: 'Popular',
    badgeStyle: { background: 'linear-gradient(135deg,#f9a825,#f57f17)' },
  },
  {
    id: 3,
    name: 'Family Fiesta Pack',
    category: 'Family Packs',
    description: '1 litre premium pack – choose from 20+ flavours. Perfect for gatherings.',
    price: 320,
    unit: 'litre',
    imageSrc: '/images/family_pack.png',
  },
  {
    id: 4,
    name: 'Royal Sundae Bliss',
    category: 'Special Flavours',
    description: 'Indulgent sundae with 4 scoops, hot fudge, fresh fruit & whipped cream glory.',
    price: 180,
    unit: 'serve',
    imageSrc: '/images/special.png',
    badge: 'Special',
    badgeStyle: { background: 'linear-gradient(135deg,#9c27b0,#6a1b9a)' },
  },
];

const whyUsItems = [
  { icon: '🥛', title: 'Fresh Ingredients', desc: 'We source only the purest, locally sourced dairy and fruits for an authentic taste.' },
  { icon: '🍫', title: '50+ Flavours', desc: 'Classic to exotic — our rotating menu has something new to discover every visit.' },
  { icon: '🌿', title: 'No Artificial Colours', desc: 'Natural food extracts only. Our ice creams are as pure as nature intended.' },
  { icon: '❤️', title: 'Made with Love', desc: 'Handcrafted in small batches by our passionate team every single day.' },
];

/* ---------- Counter Hook ---------- */
function useCounter(target, suffix = '', start = false) {
  const [value, setValue] = React.useState('0');
  useEffect(() => {
    if (!start) return;
    let current = 0;
    const duration = 1800;
    const step = target / (duration / 16);
    const update = () => {
      current = Math.min(current + step, target);
      setValue(`${Math.floor(current)}${suffix}`);
      if (current < target) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, [start, target, suffix]);
  return value;
}

/* ---------- Component ---------- */
export default function Home() {
  const [statsVisible, setStatsVisible] = React.useState(false);
  const statsRef = useRef(null);

  const flavours = useCounter(50, '+', statsVisible);
  const years = useCounter(15, '+', statsVisible);
  const fans = useCounter(10, 'K+', statsVisible);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsVisible(true); observer.disconnect(); } },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <span>⭐</span> Loved by thousands
              </div>
              <h1 className="hero-title">
                Life is <span className="highlight">Sweeter</span><br />
                with Every Scoop
              </h1>
              <p className="hero-desc">
                Discover handcrafted ice creams made with the finest ingredients.
                From classic Kesar Pista to exotic Belgian Chocolate – every scoop
                is a journey of flavour.
              </p>
              <div className="hero-actions">
                <Link to="/products" className="btn btn-primary">
                  🍦 Explore Flavours
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  📍 Visit Us
                </Link>
              </div>
              <div className="hero-stats" ref={statsRef}>
                <div className="hero-stat">
                  <h3>{flavours}</h3>
                  <p>Flavours</p>
                </div>
                <div className="hero-stat">
                  <h3>{years}</h3>
                  <p>Years Est.</p>
                </div>
                <div className="hero-stat">
                  <h3>{fans}</h3>
                  <p>Happy Fans</p>
                </div>
              </div>
            </div>

            <div className="hero-image-wrap">
              <span className="decorative-dot dot-1" />
              <span className="decorative-dot dot-2" />
              <img src="/images/hero.png" alt="Delicious Chhabra Ice Cream scoops" loading="eager" />
              <div className="rating-tag">
                <span style={{ color: '#f9a825' }}>★</span>
                <span>4.9 / 5 Rating</span>
              </div>
              <div className="flavour-tag">
                🍓 50+ Flavours Available
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="featured-section" id="featured">
        <div className="container">
          <Reveal className="section-title">
            <h2>Our Star Picks</h2>
            <p>A taste of what makes Chhabra so special — crafted with love, served with joy.</p>
          </Reveal>

          <div className="product-grid">
            {featuredProducts.map((product, i) => (
              <Reveal key={product.id} delay={i}>
                <ProductCard {...product} />
              </Reveal>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Reveal>
              <Link to="/products" className="btn btn-outline">
                View All Products →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="values-section" id="why-us">
        <div className="container">
          <Reveal className="section-title">
            <h2>Why Choose Us?</h2>
            <p>We put love into every scoop. Here's what sets Chhabra apart.</p>
          </Reveal>
          <div className="values-grid">
            {whyUsItems.map((item, i) => (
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
      <section className="cta-section" id="cta">
        <div className="container">
          <Reveal className="cta-content">
            <h2>Ready for a Scoop of Happiness? 🍦</h2>
            <p>
              Come visit us at the parlour or place a bulk order for your next celebration.
              We'd love to sweeten your day!
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-accent">📞 Order Now</Link>
              <Link to="/products" className="btn btn-ghost">📋 See Full Menu</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
