import React, { useState } from 'react';
import axios from 'axios';
import { FiPhone, FiMail, FiMapPin, FiCheck } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('/api/contact', form);
      setSubmitted(true);
    } catch {
      alert('Something went wrong. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1>Let's Find Your<br /><em>Perfect Home</em></h1>
          <div className="gold-divider" />
          <p>Our luxury property specialists are here to guide you every step of the way.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          {/* Info */}
          <div className="contact-info">
            <h2>Contact Details</h2>
            <p>Reach us through any of the following channels and we'll respond within 24 hours.</p>

            <div className="info-items">
              <div className="info-item">
                <div className="info-icon"><FiMapPin size={20} /></div>
                <div>
                  <h4>Office Address</h4>
                  <p>301, Prestige Tower, Bandra West,<br />Mumbai, Maharashtra - 400050</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FiPhone size={20} /></div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                  <br />
                  <a href="tel:+912226501234">+91 22 2650 1234</a>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon"><FiMail size={20} /></div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:hello@manjayreality.com">hello@manjayreality.com</a>
                  <br />
                  <a href="mailto:sales@manjayreality.com">sales@manjayreality.com</a>
                </div>
              </div>
            </div>

            <div className="office-hours">
              <h4>Office Hours</h4>
              <p>Monday – Saturday: 9:00 AM – 7:00 PM</p>
              <p>Sunday: 10:00 AM – 4:00 PM</p>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            <h2>Send a Message</h2>
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon"><FiCheck size={32} /></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. A member of our team will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input type="text" required placeholder="Rajesh Kumar"
                      value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" required placeholder="rajesh@example.com"
                      value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210"
                    value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea rows="5" required placeholder="Tell us what kind of property you're looking for..."
                    value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))} />
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting}
                  style={{width:'100%', justifyContent:'center', padding:'16px'}}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
