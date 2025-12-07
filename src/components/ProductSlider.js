// components/ProductSlider.js
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useCart } from './contexts/CartContext';
import './ProductSlider.css';

const ITEMS_PER_PAGE = 3;

const SliderSection = ({ title, items }) => {
  const { addToCart } = useCart();
  const [page, setPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);
  const touchDelta = useRef(0);
  const containerRef = useRef(null);

  const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));

  const start = page * ITEMS_PER_PAGE;
  const visible = items.slice(start, start + ITEMS_PER_PAGE);

  const prev = useCallback(() => setPage(p => Math.max(0, p - 1)), []);
  const next = useCallback(() => setPage(p => Math.min(totalPages - 1, p + 1)), [totalPages]);

  // Autoplay
  const AUTOPLAY_INTERVAL = 4000; // ms
  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(() => {
      setPage(p => (p >= totalPages - 1 ? 0 : p + 1));
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(id);
  }, [isPaused, totalPages]);

  // Touch handlers for swipe
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleTouchStart = (e) => {
      const t = e.touches[0];
      touchStartX.current = t.clientX;
      touchDelta.current = 0;
      setIsPaused(true);
    };

    const handleTouchMove = (e) => {
      if (!touchStartX.current) return;
      const t = e.touches[0];
      touchDelta.current = t.clientX - touchStartX.current;
    };

    const handleTouchEnd = () => {
      const delta = touchDelta.current;
      const threshold = 50; // px
      if (delta > threshold) {
        prev();
      } else if (delta < -threshold) {
        next();
      }
      touchStartX.current = null;
      touchDelta.current = 0;
      setTimeout(() => setIsPaused(false), 500);
    };

    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: true });
    el.addEventListener('touchend', handleTouchEnd);

    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
      el.removeEventListener('touchend', handleTouchEnd);
    };
  }, [containerRef, totalPages, prev, next]);

  return (
    <section
      className="product-slider"
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="slider-header">
        <h2>{title}</h2>
        <div className="slider-controls">
          <button className="slider-btn" onClick={prev} disabled={page === 0} aria-label="Previous">
            ‹
          </button>
          <button className="slider-btn" onClick={next} disabled={page >= totalPages - 1} aria-label="Next">
            ›
          </button>
        </div>
      </div>

      <div className="products-grid" style={{ gridTemplateColumns: `repeat(${Math.min(ITEMS_PER_PAGE, visible.length)}, 1fr)` }}>
        {visible.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <div className="product-name">{product.name}</div>
              <div className="product-price">${product.price}</div>
              <div className="product-description">{product.description}</div>
              <div style={{ marginTop: 12 }}>
                <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="slider-dots">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button key={idx} className={`dot ${idx === page ? 'active' : ''}`} onClick={() => setPage(idx)} />
        ))}
      </div>
    </section>
  );
};

const ProductSlider = ({ products = [] }) => {
  if (!products || products.length === 0) {
    return <div className="product-slider">No products available.</div>;
  }

  // Create three demo sections that showcase different slices or orderings
  const featured = products.slice(0, 6); // first items
  const popular = products.slice(2).concat(products.slice(0, 2)); // rotated
  const newArrivals = [...products].reverse(); // reversed order

  return (
    <div>
      <SliderSection title="Featured Products" items={featured} />
      <SliderSection title="Popular Products" items={popular} />
      <SliderSection title="New Arrivals" items={newArrivals} />
    </div>
  );
};

export default ProductSlider;
