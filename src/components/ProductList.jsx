import React, { useState, useCallback } from 'react';
import { useLang } from '../context/LangContext';

const PHONE = '919100650600';

const products = [
  {
    id: 'baginapalli',
    image: '/banganapalli_mango_1776446477736.png',
    pricePerKg: 150,
    sweetness: 5,
    inSeason: true,
    nameKey: 'p1_name', teKey: 'p1_te', descKey: 'p1_desc', fiberKey: 'p1_fiber', bestKey: 'p1_best',
  },
  {
    id: 'vulavapadu',
    image: '/vulavapadu_mango_1776446460354.png',
    pricePerKg: 120,
    sweetness: 4,
    inSeason: true,
    nameKey: 'p2_name', teKey: 'p2_te', descKey: 'p2_desc', fiberKey: 'p2_fiber', bestKey: 'p2_best',
  },
  {
    id: 'rasalu',
    image: '/rasalu_mango.png',
    pricePerKg: 130,
    sweetness: 4,
    inSeason: true,
    nameKey: 'p3_name', teKey: 'p3_te', descKey: 'p3_desc', fiberKey: 'p3_fiber', bestKey: 'p3_best',
  },
  {
    id: 'green',
    image: '/green_mango.png',
    pricePerKg: 100,
    sweetness: 2,
    inSeason: true,
    nameKey: 'p4_name', teKey: 'p4_te', descKey: 'p4_desc', fiberKey: 'p4_fiber', bestKey: 'p4_best',
  },
];

const QUANTITIES = [1, 3, 5, 10];

function Stars({ count, max = 5 }) {
  return (
    <span>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} style={{ color: i < count ? 'var(--mango-gold)' : '#ddd', fontSize: '14px' }}>★</span>
      ))}
    </span>
  );
}

function ProductCard({ product, t, lang, onSelect }) {
  const [qty, setQty] = useState(1);
  const name = t(product.nameKey);
  const teName = t(product.teKey);
  const total = product.pricePerKg * qty;

  const openWhatsApp = useCallback(() => {
    const msgEn = `Hi Tharun, I'd like to order:\n\nMango: ${t(product.nameKey)}\nQuantity: ${qty}kg\nTotal: ₹${total}\n\nMy details:\nName: \nDelivery Location: \n\nPlease confirm availability.`;
    const msgTe = `నమస్కారం తరుణ్, నేను ఆర్డర్ చేయాలనుకుంటున్నాను:\n\nమామిడి: ${t(product.nameKey)}\nపరిమాణం: ${qty}kg\nమొత్తం: ₹${total}\n\nనా వివరాలు:\nపేరు: \nడెలివరీ స్థానం: \n\nదయచేసి లభ్యతను నిర్ధారించండి.`;
    const msg = lang === 'te' ? msgTe : msgEn;
    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
  }, [lang, qty, total, product, t]);

  const handleQtyChange = (e) => {
    const newQty = Number(e.target.value);
    setQty(newQty);
    onSelect({ product, qty: newQty, total: product.pricePerKg * newQty, name, image: product.image });
  };

  return (
    <div className="product-card">
      {/* Badge */}
      <span className={`card-badge ${product.inSeason ? 'badge-success' : 'badge-danger'}`}>
        {product.inSeason ? t('in_season') : t('coming_soon')}
      </span>

      {/* Image */}
      <img src={product.image} alt={name} className="card-image" loading="lazy" />

      {/* Names */}
      <div>
        <div className="card-name-en">{name}</div>
        <div className="card-name-te">{teName}</div>
      </div>

      {/* Description */}
      <p className="card-desc">{t(product.descKey)}</p>

      {/* Taste Profile */}
      <div className="taste-profile">
        <span className="taste-tag tag-sweet">
          {t('taste_sweetness')}: <Stars count={product.sweetness} />
        </span>
        <span className="taste-tag tag-fiber">
          {t('taste_fiber')}: {t(product.fiberKey)}
        </span>
        <span className="taste-tag tag-best">
          {t('taste_best')}: {t(product.bestKey)}
        </span>
      </div>

      {/* Price */}
      <div className="card-price-block">
        <span className="card-price-from">Starting from</span>
        <span className="card-price">₹{product.pricePerKg}/kg</span>
      </div>

      {/* Quantity */}
      <div className="card-qty-row">
        <label htmlFor={`qty-${product.id}`}>{t('qty_label')}:</label>
        <select
          id={`qty-${product.id}`}
          className="qty-select"
          value={qty}
          onChange={handleQtyChange}
          onClick={() => onSelect({ product, qty, total, name, image: product.image })}
        >
          {QUANTITIES.map(q => (
            <option key={q} value={q}>{q}kg</option>
          ))}
        </select>
        <div className="card-total">
          {t('total_label')}: <span>₹{product.pricePerKg * qty}</span>
        </div>
      </div>

      {/* WhatsApp Button */}
      <button className="btn-wa-card" onClick={openWhatsApp} aria-label={`Order ${name} on WhatsApp`}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        {t('order_btn')}
      </button>
    </div>
  );
}

const ProductList = ({ onSelectProduct }) => {
  const { t, lang } = useLang();

  return (
    <section id="varieties" style={{ background: 'var(--surface-container-low)', padding: '80px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '56px' }}>
          <span className="section-label">{t('varieties_label')}</span>
          <h2 className="section-title">{t('varieties_title')}</h2>
          <p className="section-sub">{t('varieties_sub')}</p>
        </div>

        {/* Grid */}
        <div className="grid-4">
          {products.map(p => (
            <ProductCard
              key={p.id}
              product={p}
              t={t}
              lang={lang}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
export { products };
