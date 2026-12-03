import React, { useState, useEffect } from 'react';
import { CheckCircle2, Sparkles, Send } from 'lucide-react';
import { LaysLogo } from './LaysLogo';
import { INITIAL_POLL } from '../data/laysData';

export function BrandSplitAndSocial() {
  const [showTagline, setShowTagline] = useState(false);
  const [poll, setPoll] = useState(INITIAL_POLL);
  const [votedId, setVotedId] = useState(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowTagline((prev) => !prev);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const totalVotes = poll.reduce((sum, item) => sum + item.votes, 0);

  const handleVote = (id) => {
    if (votedId) return;
    setVotedId(id);
    setPoll((prev) =>
      prev.map((item) => (item.id === id ? { ...item, votes: item.votes + 1 } : item))
    );
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Animated Brand Split Banner */}
      <section
        aria-label="Real Potatoes. Real Flavor. Real Joy."
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          minHeight: '380px',
        }}
      >
        {/* Left: Alternating Yellow Sunburst */}
        <div
          style={{
            background: 'radial-gradient(circle at center, #FFF066 0%, #FFD100 65%, #F59E0B 100%)',
            display: 'grid',
            placeItems: 'center',
            padding: '48px 32px',
            textAlign: 'center',
            minHeight: '340px',
          }}
        >
          {!showTagline ? (
            <div style={{ animation: 'float-slow 4s ease-in-out infinite' }}>
              <LaysLogo size={140} />
            </div>
          ) : (
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(2.2rem, 4vw, 3.3rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                color: '#E20808',
              }}
            >
              Real Potatoes.
              <br />
              Real Flavor.
              <br />
              Real Joy™.
            </div>
          )}
        </div>

        {/* Right: Editorial Farm Potato & Sea Salt Photography */}
        <div
          style={{
            background: '#1C1917',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '340px',
          }}
        >
          <img
            src="./images/farm-potatoes.jpg"
            alt="Fresh farm-grown potatoes on wooden table"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 45%, rgba(28,25,23,0.85) 100%)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '24px',
              left: '24px',
              color: '#FFFDF5',
              fontSize: '0.86rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            3 Simple Core Ingredients • Potato • Sunflower Oil • Sea Salt
          </div>
        </div>
      </section>

      {/* Get Social + Live Flavor Poll */}
      <section
        id="get-social"
        style={{
          background: '#FFF9EE',
          padding: '88px 24px 64px',
        }}
      >
        <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '20px',
              marginBottom: '40px',
            }}
          >
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
                lineHeight: 1,
                color: '#1C1917',
              }}
            >
              Get Social
            </h2>

            {/* 5 Yellow Circular Social Icons */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              {[
                { name: 'Facebook', glyph: 'f' },
                { name: 'X', glyph: '𝕏' },
                { name: 'YouTube', glyph: '▶' },
                { name: 'TikTok', glyph: '♪' },
                { name: 'Instagram', glyph: '◎' },
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={`#${soc.name.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  aria-label={soc.name}
                  title={soc.name}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: '#FFD100',
                    color: '#1C1917',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 800,
                    fontSize: '1.1rem',
                    textDecoration: 'none',
                    boxShadow: '0 6px 16px rgba(28,25,23,0.1)',
                    transition: 'transform 0.18s ease, background 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.background = '#E20808';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = '#FFD100';
                    e.currentTarget.style.color = '#1C1917';
                  }}
                >
                  {soc.glyph}
                </a>
              ))}
            </div>
          </div>

          {/* Interactive "Do Us A Flavor" Live Poll + Community Highlights */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
              gap: '24px',
            }}
          >
            {/* Live Poll Card */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '26px',
                padding: '28px',
                border: '2px solid #1C1917',
                boxShadow: '0 14px 32px rgba(28,25,23,0.08)',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FFD100',
                  color: '#1C1917',
                  padding: '5px 12px',
                  borderRadius: '999px',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  marginBottom: '12px',
                }}
              >
                <Sparkles size={14} /> Do Us A Flavor™ Live Vote
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.5rem', color: '#1C1917' }}>
                Vote for the Next Limited-Edition Chip
              </h3>
              <p style={{ margin: '0 0 20px', color: '#57534E', fontSize: '0.92rem' }}>
                {totalVotes.toLocaleString()} snack fans have voted. Tap a flavor to cast yours!
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {poll.map((opt) => {
                  const pct = Math.round((opt.votes / totalVotes) * 100);
                  const isVoted = votedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleVote(opt.id)}
                      disabled={!!votedId}
                      style={{
                        position: 'relative',
                        overflow: 'hidden',
                        textAlign: 'left',
                        padding: '14px 16px',
                        borderRadius: '14px',
                        border: isVoted ? '2px solid #E20808' : '2px solid rgba(28,25,23,0.1)',
                        background: '#FFFDF5',
                        cursor: votedId ? 'default' : 'pointer',
                      }}
                    >
                      {votedId && (
                        <div
                          style={{
                            position: 'absolute',
                            inset: 0,
                            width: `${pct}%`,
                            background: `${opt.color}26`,
                            transition: 'width 0.5s ease',
                          }}
                        />
                      )}
                      <div
                        style={{
                          position: 'relative',
                          zIndex: 1,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontWeight: 700,
                          color: '#1C1917',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          {isVoted && <CheckCircle2 size={16} color="#E20808" />}
                          {opt.label}
                        </span>
                        {votedId && <span style={{ fontWeight: 800 }}>{pct}%</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Community Feed Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '16px',
              }}
            >
              {[
                {
                  handle: '@LaysKitchen',
                  tag: '#LaysCrunch',
                  text: 'POV: You just opened a fresh bag of Kettle Cooked Jalapeño right out of the pantry.',
                  bg: '#15803D',
                },
                {
                  handle: '@ChipConnoisseur',
                  tag: '#RealJoy',
                  text: 'Crushed Classic Lay’s on top of baked mac & cheese is the only culinary upgrade you need tonight.',
                  bg: '#E20808',
                },
                {
                  handle: '@SunnyFarmsCO',
                  tag: '#FarmToBag',
                  text: 'Morning harvest looking golden! Fresh chipper potatoes headed straight to the fryer.',
                  bg: '#D97706',
                },
                {
                  handle: '@GameDayDips',
                  tag: '#WavySeason',
                  text: 'Deep ridges + caramelized onion dip = undefeated Sunday spread.',
                  bg: '#1CABE3',
                },
              ].map((post, idx) => (
                <div
                  key={idx}
                  style={{
                    background: post.bg,
                    color: '#FFFFFF',
                    borderRadius: '22px',
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    minHeight: '175px',
                    boxShadow: '0 10px 24px rgba(28,25,23,0.1)',
                  }}
                >
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, opacity: 0.9 }}>
                    {post.handle} • {post.tag}
                  </div>
                  <p style={{ margin: '12px 0 0', fontSize: '0.96rem', lineHeight: 1.45, fontWeight: 600 }}>
                    &ldquo;{post.text}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warm Cream Brand Footer */}
      <footer
        style={{
          background: '#FFF9EE',
          borderTop: '1px solid rgba(28, 25, 23, 0.1)',
          padding: '56px 24px 44px',
        }}
      >
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '26px',
          }}
        >
          <LaysLogo size={76} />

          {/* Newsletter */}
          <form
            onSubmit={handleSubscribe}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              width: '100%',
              maxWidth: '480px',
            }}
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Get limited flavor drops & recipes..."
              style={{
                flex: '1 1 240px',
                padding: '12px 18px',
                borderRadius: '999px',
                border: '2px solid #1C1917',
                background: '#FFFFFF',
                fontSize: '0.92rem',
                fontWeight: 600,
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#E20808',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '12px 22px',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              <Send size={15} /> Join Club
            </button>
          </form>
          {subscribed && (
            <div style={{ color: '#059669', fontWeight: 700, fontSize: '0.9rem' }}>
              You&apos;re on the list for exclusive Lay&apos;s® flavor drops!
            </div>
          )}

          {/* 7 Authentic Footer Links */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '18px 28px',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: '#1C1917',
            }}
          >
            {[
              'FAQ',
              'Terms of Use',
              'Privacy Policy',
              'Accessibility Statement',
              'About Our Ads',
              'Contact Us',
              'Cookie Preferences',
            ].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={(e) => e.preventDefault()}
                style={{ color: '#1C1917', textDecoration: 'none' }}
              >
                {link}
              </a>
            ))}
          </div>

          <p style={{ margin: 0, fontSize: '0.82rem', color: '#57534E', fontWeight: 500 }}>
            All snack brands are registered trademarks of Frito-Lay North America, Inc. ©2026.
          </p>
        </div>
      </footer>
    </>
  );
}
