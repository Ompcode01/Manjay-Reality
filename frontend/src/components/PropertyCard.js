import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiDroplet, FiMaximize2, FiMapPin, FiHeart } from 'react-icons/fi';
import { FaBed } from 'react-icons/fa';
import './PropertyCard.css';

export default function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false);

  const formatPrice = (price, status) => {
    if (status === 'For Rent') {
      return `₹${(price / 1000).toFixed(0)}K/mo`;
    }
    if (price >= 10000000) return `₹${(price / 10000000).toFixed(1)} Cr`;
    if (price >= 100000) return `₹${(price / 100000).toFixed(0)} L`;
    return `₹${price.toLocaleString()}`;
  };

  return (
    <div className="property-card">
      <div className="card-image-wrap">
        <img src={property.images[0]} alt={property.title} loading="lazy" />
        <div className="card-overlay">
          <span className={`tag ${property.status === 'For Sale' ? 'tag-sale' : 'tag-rent'}`}>
            {property.status}
          </span>
          <button
            className={`card-like${liked ? ' liked' : ''}`}
            onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
          >
            <FiHeart size={16} fill={liked ? 'currentColor' : 'none'} />
          </button>
        </div>
        <div className="card-type-badge">{property.type}</div>
      </div>

      <Link to={`/property/${property.id}`} className="card-body">
        <div className="card-price">{formatPrice(property.price, property.status)}</div>
        <h3 className="card-title">{property.title}</h3>
        <p className="card-location">
          <FiMapPin size={12} />
          {property.location.area}, {property.location.city}
        </p>

        <div className="card-divider" />

        <div className="card-specs">
          <span><FaBed size={13} /> {property.specs.bedrooms} Beds</span>
          <span><FiDroplet size={13} /> {property.specs.bathrooms} Baths</span>
          <span><FiMaximize2 size={13} /> {property.specs.area.toLocaleString()} sq ft</span>
        </div>
      </Link>
    </div>
  );
}
