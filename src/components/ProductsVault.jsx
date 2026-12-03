import React, { useState } from 'react';
import { Search, Plus, Eye, Flame } from 'lucide-react';
import { PRODUCTS } from '../data/laysData';
import { LaysBag } from './LaysLogo';

const LINEUPS = ['All', 'Classic', 'Wavy', 'Kettle Cooked', "Flamin' Hot", 'Limited Edition'];

export function ProductsVault({ onOpenProduct, onAddToCart }) {
  const [lineup, setLineup] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = PRODUCTS.filter((p) => {
    const matchesLineup = lineup === 'All' || p.lineup === lineup;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.flavorProfile.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q);
    return matchesLineup && matchesQuery;
  });

  return (
    <section
      id="products-vault"
      style={{
        background: '#FFD100',
        padding: '84px 24px 96px',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        {/* Header Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
            marginBottom: '28px',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.82rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#E20808',
                marginBottom: '6px',
              }}
            >
              The Flavor Vault
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
                lineHeight: 1,
                color: '#1C1917',
              }}
            >
              Products
            </h2>
          </div>

          {/* Search Input */}
          <div style={{ position: 'relative', minWidth: '260px', flex: '0 1 320px' }}>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '16px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#57534E',
              }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter flavors (e.g. Spicy, Kettle)..."
              style={{
                width: '100%',
                padding: '12px 16px 12px 44px',
                borderRadius: '999px',
                border: '2px solid #1C1917',
                background: '#FFFFFF',
                fontSize: '0.92rem',
                fontWeight: 600,
                outline: 'none',
                color: '#1C1917',
              }}
            />
          </div>
        </div>

        {/* Lineup Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '36px',
          }}
        >
          {LINEUPS.map((tab) => {
            const active = lineup === tab;
            return (
              <button
                key={tab}
                onClick={() => setLineup(tab)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '999px',
                  border: '2px solid #1C1917',
                  background: active ? '#1C1917' : '#FFFFFF',
                  color: active ? '#FFD100' : '#1C1917',
                  fontWeight: 800,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Color-Blocked Flavor Grid */}
        {filtered.length === 0 ? (
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '24px',
              padding: '48px 24px',
              textAlign: 'center',
              fontWeight: 700,
              fontSize: '1.1rem',
            }}
          >
            No flavors matched your filter. Try clearing your search!
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
              gap: '22px',
            }}
          >
            {filtered.map((product) => {
              const fg = product.textDark ? '#1C1917' : '#FFFFFF';
              return (
                <article
                  key={product.id}
                  style={{
                    background: product.color,
                    color: fg,
                    borderRadius: '26px',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 14px 32px rgba(28, 25, 23, 0.14)',
                    border: product.textDark ? '2px solid #1C1917' : '2px solid rgba(255,255,255,0.22)',
                    transition: 'transform 0.22s ease, box-shadow 0.22s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 22px 44px rgba(28, 25, 23, 0.22)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 14px 32px rgba(28, 25, 23, 0.14)';
                  }}
                >
                  {/* Top Badges */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        background: product.textDark ? '#1C1917' : 'rgba(255,255,255,0.2)',
                        color: product.textDark ? '#FFD100' : '#FFFFFF',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        fontSize: '0.74rem',
                        fontWeight: 800,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {product.badge}
                    </span>
                    <span style={{ fontWeight: 800, fontSize: '0.95rem' }}>
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Visual Stage: 3D Metallic Foil Lay's Packet with Real Chip Photography */}
                  <div
                    onClick={() => onOpenProduct(product)}
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '225px',
                      margin: '14px 0',
                      cursor: 'pointer',
                    }}
                  >
                    <LaysBag product={product} size={156} />
                  </div>

                  {/* Info & Actions */}
                  <div>
                    <div
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        opacity: 0.85,
                        marginBottom: '4px',
                      }}
                    >
                      {product.lineup} • {product.flavorProfile}
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.35rem', lineHeight: 1.15 }}>
                      {product.shortName}
                    </h3>

                    {/* Spice & Crunch Mini Bar */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        marginBottom: '16px',
                        opacity: 0.92,
                      }}
                    >
                      <span>Crunch {product.crunch}/10</span>
                      {product.spice > 0 && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                          <Flame size={13} /> Heat {product.spice}/10
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => onAddToCart(product)}
                        style={{
                          flex: 1,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '6px',
                          background: product.textDark ? '#E20808' : '#FFFFFF',
                          color: product.textDark ? '#FFFFFF' : '#1C1917',
                          border: 'none',
                          borderRadius: '999px',
                          padding: '10px 14px',
                          fontWeight: 800,
                          fontSize: '0.86rem',
                          cursor: 'pointer',
                        }}
                      >
                        <Plus size={15} />
                        Add
                      </button>

                      <button
                        onClick={() => onOpenProduct(product)}
                        aria-label={`View specs for ${product.name}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          border: product.textDark
                            ? '2px solid #1C1917'
                            : '2px solid rgba(255,255,255,0.5)',
                          background: 'transparent',
                          color: fg,
                          cursor: 'pointer',
                        }}
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
