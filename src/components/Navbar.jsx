import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const mobileNavRef = useRef(null);

  // Scroll effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuOpen && mobileNavRef.current && !mobileNavRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const navItems = [
    { label: 'Home', to: '/', icon: '🏠' },
    { label: 'About Us', to: '/about', icon: 'ℹ️' },
    { label: 'Products', to: '/products', icon: '🍦' },
    { label: 'Contact', to: '/contact', icon: '✉️' },
  ];

  const isActive = (to) => {
    if (to === '/') return pathname === '/';
    return pathname.startsWith(to);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="container nav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo" aria-label="Chhabra Ice Cream Parlour Home">
            <div className="logo-icon">🍦</div>
            <div className="logo-text">
              <span className="logo-name">Chhabra</span>
              <span className="logo-sub">Ice Cream Parlour</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="nav-links">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={isActive(item.to) ? 'active' : ''}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/contact" className="nav-cta">Order Now</Link>
          </div>

          {/* Hamburger */}
          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div
        ref={mobileNavRef}
        className={`mobile-nav${menuOpen ? ' open' : ''}`}
        aria-hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={isActive(item.to) ? 'active' : ''}
            onClick={() => setMenuOpen(false)}
          >
            <span>{item.icon}</span> {item.label}
          </Link>
        ))}
      </div>
    </>
  );
}
