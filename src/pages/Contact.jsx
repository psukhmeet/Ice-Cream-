import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const infoCards = [
  { icon: '📞', title: 'Phone', detail: '+91 98765 43210' },
  { icon: '✉️', title: 'Email', detail: 'hello@chhabraicecream.in' },
  { icon: '📍', title: 'Address', detail: '123, Sweets Lane, Civil Lines, Ludhiana, Punjab – 141001' },
  { icon: '🕐', title: 'Opening Hours', detail: 'Monday – Sunday: 11:00 AM – 10:30 PM' },
];

const socialLinks = [
  { href: '#', label: 'Facebook', icon: 'fa-brands fa-facebook-f' },
  { href: '#', label: 'Instagram', icon: 'fa-brands fa-instagram' },
  { href: '#', label: 'Twitter', icon: 'fa-brands fa-x-twitter' },
  { href: '#', label: 'YouTube', icon: 'fa-brands fa-youtube' },
];

const INITIAL = { name: '', phone: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = true;
    if (!form.email.trim()) newErrors.email = true;
    if (!form.message.trim()) newErrors.message = true;
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm(INITIAL);
      setTimeout(() => setSuccess(false), 6000);
    }, 1500);
  };

  return (
    <main>
      {/* ===== PAGE HERO ===== */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Contact</span>
          </div>
          <h1>Get in <span style={{ color: 'var(--primary-dark)' }}>Touch</span></h1>
          <p>Questions, orders, or just want to say hi? We're always happy to hear from you.</p>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">

            {/* Info */}
            <Reveal className="contact-info">
              <h2>We'd Love to<br />Hear From You 🍦</h2>
              <p className="desc">
                Whether you're planning a bulk order for a celebration, have feedback to share,
                or simply want to know today's fresh flavours — reach out anytime!
              </p>

              <div className="info-cards">
                {infoCards.map((card) => (
                  <div key={card.title} className="info-card">
                    <div className="i-icon">{card.icon}</div>
                    <div className="i-text">
                      <h4>{card.title}</h4>
                      <p>{card.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="contact-social-label">Follow us for daily flavour updates:</p>
              <div className="social-links">
                {socialLinks.map((s) => (
                  <a key={s.label} href={s.href} aria-label={s.label}>
                    <i className={s.icon} />
                  </a>
                ))}
              </div>
            </Reveal>

            {/* Form */}
            <Reveal className="contact-form-wrap" delay={1}>
              <h3>✉️ Send Us a Message</h3>
              <form onSubmit={handleSubmit} noValidate id="contact-form">

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name <span style={{ color: '#e53935' }}>*</span></label>
                    <input
                      type="text" id="name" name="name"
                      placeholder="Your full name"
                      value={form.name} onChange={handleChange}
                      className={errors.name ? 'error' : ''}
                      required autoComplete="name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel" id="phone" name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone} onChange={handleChange}
                      autoComplete="tel"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address <span style={{ color: '#e53935' }}>*</span></label>
                  <input
                    type="email" id="email" name="email"
                    placeholder="your@email.com"
                    value={form.email} onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    required autoComplete="email"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
                    <option value="" disabled>Select a subject…</option>
                    <option value="order">Bulk Order / Catering</option>
                    <option value="flavour">Flavour Inquiry</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message <span style={{ color: '#e53935' }}>*</span></label>
                  <textarea
                    id="message" name="message"
                    placeholder="Tell us how we can help…"
                    value={form.message} onChange={handleChange}
                    className={errors.message ? 'error' : ''}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn" disabled={loading} id="submit-btn">
                  {loading ? '⏳ Sending…' : '✉️ Send Message'}
                </button>

                {success && (
                  <div className="form-success" role="alert">
                    <span style={{ fontSize: '1.2rem' }}>✅</span>
                    <span>Your message has been sent! We'll get back to you within 24 hours. 🍦</span>
                  </div>
                )}
              </form>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ===== MAP SECTION ===== */}
      <section className="map-section">
        <div className="container">
          <Reveal className="section-title">
            <h2>Find Us Here</h2>
            <p>Come visit us at our parlour in Civil Lines, Ludhiana, Punjab.</p>
          </Reveal>
          <Reveal className="map-wrap">
            <iframe
              title="Chhabra Ice Cream Parlour Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3423.0782609374936!2d75.84737601511863!3d30.90094508159839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a83d8f77e6f67%3A0xcb33b45f7cbb6b90!2sCivil%20Lines%2C%20Ludhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1692000000000!5m2!1sen!2sin"
              width="600"
              height="420"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
