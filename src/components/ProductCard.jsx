import React, { useState } from 'react';

/**
 * ProductCard – reusable card component for ice cream products.
 * Props: name, category, description, price, unit, imageSrc, badge, badgeStyle
 */
export default function ProductCard({ name, category, description, price, unit = 'serve', imageSrc, badge, badgeStyle }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="product-card">
      <div className="card-img-wrap">
        <img src={imageSrc} alt={name} className="card-img" loading="lazy" />
        {badge && (
          <span className="card-badge" style={badgeStyle}>
            {badge}
          </span>
        )}
      </div>
      <div className="card-body">
        <p className="card-category">{category}</p>
        <h3 className="card-name">{name}</h3>
        <p className="card-desc">{description}</p>
        <div className="card-footer-row">
          <div className="price">
            ₹{price} <span>/ {unit}</span>
          </div>
          <button
            className={`add-btn${added ? ' added' : ''}`}
            onClick={handleAdd}
            aria-label={`Add ${name} to order`}
          >
            {added ? '✓' : '+'}
          </button>
        </div>
      </div>
    </div>
  );
}
