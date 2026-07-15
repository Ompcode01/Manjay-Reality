import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import { FiFilter, FiX, FiSliders } from 'react-icons/fi';
import './Listings.css';

const TYPES = ['All', 'Apartment', 'Villa', 'Penthouse', 'Bungalow', 'Studio'];
const STATUSES = ['All', 'For Sale', 'For Rent'];
const CITIES = ['All', 'Mumbai', 'Pune', 'Bangalore', 'Delhi', 'Goa', 'Jaipur'];
const BEDROOMS = ['Any', '1', '2', '3', '4', '5+'];

export default function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    type: searchParams.get('type') || 'All',
    status: searchParams.get('status') || 'All',
    city: searchParams.get('city') || 'All',
    bedrooms: 'Any',
    minPrice: '',
    maxPrice: '',
    search: searchParams.get('search') || '',
  });

  const updateFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }));

  const buildParams = (f) => {
    const p = {};
    if (f.type !== 'All') p.type = f.type;
    if (f.status !== 'All') p.status = f.status;
    if (f.city !== 'All') p.city = f.city;
    if (f.bedrooms !== 'Any') p.bedrooms = f.bedrooms;
    if (f.minPrice) p.minPrice = f.minPrice;
    if (f.maxPrice) p.maxPrice = f.maxPrice;
    if (f.search) p.search = f.search;
    return p;
  };

  const clearFilters = () => {
    setFilters({ type: 'All', status: 'All', city: 'All', bedrooms: 'Any', minPrice: '', maxPrice: '', search: '' });
  };

  useEffect(() => {
    setLoading(true);
    const params = buildParams(filters);
    axios.get('/api/properties', { params })
      .then(res => {
        setProperties(res.data.properties);
        setCount(res.data.count);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [filters]);

  const hasActiveFilters = filters.type !== 'All' || filters.status !== 'All' ||
    filters.city !== 'All' || filters.bedrooms !== 'Any' ||
    filters.minPrice || filters.maxPrice || filters.search;

  return (
    <div className="listings-page">
      {/* Page Header */}
      <div className="listings-header">
        <div className="container">
          <p className="section-label">Our Portfolio</p>
          <h1>Browse Properties</h1>
          <p>Discover {count} curated luxury properties across India's finest destinations.</p>
        </div>
      </div>

      <div className="container listings-layout">
        {/* Sidebar Filters */}
        <aside className={`filters-sidebar${showFilters ? ' open' : ''}`}>
          <div className="filters-header">
            <h3><FiSliders size={16} /> Filters</h3>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="clear-filters">
                <FiX size={14} /> Clear all
              </button>
            )}
          </div>

          <div className="filter-group">
            <label>Property Type</label>
            <div className="filter-chips">
              {TYPES.map(t => (
                <button key={t} className={`chip${filters.type === t ? ' active' : ''}`}
                  onClick={() => updateFilter('type', t)}>{t}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Listing Status</label>
            <div className="filter-chips">
              {STATUSES.map(s => (
                <button key={s} className={`chip${filters.status === s ? ' active' : ''}`}
                  onClick={() => updateFilter('status', s)}>{s}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>City</label>
            <select value={filters.city} onChange={e => updateFilter('city', e.target.value)}>
              {CITIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label>Min. Bedrooms</label>
            <div className="filter-chips">
              {BEDROOMS.map(b => (
                <button key={b} className={`chip${filters.bedrooms === b ? ' active' : ''}`}
                  onClick={() => updateFilter('bedrooms', b)}>{b}</button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Price Range (₹)</label>
            <div className="price-inputs">
              <input type="number" placeholder="Min" value={filters.minPrice}
                onChange={e => updateFilter('minPrice', e.target.value)} />
              <span>—</span>
              <input type="number" placeholder="Max" value={filters.maxPrice}
                onChange={e => updateFilter('maxPrice', e.target.value)} />
            </div>
          </div>

          <div className="filter-group">
            <label>Keyword Search</label>
            <input type="text" className="filter-search" placeholder="e.g. sea view, terrace..."
              value={filters.search} onChange={e => updateFilter('search', e.target.value)} />
          </div>
        </aside>

        {/* Properties Area */}
        <div className="listings-results">
          <div className="results-toolbar">
            <p className="results-count">
              {loading ? 'Loading...' : `${count} propert${count !== 1 ? 'ies' : 'y'} found`}
            </p>
            <button className="mobile-filter-btn" onClick={() => setShowFilters(!showFilters)}>
              <FiFilter /> Filters {hasActiveFilters && <span className="filter-dot" />}
            </button>
          </div>

          {loading ? (
            <div className="properties-grid">
              {[1,2,3,4,5,6].map(i => <div key={i} className="card-skeleton" />)}
            </div>
          ) : properties.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🏚</div>
              <h3>No Properties Found</h3>
              <p>Try adjusting your filters to see more results.</p>
              <button className="btn btn-outline" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="properties-grid">
              {properties.map(p => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
