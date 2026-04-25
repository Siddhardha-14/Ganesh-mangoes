import React from 'react';
import { useLang } from '../context/LangContext';

const Hero = () => {
  const { t } = useLang();

  return (
    <section id="home" style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>

      {/* ── Full-bleed background image ── */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/ganesh_hero_bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: '62% 10%',
        backgroundRepeat: 'no-repeat',
      }} />

      {/* ── Subtle global dim so text stays readable ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(0, 0, 0, 0.30)',
      }} />



      {/* Subtle warm-gold vignette overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 80% 50%, rgba(255,165,0,0.08) 0%, transparent 60%)',
      }} />

      {/* ── Content ── */}
      <div className="container" style={{
        position: 'relative', zIndex: 10,
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        minHeight: '100vh',
        paddingTop: '100px', paddingBottom: '80px',
        maxWidth: '660px',      /* text column sits on the left half */
      }}>

        {/* Eyebrow label */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          marginBottom: '28px',
        }}>
          <span style={{
            display: 'inline-block', width: '36px', height: '2px',
            background: 'var(--mango-gold)',
          }} />
          <span style={{
            fontFamily: 'var(--font-poppins)', fontSize: '12px', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.18em',
            color: 'var(--mango-gold)',
          }}>
            Nellore, Andhra Pradesh 🌾
          </span>
        </div>

        {/* Main headline */}
        <h1 style={{
          fontFamily: 'var(--font-display)', fontWeight: 800,
          fontSize: 'clamp(3.2rem, 7vw, 6rem)',
          lineHeight: 1.0, letterSpacing: '-0.04em',
          color: '#ffffff',
          marginBottom: '12px',
        }}>
          {t('hero_title')}
          <br />
          <span style={{ color: 'var(--mango-gold)' }}>
            {t('hero_title2')}
          </span>
        </h1>

        {/* Sub-heading */}
        <p style={{
          fontFamily: 'var(--font-poppins)', fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
          fontWeight: 500, color: 'rgba(255,255,255,0.88)',
          lineHeight: 1.65, marginBottom: '40px',
          maxWidth: '480px',
        }}>
          {t('hero_sub')}
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '56px' }}>
          <a
            href={`https://wa.me/919100650600?text=${encodeURIComponent("Hi Tharun, I'd like to order mangoes from Ganesh Mangoes. Please share availability and pricing.")}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'var(--whatsapp-green)',
              color: '#fff', padding: '15px 30px',
              borderRadius: '10px', fontFamily: 'var(--font-poppins)',
              fontWeight: 700, fontSize: '15px', textDecoration: 'none',
              boxShadow: '0 4px 24px rgba(37,211,102,0.45)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(37,211,102,0.55)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 24px rgba(37,211,102,0.45)'; }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            {t('hero_cta')}
          </a>

          <a href="#varieties" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.18)',
            border: '1.5px solid rgba(255,255,255,0.50)',
            color: '#fff', padding: '15px 30px',
            borderRadius: '10px', fontFamily: 'var(--font-poppins)',
            fontWeight: 600, fontSize: '15px', textDecoration: 'none',
            transition: 'background 0.2s, transform 0.2s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.28)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.18)'; e.currentTarget.style.transform = ''; }}
          >
            {t('hero_cta2')} ↓
          </a>
        </div>

        {/* Trust Badges — solid pills, no blur */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { icon: '🏛️', label: 'GI-Tagged' },
            { icon: '🚜', label: 'Farm-Fresh' },
            { icon: '📱', label: 'WhatsApp Orders' },
          ].map(b => (
            <div key={b.label} style={{
              display: 'flex', alignItems: 'center', gap: '7px',
              background: 'rgba(0,0,0,0.45)',
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: '100px', padding: '7px 16px',
            }}>
              <span style={{ fontSize: '15px' }}>{b.icon}</span>
              <span style={{
                fontFamily: 'var(--font-poppins)', fontSize: '11px', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '0.08em', color: '#fff',
              }}>
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Floating price card — bottom-right of hero ── */}
      <div style={{
        position: 'absolute', right: '5%', bottom: '12%',
        zIndex: 10,
        background: 'rgba(255,255,255,0.10)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: '20px', padding: '20px 24px',
        minWidth: '200px',
      }}>
        <div style={{ fontFamily: 'var(--font-poppins)', fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>
          Starting from
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 800, color: 'var(--mango-gold)', lineHeight: 1 }}>
          ₹100
          <span style={{ fontSize: '1rem', fontWeight: 500, color: 'rgba(255,255,255,0.7)', marginLeft: '4px' }}>/kg</span>
        </div>
        <div style={{ marginTop: '12px', fontSize: '12px', color: 'rgba(255,255,255,0.75)', fontFamily: 'var(--font-poppins)' }}>
          4 Premium Varieties · In Season ✓
        </div>
        <div style={{
          marginTop: '4px', display: 'inline-flex', alignItems: 'center', gap: '6px',
          background: 'var(--success)', borderRadius: '100px', padding: '3px 10px',
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'white', display: 'inline-block' }} />
          <span style={{ fontSize: '10px', fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Live Season 2026</span>
        </div>
      </div>



      {/* ── Responsive styles ── */}
      <style>{`
        @media (max-width: 768px) {
          #home > .container {
            max-width: 100% !important;
            padding-top: 120px !important;
            padding-bottom: 200px !important;
          }
          #home > .container h1 {
            font-size: clamp(2.8rem, 12vw, 4rem) !important;
          }
          /* hide floating card on mobile */
          #home > div[style*="right: 5%"] { display: none !important; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
