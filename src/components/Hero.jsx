import React, { useState } from 'react';
import { Search, ArrowRight, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { productService } from '../services/productService';

export default function Hero({
  products = null,
  onSearchSubmit,
  selectedCategory = 'all',
  onSelectCategory,
  searchQuery: externalSearchQuery,
  onSearchChange
}) {
  const [localQuery, setLocalQuery] = useState('');
  const isControlled = typeof onSearchChange === 'function';
  const searchQuery = isControlled ? (externalSearchQuery || '') : localQuery;
  const heroConfig = productService.getHeroConfig();

  const sourceProducts =
    products && products.length > 0
      ? products
      : productService.getPublishedProducts();

  const handleCategoryChange = (e) => {
    const nextCat = e.target.value;
    if (onSelectCategory) {
      onSelectCategory(nextCat);
    }
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    if (isControlled) {
      onSearchChange(val);
    } else {
      setLocalQuery(val);
    }
  };

  const handleClearSearch = () => {
    if (isControlled) {
      onSearchChange('');
    } else {
      setLocalQuery('');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchQuery, selectedCategory || 'all');
    }
    const catSection = document.getElementById('featured-software');
    if (catSection) catSection.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="marketplace-hero hero-streamlined" id="hero">
      <div className="container hero-streamlined-container">
        
        {/* Compact Left-Aligned Headline */}
        <h1 className="hero-streamlined-title">
          <span>{heroConfig.titlePrefix || 'Production-Ready Business Software, '}</span>
          <span className="hero-highlight-gradient">{heroConfig.titleHighlight || 'Built to Deploy & Scale'}</span>
        </h1>

        {/* Compact Search Bar with Category Dropdown on the Right */}
        <form className="hero-streamlined-search-form" onSubmit={handleSearch}>
          <div className="hero-search-glow-backdrop" aria-hidden="true"></div>
          <div className="hero-search-inner-wrap">
            <div className="hero-search-input-group">
              <Search size={16} className="hero-search-icon" />
              <input 
                type="text" 
                placeholder={heroConfig.searchPlaceholder || "Search software (e.g. ERP, CRM, Payroll, Invoicing, Inventory)..."}
                value={searchQuery}
                onChange={handleInputChange}
                className="hero-streamlined-input"
                aria-label="Search software suites"
              />
              {searchQuery && (
                <button 
                  type="button" 
                  onClick={handleClearSearch}
                  className="hero-search-clear-btn"
                  aria-label="Clear search text"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="hero-category-select-wrap">
              <select
                value={selectedCategory || 'all'}
                onChange={handleCategoryChange}
                className="hero-category-select"
                aria-label="Filter software by category"
              >
                <option value="all">All Software ({sourceProducts.length})</option>
                {CATEGORIES.map((cat) => {
                  const count = sourceProducts.filter(
                    (p) => p.categoryId === cat.id
                  ).length;
                  return (
                    <option key={cat.id} value={cat.id}>
                      {cat.name} ({count})
                    </option>
                  );
                })}
              </select>
              <ChevronDown size={14} className="hero-category-chevron" aria-hidden="true" />
            </div>

            <button type="submit" className="hero-streamlined-btn">
              <span>Search</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </form>

      </div>
    </section>
  );
}
