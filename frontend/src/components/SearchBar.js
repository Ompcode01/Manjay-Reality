import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import './SearchBar.css';

export default function SearchBar({ compact = false }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('search', query);
    if (status !== 'All') params.set('status', status);
    if (type !== 'All') params.set('type', type);
    navigate(`/listings?${params.toString()}`);
  };

  return (
    <form className={`search-bar${compact ? ' compact' : ''}`} onSubmit={handleSearch}>
      <div className="search-tabs">
        {['All', 'For Sale', 'For Rent'].map(s => (
          <button
            key={s}
            type="button"
            className={`search-tab${status === s ? ' active' : ''}`}
            onClick={() => setStatus(s)}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="search-inputs">
        <div className="search-field search-location">
          <FiMapPin size={16} />
          <input
            type="text"
            placeholder="Search city, area, or property name..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>

        <div className="search-divider" />

        <select value={type} onChange={e => setType(e.target.value)} className="search-select">
          <option value="All">All Types</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Bungalow">Bungalow</option>
          <option value="Studio">Studio</option>
        </select>

        <button type="submit" className="btn btn-primary search-submit">
          <FiSearch size={16} />
          {!compact && <span>Search</span>}
        </button>
      </div>
    </form>
  );
}
