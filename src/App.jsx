import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation, useParams } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedSoftware from './components/FeaturedSoftware';
import IndustrySolutions from './components/IndustrySolutions';
import WhyKiaan from './components/WhyKiaan';
import HowItWorks from './components/HowItWorks';
import CustomizationServices from './components/CustomizationServices';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

// Product Catalog & Detail Page
import { productService } from './services/productService';
import ProductDetailPage from './components/ProductDetailPage';

// Admin Panel (Private Isolated Console)
import AdminPanel from './components/admin/AdminPanel';

// Shopping Cart Components
import AddedToCartModal from './components/cart/AddedToCartModal';
import ShoppingCartPage from './components/cart/ShoppingCartPage';

// Modals
import CustomQuoteModal from './components/CustomQuoteModal';
import ClientPortalModal from './components/ClientPortalModal';
import LoginPage from './components/LoginPage';

function ProductDetailRoute({ products, onBack, onLaunchDemo, onRequestQuote, onAddToCart }) {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug || p.id === slug) || products[0] || null;
  return (
    <ProductDetailPage
      product={product}
      onBack={onBack}
      onLaunchDemo={onLaunchDemo}
      onRequestQuote={onRequestQuote}
      onAddToCart={() => onAddToCart(product)}
    />
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingScrollSection, setPendingScrollSection] = useState(null);

  // Dynamic Product Store State
  const [products, setProducts] = useState(() => productService.getAllProducts());

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Shopping Cart Persistent State
  const [cartItems, setCartItems] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const saved = localStorage.getItem('kiaan_marketplace_cart');
        return saved ? JSON.parse(saved) : [];
      }
    } catch {}
    return [];
  });

  // Modal that triggers immediately when "Add to Cart" is clicked (Screenshot 2)
  const [addedCartModalProduct, setAddedCartModalProduct] = useState(null);

  // Save Cart to LocalStorage
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem('kiaan_marketplace_cart', JSON.stringify(cartItems));
      }
    } catch {}
  }, [cartItems]);

  // Dynamic Total Cart Count Badge
  const totalCartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  
  // Custom Quote & Inquiry Modal
  const [quoteServiceTitle, setQuoteServiceTitle] = useState(null);

  // Customer Portal Modal
  const [portalModalOpen, setPortalModalOpen] = useState(false);

  // Admin Authentication State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        return sessionStorage.getItem('kiaan_admin_auth') === 'true';
      }
    } catch {}
    return false;
  });
  const [adminEmail, setAdminEmail] = useState('admin@kiaantechnology.com');
  const [adminPassword, setAdminPassword] = useState('admin123');
  const [adminLoginError, setAdminLoginError] = useState('');

  // Customer Authentication State
  const [isCustomerAuthenticated, setIsCustomerAuthenticated] = useState(() => {
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        return sessionStorage.getItem('kiaan_customer_auth') === 'true';
      }
    } catch {}
    return false;
  });

  // Handle legacy hash URLs & section hashes on "/"
  useEffect(() => {
    const hash = location.hash;
    if (!hash) return;
    if (hash.startsWith('#product/')) {
      navigate(`/product/${hash.replace('#product/', '')}`, { replace: true });
    } else if (hash === '#cart') {
      navigate('/cart', { replace: true });
    } else if (hash === '#admin') {
      navigate('/admin', { replace: true });
    } else if (hash === '#login') {
      navigate('/login', { replace: true });
    } else if (location.pathname === '/' && hash.length > 1) {
      const targetId = hash.substring(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.hash, location.pathname, navigate]);

  // Admin Shortcut: Ctrl+Shift+A or Cmd+Shift+A
  useEffect(() => {
    const handleAdminKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'a' || e.key === 'A')) {
        e.preventDefault();
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', handleAdminKey);
    return () => window.removeEventListener('keydown', handleAdminKey);
  }, [navigate]);

  const handleAdminLoginSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (adminPassword.trim().length > 0) {
      setIsAdminAuthenticated(true);
      try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
          sessionStorage.setItem('kiaan_admin_auth', 'true');
        }
      } catch {}
      setAdminLoginError('');
      navigate('/admin');
    } else {
      setAdminLoginError('Please enter the administrator password.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setIsCustomerAuthenticated(false);
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.removeItem('kiaan_admin_auth');
        sessionStorage.removeItem('kiaan_customer_auth');
      }
    } catch {}
    navigate('/');
  };

  const handleCustomerLoginSuccess = () => {
    setIsCustomerAuthenticated(true);
    try {
      if (typeof window !== 'undefined' && window.sessionStorage) {
        sessionStorage.setItem('kiaan_customer_auth', 'true');
      }
    } catch {}
  };

  // Cross-view section scroll coordinator
  useEffect(() => {
    if (location.pathname === '/' && pendingScrollSection) {
      const timer = setTimeout(() => {
        const el = document.getElementById(pendingScrollSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        setPendingScrollSection(null);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, pendingScrollSection]);

  const handleNavigateSection = useCallback((sectionId, categoryId = null) => {
    if (categoryId) {
      setSelectedCategory(categoryId);
    }
    if (location.pathname !== '/') {
      setPendingScrollSection(sectionId);
      navigate('/');
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [location.pathname, navigate]);

  const handleSearchClick = useCallback(() => {
    handleNavigateSection('featured-software');
  }, [handleNavigateSection]);

  // Global Keyboard Shortcut: ⌘K or Ctrl+K to jump to search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        handleSearchClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSearchClick]);

  const handleExploreClick = () => {
    handleNavigateSection('featured-software');
  };

  const handleCategorySelect = (catId) => {
    handleNavigateSection('featured-software', catId);
  };

  const handleHeroSearchSubmit = (query, catId) => {
    setSearchQuery(query);
    setSelectedCategory(catId || 'all');
    const catalogSection = document.getElementById('featured-software');
    if (catalogSection) {
      catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleResetCatalogFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  // View Navigation Handlers
  const handleViewProduct = (product) => {
    const slug = product.slug || product.id;
    navigate(`/product/${slug}`);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  // Live Demo Launch Handler
  const handleLaunchDemo = (productOrId) => {
    let product;
    if (typeof productOrId === 'string') {
      product = productService.getProductById(productOrId) || productService.getProductBySlug(productOrId);
    } else {
      product = productOrId;
    }

    if (!product) return;

    if (product.demoUrl && product.demoUrl.startsWith('http')) {
      window.open(product.demoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  // -------------------------------------------------------------
  // CART ACTIONS & FLOW
  // -------------------------------------------------------------
  const handleAddToCart = (product, options = {}) => {
    const licenseType = options.licenseType || 'regular';
    const qty = options.quantity || 1;
    const rawRegular = product.pricingTiers?.regular || product.pricing?.priceDisplay || '₹24,999';
    const rawExtended = product.pricingTiers?.extended || '₹59,999';
    const priceDisplay = licenseType === 'regular' ? rawRegular : rawExtended;

    setCartItems(prev => {
      const idx = prev.findIndex(item => item.id === product.id && item.licenseType === licenseType);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: (next[idx].quantity || 1) + qty
        };
        return next;
      }
      return [...prev, {
        id: product.id,
        productId: product.id,
        name: product.name,
        slug: product.slug,
        category: product.category,
        categoryId: product.categoryId,
        coverImage: product.coverImage,
        priceDisplay,
        licenseType,
        quantity: qty,
        extendedSupport: false,
        extendedSupportPrice: '₹4,999',
        pricingTiers: product.pricingTiers
      }];
    });

    // Trigger popup modal (Screenshot 2)
    setAddedCartModalProduct({
      ...product,
      quantity: qty,
      licenseType
    });
  };

  const handleUpdateCartItem = (itemId, updates) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, ...updates };
      }
      return item;
    }));
  };

  const handleRemoveFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleEmptyCart = (silent = false) => {
    setCartItems([]);
  };

  const handleToggleExtendedSupport = (itemId, enabled) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, extendedSupport: enabled };
      }
      return item;
    }));
  };

  const handleOpenCart = () => {
    navigate('/cart');
    window.scrollTo(0, 0);
  };

  const handleGoToCheckout = () => {
    setAddedCartModalProduct(null);
    handleOpenCart();
  };

  const publicLayout = (content) => (
    <div className="marketplace-app">
      {/* PUBLIC HEADER */}
      <Header 
        onSearchClick={handleSearchClick}
        onExploreClick={handleExploreClick}
        onCategorySelect={handleCategorySelect}
        onSearchSubmit={handleHeroSearchSubmit}
        cartCount={totalCartCount}
        onOpenCart={handleOpenCart}
        onHomeClick={handleBackToHome}
        onNavigateSection={handleNavigateSection}
        onOpenPortal={() => setPortalModalOpen(true)}
        onOpenAdmin={() => navigate('/admin')}
        onOpenLogin={() => navigate('/login')}
        isAuthenticated={isAdminAuthenticated}
        isCustomerAuthenticated={isCustomerAuthenticated}
        onLogout={handleAdminLogout}
      />

      {content}

      {/* FOOTER */}
      <Footer 
        onCategorySelect={handleCategorySelect}
        onExploreClick={handleExploreClick}
        onNavigateSection={handleNavigateSection}
        onOpenPortal={() => setPortalModalOpen(true)}
        onOpenAdmin={() => navigate('/admin')}
        onOpenLogin={() => navigate('/login')}
        isAuthenticated={isAdminAuthenticated}
        isCustomerAuthenticated={isCustomerAuthenticated}
        onLogout={handleAdminLogout}
      />

      {/* POPUP MODAL: "Item added to your cart" */}
      {addedCartModalProduct && (
        <AddedToCartModal 
          product={addedCartModalProduct}
          onClose={() => setAddedCartModalProduct(null)}
          onGoToCheckout={handleGoToCheckout}
          onUpdateCartItem={handleUpdateCartItem}
        />
      )}

      {/* CUSTOM QUOTE / CUSTOMIZATION INQUIRY MODAL */}
      {quoteServiceTitle && (
        <CustomQuoteModal 
          serviceTitle={quoteServiceTitle}
          onClose={() => setQuoteServiceTitle(null)}
        />
      )}

      {/* CLIENT PORTAL & LICENSE LOOKUP MODAL */}
      <ClientPortalModal 
        isOpen={portalModalOpen}
        onClose={() => setPortalModalOpen(false)}
        onCustomerLoginSuccess={handleCustomerLoginSuccess}
      />
    </div>
  );

  const homeView = (
    <main>
      <Hero 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleHeroSearchSubmit}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <FeaturedSoftware 
        products={products.filter(p => p.status !== 'draft')}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onClearSearch={() => setSearchQuery('')}
        onResetFilters={handleResetCatalogFilters}
        onViewDetails={handleViewProduct}
        onLaunchDemo={handleLaunchDemo}
        onAddToCart={handleAddToCart}
      />

      <IndustrySolutions 
        onExploreSolutions={handleExploreClick}
        onViewProduct={handleViewProduct}
        onSelectCategory={handleCategorySelect}
      />

      <WhyKiaan />

      <HowItWorks />

      <CustomizationServices 
        onRequestQuote={(serviceTitle) => setQuoteServiceTitle(serviceTitle)}
      />

      <FaqSection 
        onOpenContact={() => setQuoteServiceTitle('General Inquiry')}
      />
    </main>
  );

  return (
    <Routes>
      <Route path="/" element={publicLayout(homeView)} />
      <Route
        path="/product/:slug"
        element={publicLayout(
          <ProductDetailRoute
            products={products}
            onBack={handleBackToHome}
            onLaunchDemo={handleLaunchDemo}
            onRequestQuote={(title) => setQuoteServiceTitle(title)}
            onAddToCart={handleAddToCart}
          />
        )}
      />
      <Route
        path="/cart"
        element={publicLayout(
          <ShoppingCartPage 
            cartItems={cartItems}
            onContinueShopping={handleBackToHome}
            onEmptyCart={handleEmptyCart}
            onRemoveItem={handleRemoveFromCart}
            onUpdateQuantity={(id, qty) => handleUpdateCartItem(id, { quantity: qty })}
            onToggleExtendedSupport={handleToggleExtendedSupport}
            onViewProduct={handleViewProduct}
          />
        )}
      />
      <Route
        path="/login"
        element={
          isAdminAuthenticated ? (
            <Navigate to="/admin" replace />
          ) : (
            <LoginPage
              email={adminEmail}
              onEmailChange={setAdminEmail}
              password={adminPassword}
              onPasswordChange={setAdminPassword}
              errorMessage={adminLoginError}
              onSubmit={handleAdminLoginSubmit}
              onBackToStorefront={() => navigate('/')}
              onDemoCustomerLogin={() => {
                handleCustomerLoginSuccess();
                navigate('/');
                setPortalModalOpen(true);
              }}
            />
          )
        }
      />
      <Route
        path="/admin"
        element={
          isAdminAuthenticated ? (
            <AdminPanel 
              products={products}
              onSaveProduct={(updated) => {
                productService.saveProduct(updated);
                setProducts(productService.getAllProducts());
              }}
              onDeleteProduct={(id) => {
                productService.deleteProduct(id);
                setProducts(productService.getAllProducts());
              }}
              onToggleStatus={(id) => {
                productService.toggleProductStatus(id);
                setProducts(productService.getAllProducts());
              }}
              onResetDefaults={() => {
                productService.resetDefaults();
                setProducts(productService.getAllProducts());
              }}
              onBackToMarketplace={() => {
                setProducts(productService.getAllProducts());
                navigate('/');
              }}
              onPreviewProduct={(product) => {
                handleViewProduct(product);
              }}
              onLogout={handleAdminLogout}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
