import React, { useState } from 'react';
import { ChevronRight, Clock, Users, ChefHat, X, Check } from 'lucide-react';
import { RECIPES, PRODUCTS } from '../data/laysData';

const RECIPE_CATS = ['All', 'Mains', 'Appetizers', 'Party Dips'];

export function RecipesBento({ selectedRecipe, onSelectRecipe }) {
  const [cat, setCat] = useState('All');
  const [checkedIngredients, setCheckedIngredients] = useState({});

  const filtered = RECIPES.filter((r) => cat === 'All' || r.category === cat);

  const toggleIngredient = (recipeId, idx) => {
    const key = `${recipeId}-${idx}`;
    setCheckedIngredients((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="recipes-section"
      style={{
        background: '#FFF9EE',
        padding: '92px 24px',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        {/* Top Row: Heading + View All CTA */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '28px',
          }}
        >
          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
                lineHeight: 1,
                color: '#1C1917',
              }}
            >
              Recipes
            </h2>
            <p style={{ margin: '10px 0 0', color: '#57534E', fontSize: '1.05rem', fontWeight: 500 }}>
              Cook, crunch, and elevate everyday favorites with Lay&apos;s®.
            </p>
          </div>

          <button
            onClick={() => setCat('All')}
            style={{
              background: '#E20808',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '999px',
              padding: '13px 26px',
              fontWeight: 800,
              fontSize: '0.94rem',
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(226, 8, 8, 0.25)',
            }}
          >
            View All Recipes
          </button>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
          {RECIPE_CATS.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '999px',
                  border: '2px solid #1C1917',
                  background: active ? '#1C1917' : '#FFFFFF',
                  color: active ? '#FFD100' : '#1C1917',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          className="recipes-bento-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '20px',
          }}
        >
          {filtered.map((recipe, idx) => {
            // First card spans 7 cols on desktop, second spans 5, next 3 span 4 each
            const spanClass =
              cat === 'All'
                ? idx === 0
                  ? 'bento-span-7'
                  : idx === 1
                  ? 'bento-span-5'
                  : 'bento-span-4'
                : 'bento-span-4';

            return (
              <article
                key={recipe.id}
                onClick={() => onSelectRecipe(recipe)}
                className={`recipe-bento-card ${spanClass}`}
                style={{
                  position: 'relative',
                  minHeight: idx < 2 && cat === 'All' ? '340px' : '285px',
                  borderRadius: '26px',
                  overflow: 'hidden',
                  background: recipe.gradient,
                  color: '#FFFFFF',
                  padding: '26px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  boxShadow: '0 16px 36px rgba(28, 25, 23, 0.16)',
                  transition: 'transform 0.22s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                {/* Full-bleed food photography */}
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="recipe-bg-img"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.45s ease',
                  }}
                />
                {/* Editorial dark scrim for crisp contrast */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(28,25,23,0.22) 0%, rgba(28,25,23,0.45) 45%, rgba(28,25,23,0.92) 100%)',
                  }}
                />

                {/* Top Meta */}
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
                  <span
                    style={{
                      background: 'rgba(0,0,0,0.3)',
                      backdropFilter: 'blur(6px)',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    {recipe.category}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: 'rgba(255,255,255,0.2)',
                      padding: '5px 12px',
                      borderRadius: '999px',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                    }}
                  >
                    <Clock size={12} /> {recipe.prepTime}
                  </span>
                </div>

                {/* Bottom Title + Yellow Circular Arrow */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '16px',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <div>
                    <h3 style={{ margin: '0 0 6px', fontSize: '1.4rem', lineHeight: 1.15 }}>
                      {recipe.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', opacity: 0.9, lineHeight: 1.45, maxWidth: '420px' }}>
                      {recipe.description}
                    </p>
                  </div>

                  <span
                    style={{
                      flexShrink: 0,
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: '#FFD100',
                      color: '#1C1917',
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
                    }}
                  >
                    <ChevronRight size={22} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Recipe Modal */}
      {selectedRecipe && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => onSelectRecipe(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(28, 25, 23, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'grid',
            placeItems: 'center',
            padding: '20px',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#FFFDF5',
              borderRadius: '28px',
              maxWidth: '680px',
              width: '100%',
              maxHeight: '88vh',
              overflowY: 'auto',
              padding: '32px',
              position: 'relative',
              boxShadow: '0 28px 64px rgba(0,0,0,0.35)',
            }}
          >
            <button
              onClick={() => onSelectRecipe(null)}
              aria-label="Close recipe"
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: 'none',
                background: '#E20808',
                color: '#FFFFFF',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#E20808', fontWeight: 800, fontSize: '0.84rem', textTransform: 'uppercase' }}>
              <ChefHat size={18} />
              <span>{selectedRecipe.category}</span>
            </div>

            <h3 style={{ margin: '8px 0 12px', fontSize: '1.9rem', lineHeight: 1.15, color: '#1C1917' }}>
              {selectedRecipe.emoji} {selectedRecipe.title}
            </h3>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '20px', fontSize: '0.9rem', fontWeight: 700, color: '#57534E' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} color="#E20808" /> {selectedRecipe.prepTime}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Users size={16} color="#E20808" /> Serves {selectedRecipe.servings}
              </span>
              {(() => {
                const paired = PRODUCTS.find((p) => p.id === selectedRecipe.pairedFlavorId);
                return paired ? (
                  <span style={{ background: '#FFD100', color: '#1C1917', padding: '3px 12px', borderRadius: '999px' }}>
                    Paired with {paired.shortName}
                  </span>
                ) : null;
              })()}
            </div>

            <h4 style={{ margin: '0 0 10px', fontSize: '1.15rem', color: '#1C1917' }}>
              Ingredients (tap to check off)
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selectedRecipe.ingredients.map((ing, i) => {
                const checked = !!checkedIngredients[`${selectedRecipe.id}-${i}`];
                return (
                  <li key={i}>
                    <button
                      onClick={() => toggleIngredient(selectedRecipe.id, i)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '10px 14px',
                        borderRadius: '12px',
                        border: '1px solid rgba(28,25,23,0.1)',
                        background: checked ? '#ECFDF5' : '#FFFFFF',
                        color: checked ? '#065F46' : '#1C1917',
                        textDecoration: checked ? 'line-through' : 'none',
                        fontWeight: 600,
                        fontSize: '0.92rem',
                        cursor: 'pointer',
                      }}
                    >
                      <span
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '6px',
                          border: checked ? 'none' : '2px solid #D6D3D1',
                          background: checked ? '#10B981' : 'transparent',
                          color: '#FFFFFF',
                          display: 'grid',
                          placeItems: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {checked && <Check size={13} />}
                      </span>
                      {ing}
                    </button>
                  </li>
                );
              })}
            </ul>

            <h4 style={{ margin: '0 0 10px', fontSize: '1.15rem', color: '#1C1917' }}>
              Preparation Steps
            </h4>
            <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px', color: '#3F3A36', lineHeight: 1.55 }}>
              {selectedRecipe.steps.map((step, i) => (
                <li key={i} style={{ fontWeight: 500 }}>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      <style>{`
        .recipe-bento-card:hover .recipe-bg-img {
          transform: scale(1.06);
        }
        .bento-span-7 { grid-column: span 7; }
        .bento-span-5 { grid-column: span 5; }
        .bento-span-4 { grid-column: span 4; }
        @media (max-width: 900px) {
          .bento-span-7, .bento-span-5, .bento-span-4 {
            grid-column: span 12 !important;
          }
        }
      `}</style>
    </section>
  );
}
