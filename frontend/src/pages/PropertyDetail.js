import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FiDroplet, FiMaximize2, FiMapPin, FiPhone, FiMail, FiCheck, FiArrowLeft, FiCalendar, FiHome } from 'react-icons/fi';
import { FaBed } from 'react-icons/fa';
import './PropertyDetail.css';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios.get(`/api/properties/${id}`)
      .then(res => { setProperty(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  const formatPrice = (price, status) => {
    if (status === 'For Rent') return `₹${(price/1000).toFixed(0)}K / month`;
    if (price >= 10000000) return `₹${(price/10000000).toFixed(2)} Crore`;
    if (price >= 100000) return `₹${(price/100000).toFixed(0)} Lakh`;
    return `₹${price.toLocaleString()}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('/api/contact', { ...form, propertyId: id });
      setSubmitted(true);
    } catch {
      alert('Failed to send. Please try again.');
    }
    setSubmitting(false);
  };

  if (loading) return (
    <div className="detail-loading">
      <div className="loading-pulse">Loading property details...</div>
    </div>
  );

  if (!property) return (
    <div className="detail-loading">
      <h2>Property not found</h2>
      <Link to="/listings" className="btn btn-primary" style={{marginTop: 20}}>Back to Listings</Link>
    </div>
  );

  return (
    <div className="detail-page">
      {/* Gallery */}
      <div className="detail-gallery">
        <div className="gallery-main">
          <img src={property.images[activeImg]} alt={property.title} />
          <div className="gallery-badge-group">
            <span className={`tag ${property.status === 'For Sale' ? 'tag-sale' : 'tag-rent'}`}>
              {property.status}
            </span>
            <span className="tag" style={{background:'rgba(0,0,0,0.6)', color:'var(--light-muted)', border:'1px solid var(--border)'}}>
              {property.type}
            </span>
          </div>
        </div>
        <div className="gallery-thumbs">
          {property.images.map((img, i) => (
            <button key={i} className={`thumb${activeImg === i ? ' active' : ''}`}
              onClick={() => setActiveImg(i)}>
              <img src={img} alt={`View ${i+1}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="container detail-body">
        <div className="detail-main">
          {/* Back */}
          <Link to="/listings" className="back-link"><FiArrowLeft /> Back to Listings</Link>

          {/* Title block */}
          <div className="detail-title-block">
            <div>
              <h1 className="detail-title">{property.title}</h1>
              <p className="detail-location">
                <FiMapPin size={14} />
                {property.location.address}, {property.location.area}, {property.location.city}, {property.location.state}
              </p>
            </div>
            <div className="detail-price">{formatPrice(property.price, property.status)}</div>
          </div>

          {/* Specs */}
          <div className="detail-specs">
            <div className="spec-item"><FaBed size={18} /><strong>{property.specs.bedrooms}</strong><span>Bedrooms</span></div>
            <div className="spec-item"><FiDroplet size={18} /><strong>{property.specs.bathrooms}</strong><span>Bathrooms</span></div>
            <div className="spec-item"><FiMaximize2 size={18} /><strong>{property.specs.area.toLocaleString()}</strong><span>{property.specs.areaUnit}</span></div>
            <div className="spec-item"><FiHome size={18} /><strong>{property.specs.floors}</strong><span>Floors</span></div>
            <div className="spec-item"><FiCalendar size={18} /><strong>{property.specs.parking}</strong><span>Parking</span></div>
          </div>

          {/* Description */}
          <div className="detail-section">
            <h2>About This Property</h2>
            <div className="gold-divider" />
            <p className="detail-desc">{property.description}</p>
          </div>

          {/* Features */}
          <div className="detail-section">
            <h2>Amenities & Features</h2>
            <div className="gold-divider" />
            <div className="features-grid">
              {property.features.map((f, i) => (
                <div key={i} className="feature-item">
                  <FiCheck size={14} style={{color: 'var(--gold)'}} />
                  {f}
                </div>
              ))}
            </div>
          </div>

          {/* Property Details Table */}
          <div className="detail-section">
            <h2>Property Details</h2>
            <div className="gold-divider" />
            <div className="detail-table">
              <div className="detail-row"><span>Property ID</span><strong>{property.id}</strong></div>
              <div className="detail-row"><span>Type</span><strong>{property.type}</strong></div>
              <div className="detail-row"><span>Status</span><strong>{property.status}</strong></div>
              <div className="detail-row"><span>Area</span><strong>{property.specs.area.toLocaleString()} {property.specs.areaUnit}</strong></div>
              <div className="detail-row"><span>Facing</span><strong>{property.specs.facing}</strong></div>
              <div className="detail-row"><span>City</span><strong>{property.location.city}</strong></div>
              <div className="detail-row"><span>Pincode</span><strong>{property.location.pincode}</strong></div>
              <div className="detail-row"><span>Listed</span><strong>{new Date(property.listedAt).toLocaleDateString('en-IN', { year:'numeric', month:'long', day:'numeric'})}</strong></div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="detail-sidebar">
          {/* Agent Card */}
          <div className="agent-card">
            <div className="agent-header">
              <img src={property.agent.image} alt={property.agent.name} className="agent-img" />
              <div>
                <p className="agent-label">Listed by</p>
                <h4 className="agent-name">{property.agent.name}</h4>
                <p className="agent-company">Manjay Reality</p>
              </div>
            </div>
            <div className="agent-actions">
              <a href={`tel:${property.agent.phone}`} className="btn btn-primary" style={{width:'100%', justifyContent:'center'}}>
                <FiPhone /> Call Agent
              </a>
              <a href={`mailto:hello@manjayreality.com`} className="btn btn-outline" style={{width:'100%', justifyContent:'center', marginTop: 10}}>
                <FiMail /> Send Email
              </a>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="inquiry-card">
            <h3>Send Inquiry</h3>
            {submitted ? (
              <div className="inquiry-success">
                <FiCheck size={28} style={{color:'var(--gold)'}} />
                <p>Your inquiry has been sent! Our agent will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="inquiry-form">
                <input type="text" placeholder="Your Name *" required
                  value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} />
                <input type="email" placeholder="Email Address *" required
                  value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} />
                <input type="tel" placeholder="Phone Number"
                  value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))} />
                <textarea rows="4" placeholder="Your message..."
                  value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}
                  defaultValue={`Hi, I'm interested in ${property.title}. Please share more details.`}
                />
                <button type="submit" className="btn btn-primary" style={{width:'100%', justifyContent:'center'}} disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
