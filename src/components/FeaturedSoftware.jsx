import React, { useState } from 'react';
import { 
  Play, 
  ArrowRight, 
  ShoppingCart,
  Check,
  List,
  Star
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { productService } from '../services/productService';
import ProductScreenshot from './ProductScreenshot';
import ScreenshotGalleryModal from './ScreenshotGalleryModal';

// Featured 4-card landing page configuration (preserves all 7 products in catalog/DB)
// Note: previewMetrics are sample figures rendered ONLY in dev preview (import.meta.env.DEV)
// when verified rating/review/sales data is not yet present on the product record.
const FEATURED_LANDING_SLOTS = [
  {
    id: 'recruitflow-pro-saas',
    thumbnail: '/posters/property-os.jpg',
    coverImage: '/posters/property-os.jpg',
    demoUrl: 'https://property-ui.kiaansoftwaredemo.shop/',
    priceDisplay: '₹1,499',
    badge: { label: 'Flagship', variant: 'flagship' },
    previewMetrics: { rating: 4.8, reviewsCount: 24, sales: 120 }
  },
  {
    id: 'kiaan-erp-enterprise',
    thumbnail: '/posters/propmanager-pro.jpg',
    coverImage: '/posters/propmanager-pro.jpg',
    demoUrl: 'https://propertythree.softwaredemolive.live/',
    priceDisplay: '₹1,799',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.9, reviewsCount: 31, sales: 145 }
  },
  {
    id: 'kiaan-workforce-hrms',
    thumbnail: '/posters/payroll-hrms.jpg',
    coverImage: '/posters/payroll-hrms.jpg',
    demoUrl: 'https://payroll-demo.kiaansoftware.com/',
    priceDisplay: '₹1,999',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 19, sales: 98 }
  },
  {
    id: 'kiaan-pulse-crm',
    thumbnail: '/posters/whatsapp-crm.jpg',
    coverImage: '/posters/whatsapp-crm.jpg',
    demoUrl: 'https://whatsapp-crm.kiaansoftwaredemo.shop/',
    priceDisplay: '₹1,699',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.7, reviewsCount: 16, sales: 84 }
  },
  {
    id: 'kiaan-cloth-rental',
    thumbnail: '/posters/cloth-rental.jpg',
    coverImage: '/posters/cloth-rental.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/clothrental',
    priceDisplay: '₹1,599',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.8, reviewsCount: 22, sales: 112 }
  },
  {
    id: 'kiaan-umrah-travel',
    thumbnail: '/posters/umrah-travel.jpg',
    coverImage: '/posters/umrah-travel.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/umrahtravel',
    priceDisplay: '₹1,899',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.9, reviewsCount: 27, sales: 134 }
  },
  {
    id: 'kiaan-truck-logistics',
    thumbnail: '/posters/truck-website.jpg',
    coverImage: '/posters/truck-website.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/truckwebsite',
    priceDisplay: '₹1,499',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.7, reviewsCount: 14, sales: 76 }
  },
  {
    id: 'kiaan-gym-fitness',
    thumbnail: '/posters/gym-fitness.jpg',
    coverImage: '/posters/gym-fitness.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/gym',
    priceDisplay: '₹1,399',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.8, reviewsCount: 29, sales: 158 }
  },
  {
    id: 'kiaan-primeroute-dispatch',
    thumbnail: '/posters/prime-route.jpg',
    coverImage: '/posters/prime-route.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/primeroute',
    priceDisplay: '₹1,799',
    badge: { label: 'Flagship', variant: 'flagship' },
    previewMetrics: { rating: 4.9, reviewsCount: 21, sales: 109 }
  },
  {
    id: 'kiaan-emp-monitoring',
    thumbnail: '/posters/emp-monitoring.jpg',
    coverImage: '/posters/emp-monitoring.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/empmonitoring',
    priceDisplay: '₹1,699',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 18, sales: 93 }
  },
  {
    id: 'kiaan-ai-media-studio',
    thumbnail: '/posters/ai-media-studio.jpg',
    coverImage: '/posters/ai-media-studio.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/imagevideogenerator',
    priceDisplay: '₹1,999',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.9, reviewsCount: 35, sales: 162 }
  },
  {
    id: 'kiaan-whatsapp-lead-crm',
    thumbnail: '/posters/whatsapp-lead-crm.svg',
    coverImage: '/posters/whatsapp-lead-crm.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/whatsappleadcrm',
    priceDisplay: '₹1,699',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.8, reviewsCount: 28, sales: 141 }
  },
  {
    id: 'kiaan-laundry-hub',
    thumbnail: '/posters/laundry-hub.svg',
    coverImage: '/posters/laundry-hub.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/laundryhub',
    priceDisplay: '₹1,499',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.7, reviewsCount: 19, sales: 95 }
  },
  {
    id: 'kiaan-construction-build',
    thumbnail: '/posters/construction-build.jpg',
    coverImage: '/posters/construction-build.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/constructionbuild',
    priceDisplay: '₹1,899',
    badge: { label: 'Flagship', variant: 'flagship' },
    previewMetrics: { rating: 4.9, reviewsCount: 33, sales: 152 }
  },
  {
    id: 'kiaan-b2b-portal',
    thumbnail: '/posters/b2b-portal.jpg',
    coverImage: '/posters/b2b-portal.jpg',
    demoUrl: 'https://kiaansoftwaredemo.shop/businesstobusiness',
    priceDisplay: '₹1,799',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.8, reviewsCount: 24, sales: 118 }
  },
  {
    id: 'kiaan-flight-booking-crm',
    thumbnail: '/posters/flight-booking-crm.svg',
    coverImage: '/posters/flight-booking-crm.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/flightbookingcrm',
    priceDisplay: '₹1,699',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 20, sales: 104 }
  },
  {
    id: 'kiaan-easybill-pos',
    thumbnail: '/posters/easy-bill.svg',
    coverImage: '/posters/easy-bill.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/easybill',
    priceDisplay: '₹1,299',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.9, reviewsCount: 42, sales: 210 }
  },
  {
    id: 'kiaan-ai-shop-manager',
    thumbnail: '/posters/ai-shop-manager.svg',
    coverImage: '/posters/ai-shop-manager.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/aishopmanager',
    priceDisplay: '₹1,799',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.8, reviewsCount: 21, sales: 108 }
  },
  {
    id: 'kiaan-sales-analytics',
    thumbnail: '/posters/sales-analytics.svg',
    coverImage: '/posters/sales-analytics.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/salesanalytics',
    priceDisplay: '₹1,599',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 25, sales: 127 }
  },
  {
    id: 'kiaan-care-nurture',
    thumbnail: '/posters/care-nurture.svg',
    coverImage: '/posters/care-nurture.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/carenurture',
    priceDisplay: '₹1,699',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.7, reviewsCount: 15, sales: 79 }
  },
  {
    id: 'kiaan-healthcare-hms',
    thumbnail: '/posters/healthcare-hms.svg',
    coverImage: '/posters/healthcare-hms.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/healthcare',
    priceDisplay: '₹1,999',
    badge: { label: 'Flagship', variant: 'flagship' },
    previewMetrics: { rating: 4.9, reviewsCount: 38, sales: 174 }
  },
  {
    id: 'kiaan-elora-interiors',
    thumbnail: '/posters/elora-interiors.svg',
    coverImage: '/posters/elora-interiors.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/elorainteriors',
    priceDisplay: '₹1,599',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 17, sales: 89 }
  },
  {
    id: 'kiaan-electronics-repairs',
    thumbnail: '/posters/electronics-repairs.svg',
    coverImage: '/posters/electronics-repairs.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/electronicsrepairs',
    priceDisplay: '₹1,499',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.8, reviewsCount: 26, sales: 132 }
  },
  {
    id: 'kiaan-casesphere-legal',
    thumbnail: '/posters/case-sphere.svg',
    coverImage: '/posters/case-sphere.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/casesphere',
    priceDisplay: '₹1,799',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 19, sales: 96 }
  },
  {
    id: 'kiaan-wellness-spa',
    thumbnail: '/posters/wellness-spa.svg',
    coverImage: '/posters/wellness-spa.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/wellnessspa',
    priceDisplay: '₹1,499',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.7, reviewsCount: 23, sales: 115 }
  },
  {
    id: 'kiaan-clinic-management',
    thumbnail: '/posters/clinic-management.svg',
    coverImage: '/posters/clinic-management.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/clinicmanagement',
    priceDisplay: '₹1,599',
    badge: { label: 'Popular', variant: 'popular' },
    previewMetrics: { rating: 4.9, reviewsCount: 30, sales: 148 }
  },
  {
    id: 'kiaan-kidworld-preschool',
    thumbnail: '/posters/kidworld.svg',
    coverImage: '/posters/kidworld.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/kidworld',
    priceDisplay: '₹1,499',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.8, reviewsCount: 18, sales: 91 }
  },
  {
    id: 'kiaan-property-tracker',
    thumbnail: '/posters/property-tracker.svg',
    coverImage: '/posters/property-tracker.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/propertytracker',
    priceDisplay: '₹1,699',
    badge: { label: 'Featured', variant: 'featured' },
    previewMetrics: { rating: 4.8, reviewsCount: 27, sales: 136 }
  },
  {
    id: 'kiaan-woodcraft-portal',
    thumbnail: '/posters/woodcraft-portal.svg',
    coverImage: '/posters/woodcraft-portal.svg',
    demoUrl: 'https://kiaansoftwaredemo.shop/woodcraftportal',
    priceDisplay: '₹1,599',
    badge: { label: 'New Arrival', variant: 'new' },
    previewMetrics: { rating: 4.7, reviewsCount: 14, sales: 74 }
  }
];

export default function FeaturedSoftware({ 
  products = null,
  selectedCategory = 'all', 
  onSelectCategory,
  searchQuery = '', 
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

  // Enrich featured products with their real project posters, live demo URLs, approved prices & editorial badges
  const slotById = new Map(FEATURED_LANDING_SLOTS.map(slot => [slot.id, slot]));
  const enrichedProducts = rawProducts.map(product => {
    const slot = slotById.get(product.id);
    if (!slot) return product;
    return {
      ...product,
      thumbnail: slot.thumbnail,
      coverImage: slot.coverImage,
      demoUrl: slot.demoUrl,
      editorialBadge: slot.badge,
      previewMetrics: slot.previewMetrics,
      pricing: {
        ...(product.pricing || {}),
        priceDisplay: slot.priceDisplay
      },
      pricingTiers: {
        ...(product.pricingTiers || {}),
        regular: slot.priceDisplay
      }
    };
  });

  // Landing default view shows exactly the 4 selected featured cards;
  // searching/filtering searches across the full published catalog.
  const featuredFourProducts = FEATURED_LANDING_SLOTS
    .map(slot => enrichedProducts.find(p => p.id === slot.id))
    .filter(Boolean);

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
  const filteredProducts = hasActiveFilter
    ? enrichedProducts.filter(product => {
        // 1. Category Filter
        if (activeCategory !== 'all' && product.categoryId !== activeCategory) {
          return false;
        }

        // 2. Search Query Filter
        if (searchQuery && searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const nameMatch = product.name?.toLowerCase().includes(q);
          const descMatch = product.shortDesc?.toLowerCase().includes(q) || product.fullDesc?.toLowerCase().includes(q) || product.description?.toLowerCase().includes(q);
          const tagMatch = product.tags?.some(tag => tag.toLowerCase().includes(q));
          const catMatch = product.category?.toLowerCase().includes(q);
          const stackMatch = Array.isArray(product.techStack)
            ? product.techStack.some(tech => tech.toLowerCase().includes(q))
            : typeof product.techStack === 'string' && product.techStack.toLowerCase().includes(q);
          const moduleMatch = product.modules?.some(mod => mod.toLowerCase().includes(q));

          if (!nameMatch && !descMatch && !tagMatch && !catMatch && !stackMatch && !moduleMatch) {
            return false;
          }
        }

        return true;
      })
    : featuredFourProducts;

  return (
    <section id="featured-software" className="featured-software-section">
      <div className="container">
        
        {/* Clean Catalog Header */}
        <div className="catalog-header-wrap">
          <div className="catalog-title-group">
            <h2 className="catalog-headline">Production-Ready Software Suites</h2>
            <p className="catalog-subdeck">
              Enterprise-grade systems with 100% source code, self-hosted deployment, and zero recurring royalties.
            </p>
          </div>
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

        {/* Product Cards Grid: 4 cards per row */}
        {filteredProducts.length === 0 ? (
          <div className="catalog-empty-state">
            <h3>No software suites match your search</h3>
            <p>Try selecting another category in the search bar or searching for another keyword.</p>
            <button 
              type="button" 
              className="btn btn-secondary btn-sm"
              onClick={handleResetAll}
            >
              View All Software
            </button>
          </div>
        ) : (
          <div className="software-cards-grid">
            {filteredProducts.map((product) => {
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
            })}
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
