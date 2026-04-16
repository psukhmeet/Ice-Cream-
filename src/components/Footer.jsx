import React from 'react';
import { Link } from 'react-router-dom';

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

const menuItems = [
  { label: 'Ice Cream Cones', to: '/products' },
  { label: 'Ice Cream Cups', to: '/products' },
  { label: 'Family Packs', to: '/products' },
  { label: 'Sundaes & Specials', to: '/products' },
];

const contactItems = [
  { icon: '📞', label: '+91 98765 43210' },
  { icon: '✉️', label: 'hello@chhabraicecream.in' },
  { icon: '📍', label: '123, Sweets Lane, Civil Lines, Ludhiana, Punjab – 141001' },
  { icon: '🕐', label: 'Mon – Sun: 11:00 AM – 10:30 PM' },
];

const socialLinks = [
  { href: '#', icon: 'f', label: 'Facebook', cls: 'fa-brands fa-facebook-f' },
  { href: '#', icon: 'in', label: 'Instagram', cls: 'fa-brands fa-instagram' },
  { href: '#', icon: 'x', label: 'Twitter', cls: 'fa-brands fa-x-twitter' },
  { href: '#', icon: 'yt', label: 'YouTube', cls: 'fa-brands fa-youtube' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <span className="logo-name">🍦 Chhabra</span>
            <p>
              Your neighbourhood ice cream haven since 2009. We believe that a perfect
              scoop can make any moment unforgettable.
            </p>
            <div className="social-links">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}>
                  <i className={s.cls} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <nav className="footer-links">
              {footerLinks.map((l) => (
                <Link key={l.to} to={l.to}>{l.label}</Link>
              ))}
            </nav>
          </div>

          {/* Menu */}
          <div className="footer-col">
            <h4>Menu</h4>
            <nav className="footer-links">
              {menuItems.map((m) => (
                <Link key={m.label} to={m.to}>{m.label}</Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact-list">
              {contactItems.map((c) => (
                <li key={c.label}>
                  <span className="icon">{c.icon}</span>
                  <span>{c.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} <span>Chhabra Ice Cream Parlour</span>. All rights reserved.</p>
          <p>Made with <span>❤️</span> in Punjab, India</p>
        </div>
      </div>
    </footer>
  );
}
