import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ArrowRight,
  ChevronDown,
  Check,
  Code2,
  Server,
  ShieldCheck,
  Wrench,
  Layers,
  Users,
  Briefcase,
  CreditCard,
  BarChart3
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { productService } from '../services/productService';

export default function Hero({
  searchQuery: externalQuery = '',
  onSearchChange,
  onSearchSubmit,
  selectedCategory = 'all',
  onCategoryChange
}) {
  const [fallbackQuery, setFallbackQuery] = useState(externalQuery);
  const [fallbackCategory, setFallbackCategory] = useState(selectedCategory || 'all');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const heroConfig = productService.getHeroConfig();

  const currentQuery = onSearchChange ? externalQuery : fallbackQuery;
  const currentCategory = onCategoryChange ? (selectedCategory || 'all') : fallbackCategory;

  const categoryOptions = [
    { id: 'all', name: 'All Software' },
    ...CATEGORIES.map((cat) => ({ id: cat.id, name: cat.name }))
  ];

  const activeCategoryLabel =
    categoryOptions.find((opt) => opt.id === currentCategory)?.name || 'All Software';

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [dropdownOpen]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (onSearchChange) {
      onSearchChange(val);
    } else {
      setFallbackQuery(val);
    }
  };

  const handleClearInput = () => {
    if (onSearchChange) {
      onSearchChange('');
    } else {
      setFallbackQuery('');
    }
  };

  const handleSelectCategory = (catId) => {
    if (onCategoryChange) {
      onCategoryChange(catId);
    } else {
      setFallbackCategory(catId);
    }
    setDropdownOpen(false);
  };

  const handleDropdownKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!dropdownOpen) {
        setDropdownOpen(true);
        return;
      }
      const currentIdx = categoryOptions.findIndex((opt) => opt.id === currentCategory);
      const delta = e.key === 'ArrowDown' ? 1 : -1;
      const nextIdx = (currentIdx + delta + categoryOptions.length) % categoryOptions.length;
      const nextOpt = categoryOptions[nextIdx];
      if (nextOpt) {
        if (onCategoryChange) onCategoryChange(nextOpt.id);
        else setFallbackCategory(nextOpt.id);
      }
    } else if (e.key === 'Enter' && dropdownOpen) {
      e.preventDefault();
      setDropdownOpen(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setDropdownOpen(false);
    if (onSearchSubmit) {
      onSearchSubmit(currentQuery, currentCategory || 'all');
    }
    const catSection = document.getElementById('featured-software');
    if (catSection) catSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="marketplace-hero hero-streamlined" id="hero">
      <div className="container hero-streamlined-container">

        {/* 2-Column Hero Banner */}
        <div className="hero-banner-grid">

          {/* LEFT: Eyebrow, Headline, Description & Value Badges */}
          <div className="hero-banner-copy">
            <span className="hero-eyebrow-pill">Enterprise Software Marketplace</span>

            <h1 className="hero-banner-title">
              <span>{heroConfig.titlePrefix || 'Production-Ready Business Software, '}</span>
              <span className="hero-title-accent">{heroConfig.titleHighlight || 'Built to Deploy & Scale'}</span>
            </h1>

            <p className="hero-banner-desc">
              Get complete, self-hosted business software with full source code, one-time commercial licensing, and direct engineering support.
            </p>

            <div className="hero-trust-pills">
              <span className="hero-trust-pill">
                <Code2 size={14} className="hero-trust-icon" aria-hidden="true" />
                <span>Full Source Code</span>
              </span>
              <span className="hero-trust-pill">
                <Server size={14} className="hero-trust-icon" aria-hidden="true" />
                <span>Self-Hosted</span>
              </span>
              <span className="hero-trust-pill">
                <ShieldCheck size={14} className="hero-trust-icon" aria-hidden="true" />
                <span>One-Time License</span>
              </span>
              <span className="hero-trust-pill">
                <Wrench size={14} className="hero-trust-icon" aria-hidden="true" />
                <span>Engineer Support</span>
              </span>
            </div>
          </div>

          {/* RIGHT: Enterprise Software Dashboard Showcase Visual */}
          <div className="hero-banner-visual" aria-hidden="true">
            <div className="hero-dashboard-frame">
              {/* Top Window Bar */}
              <div className="hero-dash-topbar">
                <div className="hero-dash-dots">
                  <span className="dash-dot" />
                  <span className="dash-dot" />
                  <span className="dash-dot" />
                </div>
                <span className="hero-dash-domain">erp.kiaantechnology.com/dashboard</span>
                <span className="hero-dash-badge">Self-Hosted</span>
              </div>

              {/* Workspace Body */}
              <div className="hero-dash-body">
                {/* Mini Dark Sidebar */}
                <div className="hero-dash-sidebar">
                  <div className="hero-dash-brand">
                    <span className="hero-dash-k">K</span>
                    <span>KiaanERP</span>
                  </div>
                  <div className="hero-dash-nav">
                    <span className="dash-nav-item active"><BarChart3 size={11} /> Overview</span>
                    <span className="dash-nav-item"><Layers size={11} /> Accounting</span>
                    <span className="dash-nav-item"><Users size={11} /> CRM Deals</span>
                    <span className="dash-nav-item"><Briefcase size={11} /> HRMS</span>
                    <span className="dash-nav-item"><CreditCard size={11} /> Billing</span>
                  </div>
                </div>

                {/* Main Analytics Canvas */}
                <div className="hero-dash-main">
                  <div className="hero-dash-header-row">
                    <strong>Executive Overview</strong>
                    <span className="hero-dash-live-pill">Live Cluster</span>
                  </div>

                  <div className="hero-dash-kpis">
                    <div className="hero-kpi-tile">
                      <span className="hero-kpi-lbl">Revenue Sync</span>
                      <strong className="hero-kpi-val">₹28.4L</strong>
                      <span className="hero-kpi-delta">+12.5%</span>
                    </div>
                    <div className="hero-kpi-tile">
                      <span className="hero-kpi-lbl">Orders</span>
                      <strong className="hero-kpi-val">1,240</strong>
                      <span className="hero-kpi-delta">+8.2%</span>
                    </div>
                    <div className="hero-kpi-tile">
                      <span className="hero-kpi-lbl">Active Users</span>
                      <strong className="hero-kpi-val">3,920</strong>
                      <span className="hero-kpi-delta">Unlimited</span>
                    </div>
                  </div>

                  <div className="hero-dash-chart-box">
                    <div className="hero-chart-bars">
                      <span style={{ height: '38%' }} />
                      <span style={{ height: '54%' }} />
                      <span style={{ height: '48%' }} />
                      <span style={{ height: '70%' }} />
                      <span style={{ height: '64%' }} />
                      <span style={{ height: '86%' }} className="bar-accent" />
                      <span style={{ height: '94%' }} className="bar-accent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Companion Mobile Suite Card */}
            <div className="hero-mobile-preview">
              <div className="hero-mobile-notch" />
              <div className="hero-mobile-head">Kiaan Suites</div>
              <div className="hero-mobile-grid">
                <div className="hero-mobile-tile"><Layers size={13} /><span>ERP</span></div>
                <div className="hero-mobile-tile"><Users size={13} /><span>CRM</span></div>
                <div className="hero-mobile-tile"><Briefcase size={13} /><span>HRMS</span></div>
                <div className="hero-mobile-tile"><CreditCard size={13} /><span>POS</span></div>
              </div>
            </div>
          </div>

        </div>

        {/* Full-Width Integrated Search Bar */}
        <form className="hero-streamlined-search-form" onSubmit={handleSearch} role="search" aria-label="Search marketplace software">
          <div className="hero-search-inner-wrap">
            
            {/* LEFT: Search Icon + Search Input */}
            <div className="hero-search-input-col">
              <Search size={19} className="hero-search-icon" aria-hidden="true" />
              <input 
                type="text" 
                placeholder="Search ERP, CRM, HRMS, Inventory software..."
                value={currentQuery}
                onChange={handleInputChange}
                className="hero-streamlined-input"
                aria-label="Search software suites"
              />
              {currentQuery && (
                <button 
                  type="button" 
                  onClick={handleClearInput}
                  className="hero-search-clear-btn"
                  aria-label="Clear search text"
                >
                  ✕
                </button>
              )}
            </div>

            {/* RIGHT: Integrated Category Dropdown + Search Button */}
            <div className="hero-search-right-col">
              <span className="hero-search-divider" aria-hidden="true" />

              <div className="hero-category-dropdown" ref={dropdownRef} onKeyDown={handleDropdownKeyDown}>
                <button
                  type="button"
                  className={`hero-category-trigger ${dropdownOpen ? 'is-open' : ''}`}
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  aria-label="Select software category"
                >
                  <span className="hero-category-trigger-label">{activeCategoryLabel}</span>
                  <ChevronDown
                    size={15}
                    className={`hero-category-chevron ${dropdownOpen ? 'is-rotated' : ''}`}
                    aria-hidden="true"
                  />
                </button>

                {dropdownOpen && (
                  <ul
                    className="hero-category-menu"
                    role="listbox"
                    aria-label="Software categories"
                  >
                    {categoryOptions.map((opt) => {
                      const isSelected = opt.id === currentCategory;
                      return (
                        <li key={opt.id} role="option" aria-selected={isSelected}>
                          <button
                            type="button"
                            className={`hero-category-option ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => handleSelectCategory(opt.id)}
                          >
                            <span>{opt.name}</span>
                            {isSelected && <Check size={14} className="hero-category-check" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <button type="submit" className="hero-streamlined-btn">
                <span>Search</span>
                <ArrowRight size={15} />
              </button>
            </div>

          </div>
        </form>

      </div>
    </section>
  );
}
