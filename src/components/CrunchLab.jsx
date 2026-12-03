import React, { useState } from 'react';
import { Volume2, Layers, Sprout } from 'lucide-react';
import { CRUNCH_CUTS, FARM_STAGES } from '../data/laysData';

export function CrunchLab() {
  const [selectedCutId, setSelectedCutId] = useState('classic');
  const [activeStage, setActiveStage] = useState(0);
  const cut = CRUNCH_CUTS.find((c) => c.id === selectedCutId) || CRUNCH_CUTS[0];

  // Generate SVG wave path representing chip cross-section
  const buildWavePath = (amp) => {
    const points = [];
    for (let x = 10; x <= 310; x += 10) {
      const y = 45 + Math.sin(x * 0.14) * amp;
      points.push(`${x === 10 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
    }
    return points.join(' ');
  };

  return (
    <section
      id="crunch-lab"
      style={{
        background: '#1C1917',
        color: '#FFFFFF',
        padding: '92px 24px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
            marginBottom: '48px',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#FFD100',
                fontWeight: 800,
                fontSize: '0.82rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              <Sprout size={16} /> Farmer Stories &amp; Engineering
            </span>
            <h2 style={{ margin: 0, fontSize: 'clamp(2.2rem, 4.2vw, 3.4rem)', lineHeight: 1.05 }}>
              The Lay&apos;s Crunch Lab
            </h2>
          </div>
          <p style={{ margin: 0, maxWidth: '460px', color: '#D6D3D1', lineHeight: 1.6 }}>
            Compare our precision potato cuts, acoustic crunch levels, and trace how real farm-grown potatoes go from soil to bag in 24 hours.
          </p>
        </div>

        {/* Two-Column Lab Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '28px',
            alignItems: 'stretch',
          }}
        >
          {/* Left: Cut & Crunch Comparator */}
          <div
            style={{
              background: '#292524',
              borderRadius: '28px',
              padding: '28px',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Layers size={20} color="#FFD100" />
              <h3 style={{ margin: 0, fontSize: '1.4rem' }}>Cut &amp; Crunch Comparator</h3>
            </div>

            {/* Cut Selector Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {CRUNCH_CUTS.map((item) => {
                const active = item.id === cut.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedCutId(item.id)}
                    style={{
                      padding: '9px 16px',
                      borderRadius: '999px',
                      border: active ? `2px solid ${item.color}` : '2px solid rgba(255,255,255,0.14)',
                      background: active ? item.color : 'transparent',
                      color: active && item.color === '#FFD100' ? '#1C1917' : '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                    }}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            {/* Live Cross-Section SVG */}
            <div
              style={{
                background: '#1C1917',
                borderRadius: '20px',
                padding: '20px',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#A8A29E',
                  marginBottom: '8px',
                }}
              >
                <span>SLICE CROSS-SECTION PROFILE</span>
                <span style={{ color: cut.color }}>{cut.thicknessMm} mm thickness</span>
              </div>
              <svg viewBox="0 0 320 90" width="100%" height="90">
                <path
                  d={buildWavePath(cut.waveAmplitude)}
                  fill="none"
                  stroke={cut.color}
                  strokeWidth={cut.thicknessMm * 4.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: 'all 0.35s ease' }}
                />
              </svg>
            </div>

            {/* Metrics */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <div
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '16px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#A8A29E', fontSize: '0.78rem', fontWeight: 700 }}>
                  <Volume2 size={14} color="#FFD100" /> ACOUSTIC CRUNCH
                </div>
                <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#FFD100', marginTop: '4px' }}>
                  {cut.crunchDb} dB
                </div>
              </div>
              <div
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '16px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ color: '#A8A29E', fontSize: '0.78rem', fontWeight: 700 }}>
                  COOK METHOD
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF', marginTop: '6px', lineHeight: 1.35 }}>
                  {cut.bakeStyle}
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.95rem', color: '#E7E5E4', lineHeight: 1.55 }}>
              <strong>Texture:</strong> {cut.texture}. <br />
              <strong>Best Paired With:</strong> {cut.bestFor}.
            </div>
          </div>

          {/* Right: Interactive Farm-to-Bag Timeline */}
          <div
            style={{
              background: '#292524',
              borderRadius: '28px',
              padding: '28px',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '16px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.4rem' }}>24-Hour Farm-to-Bag Journey</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {FARM_STAGES.map((stage, idx) => {
                const isOpen = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    onClick={() => setActiveStage(idx)}
                    style={{
                      textAlign: 'left',
                      background: isOpen ? '#FFD100' : 'rgba(255,255,255,0.05)',
                      color: isOpen ? '#1C1917' : '#FFFFFF',
                      border: 'none',
                      borderRadius: '18px',
                      padding: '16px 18px',
                      cursor: 'pointer',
                      transition: 'all 0.22s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span
                          className="font-display"
                          style={{
                            fontSize: '1.1rem',
                            fontWeight: 700,
                            color: isOpen ? '#E20808' : '#FFD100',
                          }}
                        >
                          {stage.step}
                        </span>
                        <span style={{ fontWeight: 800, fontSize: '1.02rem' }}>{stage.title}</span>
                      </div>
                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 800,
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: isOpen ? '#1C1917' : 'rgba(255,255,255,0.12)',
                          color: isOpen ? '#FFD100' : '#D6D3D1',
                        }}
                      >
                        {stage.stat}
                      </span>
                    </div>
                    {isOpen && (
                      <p style={{ margin: '10px 0 0', fontSize: '0.92rem', lineHeight: 1.5, fontWeight: 500 }}>
                        {stage.detail}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
