import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import ProductCard from '../components/ProductCard';

/* ---------- All Products Data ---------- */
const allProducts = [
  // CONES
  {
    id: 1, category: 'cones',
    name: 'Strawberry Waffle Cone',
    description: 'Crispy golden waffle cone with fresh strawberry gelato and crushed wafers.',
    price: 60, unit: 'cone',
    imageSrc: '/images/cone.png',
    badge: 'Best Seller',
  },
  {
    id: 2, category: 'cones',
    name: 'Kesar Pista Cone',
    description: 'Saffron-infused ice cream loaded with real pistachio nuts in a chocolate-dipped cone.',
    price: 75, unit: 'cone',
    imageSrc: '/images/cone.png',
  },
  {
    id: 3, category: 'cones',
    name: 'Belgian Dark Choco',
    description: 'Rich, velvety Belgian dark chocolate ice cream on a sugar cone with cocoa nibs.',
    price: 80, unit: 'cone',
    imageSrc: '/images/cone.png',
    badge: 'Premium',
    badgeStyle: { background: 'linear-gradient(135deg,#5d4037,#3e2723)' },
  },
  // CUPS
  {
    id: 4, category: 'cups',
    name: 'Triple Delight Cup',
    description: 'Three scoops of chocolate, mango & vanilla, topped with rainbow sprinkles and a cherry.',
    price: 90, unit: 'cup',
    imageSrc: '/images/cup.png',
    badge: 'Popular',
    badgeStyle: { background: 'linear-gradient(135deg,#f9a825,#f57f17)' },
  },
  {
    id: 5, category: 'cups',
    name: 'Mango Mania Cup',
    description: 'Alphonso mango ice cream with mango chunks and a drizzle of fresh mango coulis.',
    price: 80, unit: 'cup',
    imageSrc: '/images/cup.png',
  },
  {
    id: 6, category: 'cups',
    name: 'Kids Mini Fun Cup',
    description: 'One scoop of bubblegum or strawberry ice cream with colourful sprinkles. Perfect for little ones!',
    price: 45, unit: 'cup',
    imageSrc: '/images/cup.png',
    badge: "Kids Fav",
    badgeStyle: { background: 'linear-gradient(135deg,#ec407a,#ad1457)' },
  },
  // FAMILY
  {
    id: 7, category: 'family',
    name: 'Family Fiesta Pack – 1L',
    description: 'Choose your favourite flavour. Perfect for movie nights and family dinners.',
    price: 320, unit: 'litre',
    imageSrc: '/images/family_pack.png',
    badge: 'Best Value',
  },
  {
    id: 8, category: 'family',
    name: 'Party Pack – 2L',
    description: '2-litre jumbo pack with 2 flavours of your choice. Ideal for birthdays and celebrations.',
    price: 600, unit: '2 litres',
    imageSrc: '/images/family_pack.png',
    badge: 'Party Size',
    badgeStyle: { background: 'linear-gradient(135deg,#7b1fa2,#4a148c)' },
  },
  {
    id: 9, category: 'family',
    name: 'Celebration Pack – 5L',
    description: '5-litre mega pack with up to 4 flavours. For weddings, functions & big celebrations.',
    price: 1400, unit: '5 litres',
    imageSrc: '/images/family_pack.png',
  },
  // SPECIAL
  {
    id: 10, category: 'special',
    name: 'Royal Sundae Bliss',
    description: '4 scoops, hot fudge, marshmallow, fresh fruit, whipped cream tower, and a golden wafer.',
    price: 180, unit: 'serve',
    imageSrc: '/images/special.png',
    badge: 'Signature',
    badgeStyle: { background: 'linear-gradient(135deg,#9c27b0,#6a1b9a)' },
  },
  {
    id: 11, category: 'special',
    name: 'Gulab Jamun Sundae',
    description: 'Warm gulab jamuns nestled in vanilla ice cream with rose syrup and crushed almonds.',
    price: 150, unit: 'serve',
    imageSrc: '/images/special.png',
  },
  {
    id: 12, category: 'special',
    name: 'Meetha Pan Ice Cream',
    description: 'A unique Indian twist — betel leaf ice cream with rose jam and gulkand. Utterly refreshing!',
    price: 120, unit: 'serve',
    imageSrc: '/images/special.png',
    badge: 'Desi Hit',
    badgeStyle: { background: 'linear-gradient(135deg,#00897b,#004d40)' },
  },
];

const tabs = [
  { id: 'all', label: '🔲 All' },
  { id: 'cones', label: '🍦 Cones' },
  { id: 'cups', label: '🥤 Cups' },
  { id: 'family', label: '📦 Family Packs' },
  { id: 'special', label: '✨ Special Flavours' },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all'
    ? allProducts
    : allProducts.filter((p) => p.category === activeTab);

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Products</span>
          </div>
          <h1>Our <span style={{ color: 'var(--primary-dark)' }}>Delicious</span> Menu</h1>
          <p>From classic cones to premium sundaes — something for every sweet tooth and every occasion.</p>
        </div>
      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="products-section">
        <div className="container">
          {/* Filter Tabs */}
          <div className="category-tabs" role="tablist" aria-label="Product categories">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="products-grid">
            {filtered.map((product, i) => (
              <Reveal key={product.id} delay={i % 4}>
                <ProductCard {...product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section">
        <div className="container">
          <Reveal className="cta-content">
            <h2>Want to Order in Bulk? 🎉</h2>
            <p>
              Planning a party, wedding, or corporate event? We offer custom bulk orders
              with special pricing. Contact us today!
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-accent">📞 Get a Quote</Link>
              <Link to="/about" className="btn btn-ghost">ℹ️ Our Story</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
