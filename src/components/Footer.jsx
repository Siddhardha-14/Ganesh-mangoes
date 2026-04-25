import React from 'react';
import { useLang } from '../context/LangContext';

const PHONE = '919100650600';

const Footer = () => {
  const { t } = useLang();

  return (
    <footer style={{
      background: 'var(--charcoal)',
      color: 'white',
      padding: '56px 0 32px',
    }}>
      <div className="container">
        {/* Top grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '48px',
          marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: 'var(--font-display)', fontWeight: 800,
              fontSize: '24px', color: 'var(--mango-gold)',
              marginBottom: '16px', letterSpacing: '-0.02em',
            }}>
              🥭 Ganesh Mangoes
            </div>
            <p style={{ fontSize: '14px', lineHeight: 1.7, opacity: 0.75, maxWidth: '300px', marginBottom: '24px' }}>
              Bringing the authentic taste of Nellore orchards directly to your home. 
              Sustainably grown, traditionally harvested.
            </p>
            {/* Social / WhatsApp */}
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                href={`https://wa.me/${PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textDecoration: 'none', color: 'inherit',
                  transition: 'background 0.2s',
                  fontSize: '18px',
                }}
                aria-label="WhatsApp"
              >
                📱
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-poppins)', fontSize: '11px', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.5,
              marginBottom: '20px',
            }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { href: '#home',      label: 'Home' },
                { href: '#varieties', label: t('nav_varieties') },
                { href: '#about',     label: t('nav_about') },
                { href: '#contact',   label: t('nav_contact') },
              ].map(link => (
                <li key={link.href}>
                  <a href={link.href} style={{
                    fontSize: '14px', opacity: 0.7, textDecoration: 'none',
                    color: 'inherit', transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={e => e.target.style.opacity = 1}
                  onMouseLeave={e => e.target.style.opacity = 0.7}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'var(--font-poppins)', fontSize: '11px', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: '0.12em', opacity: 0.5,
              marginBottom: '20px',
            }}>
              Contact
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', opacity: 0.7 }}>
              <span>Nellore-2, 524002</span>
              <span>Andhra Pradesh, India</span>
              <a href="tel:+919100650600" style={{ color: 'var(--mango-gold)', textDecoration: 'none', fontWeight: 600, opacity: 1 }}>
                +91 9100650600
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '12px',
          }}>
            <span style={{ fontSize: '12px', opacity: 0.5 }}>{t('footer_copy')}</span>
            <span style={{ fontSize: '12px', opacity: 0.6, color: 'var(--mango-gold)' }}>{t('footer_made')}</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
