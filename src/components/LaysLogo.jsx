import React from 'react';

export function LaysLogo({ size = 56, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lay's Logo"
    >
      <defs>
        <radialGradient id="laysSunGrad" cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF48F" />
          <stop offset="55%" stopColor="#FFD100" />
          <stop offset="100%" stopColor="#EAB308" />
        </radialGradient>
        <linearGradient id="laysRibbonGrad" x1="0" y1="0" x2="120" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="35%" stopColor="#E20808" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <filter id="logoShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.24" />
        </filter>
      </defs>

      <g filter="url(#logoShadow)">
        <circle cx="60" cy="60" r="52" fill="url(#laysSunGrad)" stroke="#FFFFFF" strokeWidth="4" />
        <path
          d="M24 44C32 24 54 15 76 20"
          stroke="#FFFFFF"
          strokeOpacity="0.6"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M6 52C28 45 92 45 114 52L108 77C86 71 34 71 12 77L6 52Z"
          fill="url(#laysRibbonGrad)"
        />
        <path
          d="M12 77C34 71 86 71 108 77L105 82C84 76 36 76 15 82L12 77Z"
          fill="#7F1D1D"
          opacity="0.65"
        />
        <text
          x="60"
          y="71"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Fredoka', 'Plus Jakarta Sans', sans-serif"
          fontWeight="700"
          fontSize="31"
          letterSpacing="-0.5"
        >
          Lay&apos;s
        </text>
      </g>
    </svg>
  );
}

/**
 * Original Lay's Studio Packet Component
 * Renders authentic studio-photographed Lay's bags with flavor-matched tinting
 * when a dedicated flavor bag asset isn't present.
 */
export function LaysBag({ product, size = 220, className = '' }) {
  const width = size;
  const height = Math.round(size * 1.32);
  const bagSrc = product.bagImage || './images/bags/classic-original.jpg';
  const useTint = !product.bagImage && product.id !== 'classic';

  return (
    <div
      className={className}
      aria-label={product.name}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        position: 'relative',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 20px 38px rgba(28, 25, 23, 0.34)',
        border: '3px solid rgba(255, 255, 255, 0.78)',
        background: product.color,
        userSelect: 'none',
      }}
    >
      <img
        src={bagSrc}
        alt={product.name}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          filter: useTint ? 'saturate(0.95) contrast(1.04)' : 'none',
        }}
      />

      {/* Subtle flavor color glaze for variants sharing the original bag base */}
      {useTint && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: product.color,
            mixBlendMode: 'hue',
            opacity: 0.72,
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Flavor label pill at bottom */}
      <div
        style={{
          position: 'absolute',
          left: '10px',
          right: '10px',
          bottom: '10px',
          background: 'rgba(28, 25, 23, 0.84)',
          backdropFilter: 'blur(6px)',
          color: '#FFFFFF',
          borderRadius: '999px',
          padding: `${Math.max(4, Math.round(width * 0.025))}px 10px`,
          textAlign: 'center',
          fontFamily: "'Fredoka', sans-serif",
          fontWeight: 700,
          fontSize: `${Math.max(10, Math.round(width * 0.068))}px`,
          letterSpacing: '0.01em',
          boxShadow: '0 4px 12px rgba(0,0,0,0.28)',
        }}
      >
        {product.shortName}
      </div>
    </div>
  );
}
