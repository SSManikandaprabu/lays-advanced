import React, { useState, useEffect } from 'react';
import { Menu, X, Search, MapPin, ShoppingBag, ArrowRight } from 'lucide-react';
import { LaysLogo } from './LaysLogo';
import { PRODUCTS, RECIPES } from '../data/laysData';

export function HeaderAndMenu({
  cartCount,
  onOpenCart,
  onOpenLocator,
  onSelectProduct,
  onSelectRecipe,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const trimmed = query.trim().toLowerCase();
  const matchedProducts = trimmed
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.flavorProfile.toLowerCase().includes(trimmed) ||
          p.lineup.toLowerCase().includes(trimmed)
      ).slice(0, 4)
    : [];
  const matchedRecipes = trimmed
    ? RECIPES.filter((r) => r.title.toLowerCase().includes(trimmed)).slice(0, 3)
    : [];

  const jumpTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: scrolled ? '10px 24px' : '18px 28px',
          transition: 'all 0.25s ease',
          background: scrolled ? 'rgba(255, 253, 245, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(28, 25, 23, 0.08)' : 'none',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <a
            href="#top"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
            }}
          >
            <LaysLogo size={scrolled ? 48 : 60} />
          </a>

          {/* Desktop quick links */}
          <nav
            aria-label="Primary Navigation"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: scrolled ? 'transparent' : 'rgba(255, 255, 255, 0.85)',
              backdropFilter: scrolled ? 'none' : 'blur(10px)',
              padding: scrolled ? '0' : '6px 14px',
              borderRadius: '999px',
              boxShadow: scrolled ? 'none' : '0 6px 20px rgba(0,0,0,0.08)',
            }}
            className="desktop-nav"
          >
            {[
              { label: 'Featured', id: 'featured-products' },
              { label: 'Products', id: 'products-vault' },
              { label: 'Crunch Lab', id: 'crunch-lab' },
              { label: 'Recipes', id: 'recipes-section' },
              { label: 'Social', id: 'get-social' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => jumpTo(item.id)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  color: '#1C1917',
                  cursor: 'pointer',
                  transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#FFD100';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={onOpenLocator}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#E20808',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '10px 18px',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(226, 8, 8, 0.28)',
                transition: 'transform 0.18s ease, background 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.background = '#B91C1C';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.background = '#E20808';
              }}
            >
              <MapPin size={16} />
              <span>Where to Buy</span>
            </button>

            <button
              onClick={onOpenCart}
              aria-label="Open Snack Stash"
              style={{
                position: 'relative',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '2px solid #1C1917',
                background: '#FFFFFF',
                color: '#1C1917',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-5px',
                    minWidth: '20px',
                    height: '20px',
                    borderRadius: '999px',
                    background: '#E20808',
                    color: '#FFFFFF',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                    padding: '0 5px',
                    border: '2px solid #FFFFFF',
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open Full Menu"
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: 'none',
                background: '#E20808',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 6px 16px rgba(226, 8, 8, 0.28)',
              }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Yellow Sunburst Menu Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site Menu"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background:
              'radial-gradient(circle at 50% 45%, #FFF066 0%, #FFD100 50%, #F59E0B 100%)',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px 32px',
            overflowY: 'auto',
          }}
        >
          {/* Top bar */}
          <div
            style={{
              maxWidth: '1320px',
              width: '100%',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <LaysLogo size={64} />
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close Menu"
              style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                border: 'none',
                background: '#E20808',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(226, 8, 8, 0.35)',
              }}
            >
              <X size={24} />
            </button>
          </div>

          {/* Center Menu Content */}
          <div
            style={{
              maxWidth: '760px',
              width: '100%',
              margin: '32px auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '24px',
            }}
          >
            {/* Circular Search Trigger / Input */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
              {!searchOpen ? (
                <button
                  onClick={() => setSearchOpen(true)}
                  aria-label="Open Search"
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    border: 'none',
                    background: '#E20808',
                    color: '#FFFFFF',
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 10px 24px rgba(226, 8, 8, 0.3)',
                  }}
                >
                  <Search size={24} />
                </button>
              ) : (
                <div
                  style={{
                    width: '100%',
                    maxWidth: '520px',
                    position: 'relative',
                  }}
                >
                  <Search
                    size={20}
                    style={{
                      position: 'absolute',
                      left: '18px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#E20808',
                    }}
                  />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search flavors, kettle chips, or recipes..."
                    style={{
                      width: '100%',
                      padding: '15px 46px',
                      borderRadius: '999px',
                      border: '3px solid #E20808',
                      background: '#FFFFFF',
                      fontSize: '1rem',
                      fontWeight: 600,
                      outline: 'none',
                      color: '#1C1917',
                    }}
                  />
                  {query && (
                    <button
                      onClick={() => setQuery('')}
                      style={{
                        position: 'absolute',
                        right: '14px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#57534E',
                      }}
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              )}

              {/* Instant Search Results */}
              {trimmed && (
                <div
                  style={{
                    width: '100%',
                    maxWidth: '520px',
                    background: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '16px',
                    textAlign: 'left',
                    boxShadow: '0 20px 44px rgba(0,0,0,0.16)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  {matchedProducts.length === 0 && matchedRecipes.length === 0 ? (
                    <div style={{ color: '#57534E', fontWeight: 600, padding: '8px' }}>
                      No chips or recipes matched &ldquo;{query}&rdquo;.
                    </div>
                  ) : (
                    <>
                      {matchedProducts.map((p) => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setMenuOpen(false);
                            onSelectProduct(p);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            border: 'none',
                            background: '#FFFDF5',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span
                              style={{
                                width: '14px',
                                height: '14px',
                                borderRadius: '50%',
                                background: p.color,
                                border: '1px solid rgba(0,0,0,0.15)',
                              }}
                            />
                            <span style={{ fontWeight: 700, color: '#1C1917' }}>{p.name}</span>
                          </div>
                          <ArrowRight size={16} color="#E20808" />
                        </button>
                      ))}
                      {matchedRecipes.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => {
                            setMenuOpen(false);
                            onSelectRecipe(r);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            border: 'none',
                            background: '#FEF2F2',
                            cursor: 'pointer',
                            textAlign: 'left',
                          }}
                        >
                          <span style={{ fontWeight: 700, color: '#1C1917' }}>
                            {r.emoji} {r.title}
                          </span>
                          <ArrowRight size={16} color="#E20808" />
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Primary Overlay Nav */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
              {[
                { label: 'Products', action: () => jumpTo('products-vault') },
                { label: 'Recipes', action: () => jumpTo('recipes-section') },
                { label: 'Farmer Stories & Crunch Lab', action: () => jumpTo('crunch-lab') },
                {
                  label: 'Where to Buy',
                  action: () => {
                    setMenuOpen(false);
                    onOpenLocator();
                  },
                },
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={link.action}
                  className="font-display"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
                    fontWeight: 700,
                    color: '#1C1917',
                    cursor: 'pointer',
                    transition: 'transform 0.18s ease, color 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#E20808';
                    e.currentTarget.style.transform = 'scale(1.04)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#1C1917';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
