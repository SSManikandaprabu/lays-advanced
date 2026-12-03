import React, { useState } from 'react';
import { X, MapPin, ShoppingBag, Plus, Minus, Trash2, CheckCircle2, Flame } from 'lucide-react';
import { LaysBag } from './LaysLogo';
import { STORES } from '../data/laysData';

export function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 130,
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
          maxWidth: '760px',
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '32px',
          position: 'relative',
          boxShadow: '0 28px 64px rgba(0,0,0,0.35)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close product details"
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

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '28px',
            alignItems: 'center',
          }}
        >
          {/* Left Visual */}
          <div
            style={{
              background: product.color,
              borderRadius: '22px',
              padding: '28px',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '210px',
                  height: '210px',
                  objectFit: 'cover',
                  borderRadius: '18px',
                  border: '3px solid rgba(255,255,255,0.45)',
                }}
              />
            ) : (
              <LaysBag product={product} size={185} />
            )}
          </div>

          {/* Right Nutrition & Specs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <span
              style={{
                alignSelf: 'flex-start',
                background: '#FFD100',
                color: '#1C1917',
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 800,
                textTransform: 'uppercase',
              }}
            >
              {product.lineup} • {product.weight}
            </span>

            <h3 style={{ margin: 0, fontSize: '1.75rem', lineHeight: 1.12, color: '#1C1917' }}>
              {product.name}
            </h3>

            <p style={{ margin: 0, color: '#57534E', fontSize: '0.94rem', lineHeight: 1.5 }}>
              {product.tagline}
            </p>

            {/* Crunch & Heat Bars */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(28,25,23,0.1)' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#57534E' }}>CRUNCH LEVEL</div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1C1917' }}>{product.crunch} / 10</div>
              </div>
              <div style={{ background: '#FFFFFF', padding: '10px 12px', borderRadius: '12px', border: '1px solid rgba(28,25,23,0.1)' }}>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#57534E' }}>HEAT LEVEL</div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#E20808', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Flame size={15} /> {product.spice} / 10
                </div>
              </div>
            </div>

            {/* Nutrition Strip */}
            <div
              style={{
                background: '#FFFFFF',
                border: '2px solid #1C1917',
                borderRadius: '14px',
                padding: '12px 14px',
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '0.82rem', borderBottom: '2px solid #1C1917', paddingBottom: '6px', marginBottom: '8px' }}>
                NUTRITION FACTS (Per 1 oz / ~15 chips)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', textAlign: 'center', fontSize: '0.8rem' }}>
                <div>
                  <div style={{ color: '#57534E', fontWeight: 700 }}>Calories</div>
                  <div style={{ fontWeight: 800, fontSize: '1rem' }}>{product.calories}</div>
                </div>
                <div>
                  <div style={{ color: '#57534E', fontWeight: 700 }}>Total Fat</div>
                  <div style={{ fontWeight: 800, fontSize: '1rem' }}>{product.fat}</div>
                </div>
                <div>
                  <div style={{ color: '#57534E', fontWeight: 700 }}>Sodium</div>
                  <div style={{ fontWeight: 800, fontSize: '1rem' }}>{product.sodium}</div>
                </div>
                <div>
                  <div style={{ color: '#57534E', fontWeight: 700 }}>Carbs</div>
                  <div style={{ fontWeight: 800, fontSize: '1rem' }}>{product.carbs}</div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: '#57534E', lineHeight: 1.45 }}>
              <strong>Ingredients:</strong> {product.ingredients}
            </div>

            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#E20808',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '14px 24px',
                fontWeight: 800,
                fontSize: '0.96rem',
                cursor: 'pointer',
                marginTop: '4px',
              }}
            >
              <ShoppingBag size={18} />
              Add to Snack Stash — ${product.price.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LocatorModal({ open, onClose }) {
  const [city, setCity] = useState('Austin, TX 78701');
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 130,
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
          maxWidth: '640px',
          width: '100%',
          maxHeight: '88vh',
          overflowY: 'auto',
          padding: '32px',
          position: 'relative',
          boxShadow: '0 28px 64px rgba(0,0,0,0.35)',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close store locator"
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#E20808', fontWeight: 800, fontSize: '0.84rem', textTransform: 'uppercase' }}>
          <MapPin size={16} /> Store Locator
        </div>
        <h3 style={{ margin: '6px 0 14px', fontSize: '1.85rem', color: '#1C1917' }}>
          Find Lay&apos;s® Near You
        </h3>

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter ZIP code or city..."
          style={{
            width: '100%',
            padding: '13px 18px',
            borderRadius: '999px',
            border: '2px solid #1C1917',
            background: '#FFFFFF',
            fontWeight: 700,
            fontSize: '0.95rem',
            marginBottom: '12px',
            outline: 'none',
          }}
        />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          {['Austin, TX 78701', 'New York, NY 10001', 'Chicago, IL 60601', 'Los Angeles, CA 90012'].map((preset) => (
            <button
              key={preset}
              onClick={() => setCity(preset)}
              style={{
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid rgba(28,25,23,0.18)',
                background: city === preset ? '#FFD100' : '#FFFFFF',
                fontWeight: 700,
                fontSize: '0.78rem',
                cursor: 'pointer',
              }}
            >
              {preset}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {STORES.map((store) => (
            <div
              key={store.name}
              style={{
                background: '#FFFFFF',
                borderRadius: '18px',
                padding: '16px 18px',
                border: '1px solid rgba(28,25,23,0.1)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1.05rem', color: '#1C1917' }}>{store.name}</strong>
                <span
                  style={{
                    fontSize: '0.76rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: store.status === 'In Stock' ? '#DCFCE7' : '#FEF3C7',
                    color: store.status === 'In Stock' ? '#166534' : '#92400E',
                  }}
                >
                  {store.status} • {store.distance}
                </span>
              </div>
              <div style={{ fontSize: '0.84rem', color: '#57534E', fontWeight: 600 }}>
                Near {city || 'your area'} • {store.aisle}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {store.flavors.map((fl) => (
                  <span
                    key={fl}
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      background: '#FFF9EE',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      border: '1px solid rgba(28,25,23,0.1)',
                    }}
                  >
                    {fl}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CartDrawer({ open, onClose, items, onUpdateQty, onRemove, onClear }) {
  const [checkedOut, setCheckedOut] = useState(false);
  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const freeShipThreshold = 25;
  const progress = Math.min(100, Math.round((subtotal / freeShipThreshold) * 100));

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClear();
      setCheckedOut(false);
      onClose();
    }, 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 140,
        background: 'rgba(28, 25, 23, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '420px',
          height: '100%',
          background: '#FFFDF5',
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          boxShadow: '-12px 0 40px rgba(0,0,0,0.2)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={22} color="#E20808" />
            <h3 style={{ margin: 0, fontSize: '1.45rem' }}>Your Snack Stash</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Snack Stash"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: 'none',
              background: '#1C1917',
              color: '#FFFFFF',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div style={{ background: '#FFFFFF', padding: '12px 14px', borderRadius: '14px', border: '1px solid rgba(28,25,23,0.1)', marginBottom: '18px' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px', color: '#1C1917' }}>
            {subtotal >= freeShipThreshold
              ? 'You unlocked FREE Crunch-Lock Shipping!'
              : `Add $${(freeShipThreshold - subtotal).toFixed(2)} more for FREE shipping`}
          </div>
          <div style={{ height: '8px', background: '#F5F5F4', borderRadius: '999px', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: '#FFD100', transition: 'width 0.3s ease' }} />
          </div>
        </div>

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {checkedOut ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: '#059669' }}>
              <CheckCircle2 size={48} style={{ margin: '0 auto 12px' }} />
              <h4 style={{ margin: '0 0 6px', fontSize: '1.3rem' }}>Order Confirmed!</h4>
              <p style={{ margin: 0, color: '#57534E' }}>Your crispy Lay&apos;s® stash is being packed fresh.</p>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: '#57534E', fontWeight: 600 }}>
              Your Snack Stash is empty. Add your favorite flavors from the vault!
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  padding: '12px 14px',
                  border: '1px solid rgba(28,25,23,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: item.color,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: '0.94rem', color: '#1C1917' }}>{item.shortName}</div>
                  <div style={{ fontSize: '0.82rem', color: '#57534E', fontWeight: 600 }}>
                    ${item.price.toFixed(2)} • {item.weight}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <button
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label="Decrease quantity"
                    style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #D6D3D1', background: '#FFF', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                  >
                    <Minus size={13} />
                  </button>
                  <span style={{ fontWeight: 800, minWidth: '18px', textAlign: 'center' }}>{item.qty}</span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    aria-label="Increase quantity"
                    style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #D6D3D1', background: '#FFF', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                  >
                    <Plus size={13} />
                  </button>
                  <button
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    style={{ width: '28px', height: '28px', borderRadius: '50%', border: 'none', background: 'transparent', color: '#E20808', cursor: 'pointer', display: 'grid', placeItems: 'center' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOut && (
          <div style={{ borderTop: '1px solid rgba(28,25,23,0.1)', paddingTop: '16px', marginTop: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', marginBottom: '14px' }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button
              onClick={handleCheckout}
              style={{
                width: '100%',
                background: '#E20808',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '15px',
                fontWeight: 800,
                fontSize: '1rem',
                cursor: 'pointer',
              }}
            >
              Checkout Snack Stash
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
