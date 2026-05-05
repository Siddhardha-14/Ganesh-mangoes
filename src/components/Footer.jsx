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
                  background: 'var(--whatsapp-green)',
                  border: 'none',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  textDecoration: 'none', color: '#fff',
                  transition: 'background 0.2s, transform 0.2s',
                  fontSize: '18px',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--whatsapp-dark)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--whatsapp-green)'; e.currentTarget.style.transform = 'scale(1)'; }}
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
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
