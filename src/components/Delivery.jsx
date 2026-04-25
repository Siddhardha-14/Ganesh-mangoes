import React from 'react';
import { useLang } from '../context/LangContext';

const steps = [
  { icon: '🌳', labelKey: 'd_harvest' },
  { icon: '📦', labelKey: 'd_pack' },
  { icon: '🚚', labelKey: 'd_ship' },
  { icon: '🏠', labelKey: 'd_deliver' },
];

const cities = [
  { city: 'Nellore',   days: 'Same Day' },
  { city: 'Hyderabad', days: '1–2 Days' },
  { city: 'Chennai',   days: '1–2 Days' },
  { city: 'Bangalore', days: '2–3 Days' },
  { city: 'Mumbai',    days: '3–4 Days' },
  { city: 'Delhi',     days: '4–5 Days' },
];

const Delivery = () => {
  const { t } = useLang();

  return (
    <section id="delivery" style={{ background: 'var(--light-green)', padding: '80px 0' }}>
      <div className="container">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-label">Logistics</span>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 800, color: 'var(--charcoal)', marginBottom: '12px',
          }}>
            {t('delivery_title')}
          </h2>
          <p className="section-sub mx-auto">{t('delivery_sub')}</p>
        </div>

        {/* Timeline */}
        <div className="timeline mb-12" style={{ marginBottom: '64px' }}>
          {steps.map((s, i) => (
            <div key={i} className="timeline-step">
              <div className="timeline-icon">{s.icon}</div>
              <div className="timeline-label">{t(s.labelKey)}</div>
            </div>
          ))}
        </div>

        {/* City Table */}
        <div>
          <h3 className="text-center" style={{
            fontFamily: 'var(--font-poppins)', fontSize: '18px', fontWeight: 700,
            color: 'var(--charcoal)', marginBottom: '24px',
          }}>
            {t('cities_title')}
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="delivery-table">
              <thead>
                <tr>
                  <th style={{ borderRadius: '8px 0 0 8px' }}>📍 City</th>
                  <th style={{ borderRadius: '0 8px 8px 0' }}>⏱ Estimated Delivery</th>
                </tr>
              </thead>
              <tbody>
                {cities.map((c, i) => (
                  <tr key={i}>
                    <td>{c.city}</td>
                    <td>{c.days}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Delivery;
