import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import './About.css';

const team = [
  { name: 'Manjay Sharma', role: 'Founder & CEO', img: 'https://i.pravatar.cc/300?img=3' },
  { name: 'Shantanu Patil', role: 'Head of Luxury Sales', img: 'https://i.pravatar.cc/300?img=3' },
  { name: 'Ayush Aryan', role: 'Senior Property Consultant', img: 'https://i.pravatar.cc/300?img=68' },
  { name: 'Omprakash Pandey', role: 'Investment Advisor', img: 'https://i.pravatar.cc/300?img=68' },
];

const milestones = [
  { year: '2015', event: 'Founded in Mumbai with a vision for luxury real estate.' },
  { year: '2017', event: 'Expanded to Pune, Bangalore, and Goa markets.' },
  { year: '2019', event: 'Crossed ₹500 Crore in successful transactions.' },
  { year: '2021', event: 'Launched digital-first property discovery platform.' },
  { year: '2023', event: 'Now operating across 6 cities with 8 specialist agents.' },
];

export default function About() {
  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <p className="section-label">Our Story</p>
          <h1>Luxury Real Estate,<br /><em>Redefined.</em></h1>
          <div className="gold-divider" />
          <p>
            Since 2015, Manjay Reality has been India's most trusted curator of extraordinary homes.
            We believe a home is more than a transaction — it's a legacy.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container about-mission">
          <div className="mission-text">
            <p className="section-label">Our Mission</p>
            <h2 className="section-title">We Curate. We Connect. We Deliver.</h2>
            <div className="gold-divider" />
            <p>
              Manjay Reality was founded on the belief that finding an extraordinary home should
              itself be an extraordinary experience. We work exclusively in the premium segment,
              ensuring every listing meets our rigorous standards of quality, authenticity, and value.
            </p>
            <p style={{marginTop: 16}}>
              Our advisors aren't just agents — they're lifestyle consultants who understand
              that the right home matches not just a budget, but a vision of life.
            </p>
            <Link to="/contact" className="btn btn-primary" style={{marginTop: 28}}>
              Work With Us <FiArrowRight />
            </Link>
          </div>
          <div className="mission-stats">
            <div className="m-stat"><strong>₹2000 Cr+</strong><span>Total transactions</span></div>
            <div className="m-stat"><strong>500+</strong><span>Happy families</span></div>
            <div className="m-stat"><strong>8+</strong><span>Years of expertise</span></div>
            <div className="m-stat"><strong>6</strong><span>Cities</span></div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-sm timeline-section">
        <div className="container">
          <p className="section-label" style={{textAlign:'center'}}>Our Journey</p>
          <h2 className="section-title" style={{textAlign:'center', marginBottom: 48}}>Milestones</h2>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div className="timeline-item" key={i}>
                <div className="tl-year">{m.year}</div>
                <div className="tl-dot" />
                <div className="tl-content">{m.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div style={{textAlign:'center', marginBottom: 48}}>
            <p className="section-label">The People Behind</p>
            <h2 className="section-title">Meet Our Team</h2>
            <div className="gold-divider" style={{margin: '12px auto'}} />
          </div>
          <div className="team-grid">
            {team.map((t, i) => (
              <div className="team-card" key={i}>
                <img src={t.img} alt={t.name} />
                <h4>{t.name}</h4>
                <p>{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
