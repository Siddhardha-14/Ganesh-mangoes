import React from 'react';
import { useLang } from '../context/LangContext';

const features = [
  { icon: '🏛️', titleKey: 'why1_title', textKey: 'why1_text' },
  { icon: '🚜', titleKey: 'why2_title', textKey: 'why2_text' },
  { icon: '📦', titleKey: 'why3_title', textKey: 'why3_text' },
  { icon: '⭐', titleKey: 'why4_title', textKey: 'why4_text' },
];

const WhyUs = () => {
  const { t } = useLang();
  return (
    <section id="why-us" style={{ background: 'var(--white)', padding: '80px 0' }}>
      <div className="container">
        <div className="text-center mb-12">
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
            fontWeight: 800, color: 'var(--charcoal)', marginBottom: '8px',
          }}>
            {t('why_title')}
          </h2>
        </div>
        <div className="grid-4">
          {features.map(f => (
            <div key={f.titleKey} className="why-card">
              <span className="why-icon">{f.icon}</span>
              <div className="why-title">{t(f.titleKey)}</div>
              <p className="why-text">{t(f.textKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
