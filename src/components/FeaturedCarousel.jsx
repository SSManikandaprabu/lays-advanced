import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/laysData';
import { LaysBag } from './LaysLogo';

const FEATURED = PRODUCTS.filter((p) => p.featured);

export function FeaturedCarousel({ onOpenProduct, onAddToCart }) {
  const [slide, setSlide] = useState(0);
  const current = FEATURED[slide];

  const prev = () => setSlide((s) => (s - 1 + FEATURED.length) % FEATURED.length);
  const next = () => setSlide((s) => (s + 1) % FEATURED.length);

  return (
    <section
      id="featured-products"
      style={{
        position: 'relative',
        background: '#FFC72C',
        padding: '56px 24px 0',
        overflow: 'hidden',
      }}
    >
      {/* Painted Sunburst Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          pointerEvents: 'none',
          opacity: 0.32,
        }}
      >
        <svg viewBox="0 0 800 800" width="760" height="760">
          <g transform="translate(400,400)">
            {Array.from({ length: 16 }).map((_, i) => (
              <polygon
                key={i}
                points="0,0 -28,-420 28,-420"
                fill={i % 2 === 0 ? '#FFF7D6' : '#F59E0B'}
                transform={`rotate(${i * 22.5 + slide * 12})`}
                style={{ transition: 'transform 0.5s ease' }}
              />
            ))}
          </g>
        </svg>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1180px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          paddingBottom: '64px',
        }}
      >
        {/* Left Arrow */}
        <button
          onClick={prev}
          aria-label="Previous featured product"
          style={{
            flexShrink: 0,
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            border: 'none',
            background: '#1C1917',
            color: '#FFFFFF',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            transition: 'transform 0.18s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <ChevronLeft size={24} />
        </button>

        {/* Center Slide Stage */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            alignItems: 'center',
            gap: '32px',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <div
              onClick={() => onOpenProduct(current)}
              style={{
                cursor: 'pointer',
                position: 'relative',
                transition: 'transform 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.03)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {current.image ? (
                <div style={{ position: 'relative', width: '300px', height: '300px' }}>
                  <img
                    src={current.image}
                    alt={current.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: '32px',
                      boxShadow: '0 24px 50px rgba(28,25,23,0.28)',
                      border: '4px solid #FFFFFF',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      right: '-24px',
                      bottom: '-18px',
                      filter: 'drop-shadow(0 12px 20px rgba(0,0,0,0.3))',
                    }}
                  >
                    <LaysBag product={current} size={105} />
                  </div>
                </div>
              ) : (
                <LaysBag product={current} size={235} />
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span
              style={{
                alignSelf: 'flex-start',
                background: '#1C1917',
                color: '#FFD100',
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Featured Spotlight • {slide + 1} / {FEATURED.length}
            </span>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2rem, 3.6vw, 3rem)',
                lineHeight: 1.08,
                color: '#1C1917',
              }}
            >
              {current.name}
            </h2>

            <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.6, color: '#292524', fontWeight: 500 }}>
              {current.tagline}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <button
                onClick={() => onOpenProduct(current)}
                style={{
                  background: '#E20808',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '13px 26px',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(226, 8, 8, 0.28)',
                }}
              >
                Discover More
              </button>

              <button
                onClick={() => onAddToCart(current)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#FFFFFF',
                  color: '#1C1917',
                  border: '2px solid #1C1917',
                  borderRadius: '999px',
                  padding: '12px 22px',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                }}
              >
                <ShoppingBag size={16} />
                Add to Stash (${current.price.toFixed(2)})
              </button>
            </div>

            {/* Slide dots */}
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              {FEATURED.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setSlide(idx)}
                  aria-label={`View ${item.shortName}`}
                  style={{
                    width: idx === slide ? '28px' : '10px',
                    height: '10px',
                    borderRadius: '999px',
                    border: 'none',
                    background: idx === slide ? '#E20808' : 'rgba(28,25,23,0.28)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={next}
          aria-label="Next featured product"
          style={{
            flexShrink: 0,
            width: '52px',
            height: '52px',
            borderRadius: '50%',
            border: 'none',
            background: '#1C1917',
            color: '#FFFFFF',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
            transition: 'transform 0.18s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Kinetic Marquee Ticker */}
      <div
        style={{
          background: '#1C1917',
          color: '#FFD100',
          padding: '14px 0',
          overflow: 'hidden',
          borderTop: '3px solid #E20808',
        }}
      >
        <div className="marquee-track font-display" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '0.08em' }}>
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'flex', alignItems: 'center', gap: '36px', paddingRight: '36px' }}>
              <span>FARM-GROWN POTATOES</span>
              <span style={{ color: '#E20808' }}>★</span>
              <span>100% PURE SUNFLOWER OIL</span>
              <span style={{ color: '#E20808' }}>★</span>
              <span>ICONIC GOLDEN CRUNCH</span>
              <span style={{ color: '#E20808' }}>★</span>
              <span>NO ARTIFICIAL PRESERVATIVES</span>
              <span style={{ color: '#E20808' }}>★</span>
              <span>CRAFTED SINCE 1932</span>
              <span style={{ color: '#E20808' }}>★</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
