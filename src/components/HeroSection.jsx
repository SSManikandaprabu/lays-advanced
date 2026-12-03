import React, { useState } from 'react';
import { ArrowDown, Sparkles, ShoppingBag, Flame } from 'lucide-react';
import { LaysBag } from './LaysLogo';
import { PRODUCTS } from '../data/laysData';

const HERO_FLAVORS = PRODUCTS.slice(0, 4);

export function HeroSection({ onAddToCart, onOpenProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const activeProduct = HERO_FLAVORS[activeIndex];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 14, y: ny * -10 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        position: 'relative',
        minHeight: '96vh',
        paddingTop: '115px',
        paddingBottom: '125px',
        overflow: 'hidden',
        background: '#1C1917',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Full-Bleed Real Farm-to-Chip Photographic Backdrop */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-20px',
          backgroundImage: 'url(./images/farm-potatoes.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translate(${tilt.x * -0.5}px, ${tilt.y * -0.5}px) scale(1.04)`,
          transition: 'transform 0.25s ease-out',
          filter: 'brightness(0.85) saturate(1.15)',
        }}
      />

      {/* Warm Golden Sunburst + Editorial Contrast Scrim */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(105deg, rgba(255, 209, 0, 0.94) 0%, rgba(255, 209, 0, 0.84) 44%, rgba(28, 25, 23, 0.45) 100%)',
        }}
      />

      {/* Main Hero Grid */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '1320px',
          width: '100%',
          margin: '0 auto',
          padding: '0 28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: '48px',
        }}
      >
        {/* Left Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              alignSelf: 'flex-start',
              background: '#FFFFFF',
              padding: '8px 16px',
              borderRadius: '999px',
              fontWeight: 800,
              fontSize: '0.8rem',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              color: '#E20808',
              boxShadow: '0 8px 22px rgba(0,0,0,0.12)',
            }}
          >
            <Sparkles size={14} />
            Always Made With Real Potatoes
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 'clamp(3rem, 5.8vw, 4.9rem)',
              lineHeight: 0.98,
              fontWeight: 700,
              color: '#1C1917',
              textShadow: '0 2px 18px rgba(255,255,255,0.35)',
            }}
          >
            Real Potatoes.
            <br />
            <span style={{ color: '#E20808' }}>Real Flavor.</span>
            <br />
            Real Joy™.
          </h1>

          <p
            style={{
              margin: 0,
              maxWidth: '510px',
              fontSize: '1.12rem',
              lineHeight: 1.58,
              color: '#1C1917',
              fontWeight: 600,
            }}
          >
            {activeProduct.tagline} Harvested from partner family farms and flash-crisped in pure sunflower oil for that unmistakable golden crunch.
          </p>

          {/* Hero Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginTop: '4px' }}>
            <button
              onClick={() => onAddToCart(activeProduct)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: '#E20808',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '15px 28px',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: 'pointer',
                boxShadow: '0 12px 28px rgba(226, 8, 8, 0.36)',
                transition: 'transform 0.18s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <ShoppingBag size={18} />
              Add {activeProduct.shortName} — ${activeProduct.price.toFixed(2)}
            </button>

            <button
              onClick={() => onOpenProduct(activeProduct)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#FFFFFF',
                color: '#1C1917',
                border: '2px solid #1C1917',
                borderRadius: '999px',
                padding: '14px 24px',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'background 0.18s ease, color 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#1C1917';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#FFFFFF';
                e.currentTarget.style.color = '#1C1917';
              }}
            >
              Nutrition &amp; Crunch Specs
            </button>
          </div>

          {/* Interactive Flavor Switcher */}
          <div style={{ marginTop: '10px' }}>
            <div
              style={{
                fontSize: '0.76rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.09em',
                color: '#292524',
                marginBottom: '10px',
              }}
            >
              Switch Hero Spotlight Flavor
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {HERO_FLAVORS.map((flavor, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={flavor.id}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '9px 16px',
                      borderRadius: '999px',
                      border: isSelected ? '2px solid #1C1917' : '2px solid rgba(28,25,23,0.16)',
                      background: isSelected ? '#1C1917' : 'rgba(255,255,255,0.9)',
                      color: isSelected ? '#FFFFFF' : '#1C1917',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        background: flavor.color,
                        border: '1.5px solid #FFFFFF',
                      }}
                    />
                    {flavor.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Studio Food Photography + Overlapping 3D Bag Stage */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <div
            onClick={() => onOpenProduct(activeProduct)}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '460px',
              aspectRatio: '1 / 1',
              borderRadius: '36px',
              overflow: 'hidden',
              boxShadow: '0 32px 72px rgba(0,0,0,0.42)',
              border: '4px solid rgba(255,255,255,0.85)',
              transform: `perspective(1000px) rotateY(${tilt.x * 0.45}deg) rotateX(${tilt.y * 0.4}deg)`,
              transition: 'transform 0.18s ease-out',
              cursor: 'pointer',
              background: activeProduct.color,
            }}
          >
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.5s ease',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, transparent 50%, rgba(28,25,23,0.72) 100%)',
              }}
            />

            {/* Bottom Label inside studio card */}
            <div
              style={{
                position: 'absolute',
                bottom: '22px',
                left: '24px',
                right: '130px',
                color: '#FFFFFF',
              }}
            >
              <div style={{ fontSize: '0.74rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#FFD100' }}>
                {activeProduct.badge}
              </div>
              <div className="font-display" style={{ fontSize: '1.55rem', fontWeight: 700, lineHeight: 1.1 }}>
                {activeProduct.shortName}
              </div>
            </div>
          </div>

          {/* Overlapping 3D Bag Badge */}
          <div
            className="animate-bag-hover"
            onClick={() => onOpenProduct(activeProduct)}
            style={{
              position: 'absolute',
              right: '4px',
              bottom: '28px',
              zIndex: 3,
              cursor: 'pointer',
              filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.38))',
            }}
          >
            <LaysBag product={activeProduct} size={130} />
          </div>

          {/* Floating Specs Pill */}
          <div
            style={{
              position: 'relative',
              zIndex: 4,
              marginTop: '-22px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              background: 'rgba(255,255,255,0.96)',
              backdropFilter: 'blur(12px)',
              padding: '11px 22px',
              borderRadius: '999px',
              boxShadow: '0 14px 32px rgba(0,0,0,0.2)',
              border: '1px solid rgba(28,25,23,0.1)',
            }}
          >
            <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#1C1917' }}>
              Crunch: {activeProduct.crunch}/10
            </span>
            <span style={{ color: '#D6D3D1' }}>|</span>
            <span style={{ fontWeight: 800, fontSize: '0.86rem', color: '#1C1917' }}>
              Cut: {activeProduct.thickness}
            </span>
            <span style={{ color: '#D6D3D1' }}>|</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontWeight: 800,
                fontSize: '0.86rem',
                color: '#E20808',
              }}
            >
              <Flame size={14} /> {activeProduct.calories} Cal
            </span>
          </div>
        </div>
      </div>

      {/* Centered Downward Scroll Arrow */}
      <a
        href="#featured-products"
        aria-label="Scroll to featured products"
        style={{
          position: 'absolute',
          bottom: '54px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 5,
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          background: '#E20808',
          color: '#FFFFFF',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 8px 20px rgba(226, 8, 8, 0.35)',
          textDecoration: 'none',
        }}
      >
        <ArrowDown size={22} />
      </a>

      {/* Curved Bottom Edge */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '62px',
          display: 'block',
          zIndex: 3,
        }}
      >
        <path d="M0,20 Q720,95 1440,20 L1440,80 L0,80 Z" fill="#FFC72C" />
      </svg>
    </section>
  );
}
