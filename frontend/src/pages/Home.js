import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { FiArrowRight, FiShield, FiAward, FiUsers, FiHome } from 'react-icons/fi';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('/api/properties/featured'),
      axios.get('/api/stats')
    ]).then(([propRes, statsRes]) => {
      setFeatured(propRes.data.properties);
      setStats(statsRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const whyUs = [
    { icon: <FiShield size={28} />, title: 'Verified Listings', desc: 'Every property is personally inspected and legally verified by our expert team.' },
    { icon: <FiAward size={28} />, title: 'Luxury Specialists', desc: 'Focused exclusively on premium and ultra-luxury properties across India.' },
    { icon: <FiUsers size={28} />, title: 'Dedicated Agents', desc: 'A dedicated relationship manager guides you through every step of the journey.' },
    { icon: <FiHome size={28} />, title: '100+ Curated Homes', desc: 'Handpicked portfolio spanning penthouses, villas, bungalows, and more.' },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-bg-img" />
          <div className="hero-bg-overlay" />
        </div>

        <div className="container hero-content">
          <div className="hero-badge fade-up">
            <span>✦</span> Premium Real Estate
          </div>
          <h1 className="hero-title fade-up fade-up-1">
            Find Your<br />
            <em>Perfect</em> Home
          </h1>
          <p className="hero-sub fade-up fade-up-2">
            India's most curated collection of luxury residences.<br />
            Where every space tells a story of distinction.
          </p>

          <div className="hero-search fade-up fade-up-3">
            <SearchBar />
          </div>

          <div className="hero-stats fade-up">
            <div className="hero-stat">
              <strong>{stats.totalListings || '—'}</strong>
              <span>Total Listings</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>{stats.cities || '—'}</strong>
              <span>Cities</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>{stats.agents || '—'}</strong>
              <span>Expert Agents</span>
            </div>
          </div>
        </div>

        <div className="hero-scroll">
          <div className="scroll-line" />
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Handpicked for You</p>
              <h2 className="section-title">Featured Properties</h2>
              <div className="gold-divider" />
            </div>
            <Link to="/listings" className="btn btn-outline">
              View All <FiArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="loading-grid">
              {[1,2,3].map(i => <div key={i} className="card-skeleton" />)}
            </div>
          ) : (
            <div className="properties-grid">
              {featured.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* Why Us */}
      <section className="section why-us-section">
        <div className="container">
          <div className="why-us-header">
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title">The Manjay Reality Difference</h2>
            <div className="gold-divider" style={{margin: '16px auto'}} />
            <p className="section-desc">
              We don't just find you a house — we find you a home that reflects who you are.
            </p>
          </div>
          <div className="why-us-grid">
            {whyUs.map((item, i) => (
              <div className="why-card" key={i}>
                <div className="why-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities Banner */}
      <section className="section-sm cities-section">
        <div className="container">
          <p className="section-label" style={{textAlign:'center', marginBottom: 16}}>We operate in</p>
          <div className="cities-strip">
            {['Mumbai', 'Pune', 'Bangalore', 'Delhi', 'Goa', 'Jaipur', 'Hyderabad', 'Chennai'].map(c => (
              <Link key={c} to={`/listings?city=${c}`} className="city-chip">{c}</Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <h2 className="cta-title">Ready to Find Your Dream Home?</h2>
            <p className="cta-sub">Get a free consultation with our luxury property specialists.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Talk to an Expert <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
