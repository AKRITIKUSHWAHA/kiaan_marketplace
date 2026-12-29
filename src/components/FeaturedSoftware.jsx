import React, { useState } from 'react';
import { 
  Play, 
  ArrowRight, 
  ShoppingCart,
  Check,
  List,
  Star,
  Search,
  X
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { productService } from '../services/productService';
import ProductScreenshot from './ProductScreenshot';
import ScreenshotGalleryModal from './ScreenshotGalleryModal';

export default function FeaturedSoftware({ 
  products = null,
  selectedCategory = 'all', 
  onSelectCategory,
  searchQuery = '', 
  onSearchChange,
  onClearSearch,
  onResetFilters,
  onViewDetails, 
  onLaunchDemo,
  onAddToCart
}) {
  // Modals local state
  const [screenshotModalProduct, setScreenshotModalProduct] = useState(null);

  const rawProducts = products && products.length > 0 ? products : productService.getPublishedProducts();
  const activeCategory = selectedCategory || 'all';
  const activeCategoryObj = CATEGORIES.find(c => c.id === activeCategory);
  const hasActiveFilter = activeCategory !== 'all' || Boolean(searchQuery && searchQuery.trim());

  const enrichedProducts = rawProducts;
  const featuredFourProducts = enrichedProducts;

  const handleResetAll = () => {
    if (onResetFilters) {
      onResetFilters();
    } else {
      if (onSelectCategory) onSelectCategory('all');
      if (onClearSearch) onClearSearch();
    }
  };

  const handleLiveDemoClick = (product) => {
    if (product?.demoUrl && product.demoUrl.startsWith('http')) {
      window.open(product.demoUrl, '_blank', 'noopener,noreferrer');
    } else if (onLaunchDemo) {
      onLaunchDemo(product);
    }
  };

  const handleViewFeaturesClick = (product) => {
    if (onViewDetails) {
      onViewDetails(product);
      setTimeout(() => {
        const el = document.getElementById('section-features');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  // Filter products based on search query and category
  const matchesSearch = (product) => {
    if (!searchQuery || !searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    const nameMatch = product.name?.toLowerCase().includes(q);
    const descMatch = product.shortDesc?.toLowerCase().includes(q) || product.fullDesc?.toLowerCase().includes(q) || product.description?.toLowerCase().includes(q);
    const tagMatch = product.tags?.some(tag => tag.toLowerCase().includes(q));
    const catMatch = product.category?.toLowerCase().includes(q);
    const urlMatch = product.demoUrl?.toLowerCase().includes(q);
    const stackMatch = Array.isArray(product.techStack)
      ? product.techStack.some(tech => tech.toLowerCase().includes(q))
      : typeof product.techStack === 'string' && product.techStack.toLowerCase().includes(q);
    const moduleMatch = product.modules?.some(mod => mod.toLowerCase().includes(q));

    return Boolean(nameMatch || descMatch || tagMatch || catMatch || urlMatch || stackMatch || moduleMatch);
  };

  const searchFilteredAll = enrichedProducts.filter(matchesSearch);

  const filteredProducts = searchFilteredAll.filter(product => {
    if (activeCategory !== 'all' && product.categoryId !== activeCategory) {
      return false;
    }
    return true;
  });

  // Group filtered products by category in CATEGORIES order
  const groupedSections = (activeCategory === 'all' ? CATEGORIES : CATEGORIES.filter(c => c.id === activeCategory))
    .map((cat, idx) => ({
      ...cat,
      orderIndex: CATEGORIES.findIndex(c => c.id === cat.id) + 1,
      items: filteredProducts.filter(p => p.categoryId === cat.id)
    }))
    .filter(group => group.items.length > 0);

  const renderProductCard = (product) => {
    const priceText = product.pricing?.priceDisplay || product.pricingTiers?.regular || '₹1,499';
    const hasVerifiedRating = typeof product.rating === 'number' && product.rating > 0;
    const hasVerifiedReviews = typeof product.reviewsCount === 'number' && product.reviewsCount > 0;
    const hasVerifiedSales = typeof product.sales === 'number' && product.sales > 0;

    const displayRating = hasVerifiedRating
      ? product.rating.toFixed(1)
      : product.previewMetrics?.rating
        ? product.previewMetrics.rating.toFixed(1)
        : null;
    const displayReviews = hasVerifiedReviews
      ? product.reviewsCount
      : product.previewMetrics?.reviewsCount ?? null;
    const displaySales = hasVerifiedSales
      ? product.sales
      : product.previewMetrics?.sales ?? null;

    const cardBadge = product.editorialBadge || (product.isFlagship ? { label: 'Flagship', variant: 'flagship' } : null);

    const rawFeatures =
      (product.modules && product.modules.length > 0 && product.modules) ||
      (product.tags && product.tags.length > 0 && product.tags) ||
      (product.features && product.features.length > 0 && product.features) ||
      [];
    const cardFeatures = rawFeatures.slice(0, 3);

    return (
      <div key={product.id} className="market-product-card software-card-enhanced">
        
        {/* 1. Inset Rounded Product Poster */}
        <div className="card-media-frame">
          <div 
            className="card-screenshot-wrap"
            onClick={() => onViewDetails && onViewDetails(product)}
          >
            <ProductScreenshot product={product} />
            {cardBadge && (
              <span className={`card-badge-pill badge-${cardBadge.variant}`}>
                {cardBadge.label}
              </span>
            )}
          </div>
        </div>

        {/* Card Main Info */}
        <div className="card-info-pane">
          
          {/* 2. Product Name */}
          <h3 
            className="card-name"
            onClick={() => onViewDetails && onViewDetails(product)}
            title={product.name}
          >
            {product.name}
          </h3>

          {/* 3. Company Name & Software Category */}
          <div
            className="card-author-line"
            title={`by Kiaan Technology • ${product.category || 'Software'}`}
          >
            <span>by <strong>Kiaan Technology</strong></span>
            <span className="card-author-dot" aria-hidden="true">•</span>
            <span>{product.category || 'Software'}</span>
          </div>

          {/* 4. Product Price */}
          <div className="card-price-container">
            <span className="price-main">{priceText}</span>
            <span className="price-term-note">One-time License</span>
          </div>

          {/* 5. Compact Social Proof Row (Actual Data Only) */}
          {(displayRating || displayReviews !== null || displaySales !== null) && (
            <div className="card-metrics-row">
              {displayRating && (
                <span className="card-metric-rating">
                  <Star size={12} className="card-star-icon" aria-hidden="true" />
                  <strong className="metric-rating-val">{displayRating}/5</strong>
                </span>
              )}
              {displayReviews !== null && (
                <>
                  {displayRating && <span className="metric-sep" aria-hidden="true">·</span>}
                  <span className="metric-reviews">{displayReviews} Reviews</span>
                </>
              )}
              {displaySales !== null && (
                <>
                  {(displayRating || displayReviews !== null) && (
                    <span className="metric-pipe" aria-hidden="true">|</span>
                  )}
                  <span className="metric-sales">{displaySales} Sales</span>
                </>
              )}
            </div>
          )}

          {/* 6. 3-Row Key Features (Natural Wrapping + View All Features) */}
          <div className="card-feature-list">
            {cardFeatures.length > 0 ? (
              cardFeatures.map((feat, idx) => (
                <div key={idx} className="card-feature-row">
                  <Check size={13} className="card-feature-check" aria-hidden="true" />
                  <span className="card-feature-text">{feat}</span>
                </div>
              ))
            ) : (
              <div className="card-feature-row">
                <Check size={13} className="card-feature-check" aria-hidden="true" />
                <span className="card-feature-text">Self-Hosted Commercial Suite</span>
              </div>
            )}
            {rawFeatures.length > 3 && (
              <button
                type="button"
                className="card-view-all-features-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewFeaturesClick(product);
                }}
              >
                View all {rawFeatures.length} features →
              </button>
            )}
          </div>

          {/* 7 & 8. Actions: Primary Add to Cart + Side-by-Side Live Demo & Features */}
          <div className="card-marketplace-actions">
            <button 
              type="button"
              className="card-btn-add-cart"
              onClick={(e) => {
                e.stopPropagation();
                if (onAddToCart) onAddToCart(product);
              }}
              title={`Add ${product.name} to cart`}
            >
              <ShoppingCart size={14} />
              <span>Add to Cart</span>
            </button>

            <div className="card-secondary-actions-row">
              <button 
                type="button"
                className="card-btn-live-demo"
                onClick={(e) => {
                  e.stopPropagation();
                  handleLiveDemoClick(product);
                }}
                title={`Launch Live Interactive Demo for ${product.name}`}
              >
                <Play size={12} />
                <span>Live Demo</span>
              </button>

              <button 
                type="button"
                className="card-btn-features"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewFeaturesClick(product);
                }}
                title={`Explore key features of ${product.name}`}
              >
                <List size={13} />
                <span>Features</span>
              </button>
            </div>
          </div>

          {/* 9. Bottom Centered View Full Details Link */}
          <div className="card-details-footer">
            <button 
              type="button"
              className="btn-link-details"
              onClick={() => onViewDetails && onViewDetails(product)}
            >
              <span>View Full Details</span>
              <ArrowRight size={13} />
            </button>
          </div>

        </div>

      </div>
    );
  };

  return (
    <section id="featured-software" className="featured-software-section">
      <div className="container">
        
        {/* Clean Catalog Header + Inline Search */}
        <div className="catalog-header-wrap catalog-header-with-search">
          <div className="catalog-title-group">
            <h2 className="catalog-headline">Production-Ready Software Suites ({filteredProducts.length})</h2>
            <p className="catalog-subdeck">
              Browse all 114 live demos organized across 15 industry categories — search or filter by category below.
            </p>
          </div>

          {onSearchChange && (
            <div className="catalog-inline-search">
              <Search size={16} className="catalog-inline-search-icon" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search software, category, or demo URL..."
                className="catalog-inline-search-input"
                aria-label="Search software suites"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="catalog-inline-search-clear"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Interactive Category Filter Pills */}
        <div className="catalog-category-pills" role="tablist" aria-label="Filter software by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            className={`catalog-cat-pill ${activeCategory === 'all' ? 'active' : ''}`}
            onClick={() => onSelectCategory && onSelectCategory('all')}
          >
            <span>All Categories</span>
            <span className="pill-count">{searchFilteredAll.length}</span>
          </button>

          {CATEGORIES.map((cat) => {
            const count = searchFilteredAll.filter(p => p.categoryId === cat.id).length;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`catalog-cat-pill ${isActive ? 'active' : ''}`}
                onClick={() => onSelectCategory && onSelectCategory(cat.id)}
              >
                <span>{cat.name}</span>
                <span className="pill-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Active Search / Category Filter Indicator */}
        {hasActiveFilter && (
          <div className="search-status-bar">
            <span>
              Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'suite' : 'suites'}
              {activeCategoryObj ? <> in <strong>{activeCategoryObj.name}</strong></> : null}
              {searchQuery && searchQuery.trim() ? <> matching <strong>"{searchQuery.trim()}"</strong></> : null}
            </span>
            <button type="button" className="btn-text-sm" onClick={handleResetAll}>
              Clear filters
            </button>
          </div>
        )}

        {/* Category-Wise Grouped Product Cards */}
        {filteredProducts.length === 0 ? (
          <div className="catalog-empty-state">
            <h3>No software suites match your search</h3>
            <p>Try selecting another category tab or searching for another keyword.</p>
            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={handleResetAll}
            >
              View All Software
            </button>
          </div>
        ) : (
          <div className="catalog-category-groups">
            {groupedSections.map((group) => (
              <div key={group.id} className="catalog-category-group">
                <div className="catalog-category-group-header">
                  <div className="group-title-left">
                    <span className="group-index-badge">{group.orderIndex}</span>
                    <h3 className="group-category-title">{group.name}</h3>
                    <span className="group-category-count">
                      {group.items.length} {group.items.length === 1 ? 'Live Demo' : 'Live Demos'}
                    </span>
                  </div>
                  {activeCategory === 'all' && (
                    <button
                      type="button"
                      className="btn-text-sm"
                      onClick={() => onSelectCategory && onSelectCategory(group.id)}
                    >
                      Filter only {group.shortName} →
                    </button>
                  )}
                </div>

                <div className="software-cards-grid">
                  {group.items.map(renderProductCard)}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Catalog Action Bar */}
        <div className="catalog-bottom-bar">
          {hasActiveFilter ? (
            <button 
              type="button" 
              className="btn btn-secondary btn-md"
              onClick={handleResetAll}
            >
              <span>View Featured Software ({featuredFourProducts.length} Suites)</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <div className="catalog-count-note">
              <span className="catalog-count-dot" />
              <span>Showing {featuredFourProducts.length} featured production-ready enterprise software suites</span>
            </div>
          )}
        </div>

      </div>

      {/* Screenshot Gallery Modal */}
      {screenshotModalProduct && (
        <ScreenshotGalleryModal 
          product={screenshotModalProduct}
          onClose={() => setScreenshotModalProduct(null)}
          onViewDetails={onViewDetails}
        />
      )}

    </section>
  );
}
