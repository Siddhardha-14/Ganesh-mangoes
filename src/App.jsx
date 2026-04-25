import React, { useState } from 'react';
import { LangProvider } from './context/LangContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import WhyUs from './components/WhyUs';
import About from './components/About';
import Reviews from './components/Reviews';
import Delivery from './components/Delivery';
import Contact from './components/Contact';
import StickyOrderBar from './components/StickyOrderBar';
import Footer from './components/Footer';

function AppContent() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Header />
      <main>
        <Hero />
        <ProductList onSelectProduct={setSelectedProduct} />
        <WhyUs />
        <About />
        <Reviews />
        <Delivery />
        {/* Editorial CTA Section */}
        <section style={{ padding: '80px 0', background: 'var(--background)' }}>
          <div className="container">
            <div style={{
              background: 'linear-gradient(135deg, var(--primary) 0%, var(--primary-container) 100%)',
              borderRadius: '4rem',
              padding: 'clamp(3rem, 8vw, 6rem)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Decorative circles */}
              <div style={{ position: 'absolute', top: '-64px', right: '-64px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }} />
              <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '280px', height: '280px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
              
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h2 style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white',
                  fontSize: 'clamp(2rem, 6vw, 4.5rem)', lineHeight: 1.1,
                  letterSpacing: '-0.04em', marginBottom: '20px',
                }}>
                  Taste the Sunshine 🌅
                </h2>
                <p style={{
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'rgba(255,255,255,0.85)',
                  marginBottom: '36px', maxWidth: '520px', margin: '0 auto 36px',
                }}>
                  Our 2026 harvest is at its peak. Secure your box of Nellore's finest varieties before the season ends.
                </p>
                <a
                  href={`https://wa.me/919100650600?text=${encodeURIComponent("Hi Tharun! I'd like to order mangoes. Please share availability and pricing for the 2026 season.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '10px',
                    background: 'white', color: 'var(--primary)',
                    padding: '16px 36px', borderRadius: '12px',
                    fontFamily: 'var(--font-poppins)', fontWeight: 700, fontSize: '16px',
                    textDecoration: 'none', boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.15)'; }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Start Your Order on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />

      {/* Sticky Mobile Order Bar */}
      <StickyOrderBar selection={selectedProduct} />
    </div>
  );
}

function App() {
  return (
    <LangProvider>
      <AppContent />
    </LangProvider>
  );
}

export default App;
