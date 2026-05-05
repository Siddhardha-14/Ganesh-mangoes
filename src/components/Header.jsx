import React, { useState, useEffect } from 'react';
import { useLang } from '../context/LangContext';

const Header = () => {
  const { lang, setLang, t } = useLang();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#varieties', label: t('nav_varieties') },
    { href: '#about',    label: t('nav_about') },
    { href: '#contact',  label: t('nav_contact') },
  ];

  const closeDrawer = () => setDrawerOpen(false);

  const toggleLang = () => {
    setLang(lang === 'en' ? 'te' : 'en');
  };

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(255,249,232,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(133,84,0,0.10)' : 'none',
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
      }}>
        <div className="container" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          paddingTop: '14px', paddingBottom: '14px',
        }}>
          {/* Logo */}
          <a href="#home" style={{ textDecoration: 'none' }}>
            <span style={{
              fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px',
              color: scrolled ? 'var(--primary)' : 'var(--mango-gold)',
              letterSpacing: '-0.02em',
              textShadow: scrolled ? 'none' : '0 2px 8px rgba(0,0,0,0.3)',
              transition: 'color 0.4s',
            }}>
              🥭 Ganesh Mangoes
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="desktop-nav" style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            {navLinks.map(link => (
              <a key={link.href} href={link.href} style={{
                fontFamily: 'var(--font-poppins)', fontSize: '13px', fontWeight: 600,
                textTransform: 'uppercase', letterSpacing: '0.06em',
                color: scrolled ? 'var(--on-surface-variant)' : 'rgba(255,255,255,0.88)',
                textDecoration: 'none', transition: 'color 0.3s',
                textShadow: scrolled ? 'none' : '0 1px 4px rgba(0,0,0,0.3)',
              }}
              onMouseEnter={e => e.target.style.color = scrolled ? 'var(--primary)' : '#fff'}
              onMouseLeave={e => e.target.style.color = scrolled ? 'var(--on-surface-variant)' : 'rgba(255,255,255,0.88)'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Side */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* Language Toggle */}
            <div className="lang-toggle" style={{
              background: scrolled ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.15)',
              border: scrolled ? '1px solid rgba(133,84,0,0.2)' : '1px solid rgba(255,255,255,0.3)',
            }}>
              <button
                className={`lang-btn${lang === 'en' ? ' active' : ''}`}
                onClick={() => setLang('en')}
                style={{
                  color: lang === 'en' ? 'white' : (scrolled ? 'var(--on-surface-variant)' : 'rgba(255,255,255,0.85)'),
                }}
              >
                EN
              </button>
              <button
                className={`lang-btn${lang === 'te' ? ' active' : ''}`}
                onClick={() => setLang('te')}
                style={{
                  fontFamily: 'var(--font-telugu)',
                  color: lang === 'te' ? 'white' : (scrolled ? 'var(--on-surface-variant)' : 'rgba(255,255,255,0.85)'),
                }}
              >
                తె
              </button>
            </div>

            {/* Phone */}
            <a href="tel:+919100650600" className="desktop-only" style={{
              fontFamily: 'var(--font-poppins)', fontSize: '13px', fontWeight: 600,
              color: scrolled ? 'var(--charcoal)' : 'rgba(255,255,255,0.88)',
              textDecoration: 'none', transition: 'color 0.3s',
              textShadow: scrolled ? 'none' : '0 1px 4px rgba(0,0,0,0.3)',
            }}>
              📞 9100650600
            </a>

            {/* Desktop CTA */}
            <a href="#varieties" className="btn btn-primary desktop-only" style={{ padding: '10px 20px', fontSize: '13px' }}>
              {t('nav_order')}
            </a>

            {/* Hamburger */}
            <button
              className="hamburger"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              style={{ '--bar-color': scrolled ? 'var(--on-surface)' : 'white' }}
            >
              <span style={{ background: scrolled ? 'var(--on-surface)' : 'white' }} />
              <span style={{ background: scrolled ? 'var(--on-surface)' : 'white' }} />
              <span style={{ background: scrolled ? 'var(--on-surface)' : 'white' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div className={`drawer-backdrop${drawerOpen ? ' open' : ''}`} onClick={closeDrawer} />

      {/* Mobile Drawer */}
      <div className={`mobile-drawer${drawerOpen ? ' open' : ''}`}>
        <button className="drawer-close" onClick={closeDrawer} aria-label="Close menu">✕</button>
        
        {/* Mobile Language Toggle */}
        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '8px', 
          marginBottom: '16px', paddingBottom: '16px',
          borderBottom: '1px solid #f0e8d5',
        }}>
          <span style={{ 
            fontFamily: 'var(--font-poppins)', fontSize: '12px', fontWeight: 600, 
            color: 'var(--soft-gray)', textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>
            Language:
          </span>
          <div className="lang-toggle">
            <button
              className={`lang-btn${lang === 'en' ? ' active' : ''}`}
              onClick={() => setLang('en')}
            >
              English
            </button>
            <button
              className={`lang-btn${lang === 'te' ? ' active' : ''}`}
              onClick={() => setLang('te')}
              style={{ fontFamily: 'var(--font-telugu)' }}
            >
              తెలుగు
            </button>
          </div>
        </div>

        {navLinks.map(link => (
          <a key={link.href} href={link.href} className="drawer-link" onClick={closeDrawer}>
            {link.label}
          </a>
        ))}
        <a href="tel:+919100650600" className="drawer-link">📞 9100650600</a>
        <div style={{ marginTop: '16px' }}>
          <a href="#varieties" className="btn btn-whatsapp" onClick={closeDrawer} style={{ width: '100%', justifyContent: 'center' }}>
            {t('nav_order')}
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;
