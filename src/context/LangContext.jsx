import React, { createContext, useContext, useState } from 'react';

export const translations = {
  en: {
    // Nav
    nav_varieties: 'Varieties',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_order: 'Order Now',

    // Hero
    hero_title: 'Ganesh',
    hero_title2: 'Mangoes',
    hero_sub: "Nellore's Finest, Delivered Fresh to Your Doorstep.",
    hero_cta: '📱 Order on WhatsApp',
    hero_cta2: 'Explore Varieties',

    // Varieties
    varieties_label: 'Our Premium Harvest',
    varieties_title: 'Regional Varieties',
    varieties_sub: 'Curated from the finest orchards of Andhra Pradesh, ensuring peak ripeness and authentic flavor.',
    qty_label: 'Quantity',
    total_label: 'Total',
    order_btn: '📱 Order on WhatsApp',
    in_season: 'In Season!',
    coming_soon: 'Coming Soon',
    taste_sweetness: 'Sweetness',
    taste_fiber: 'Fiber',
    taste_best: 'Best For',

    // Products
    p1_name: 'Baginapalli',
    p1_te: 'బాగినపల్లి',
    p1_desc: 'GI-tagged state fruit of Andhra Pradesh. Exceptionally sweet, fiber-free pulp — the undisputed king of AP mangoes.',
    p1_fiber: 'Low',
    p1_best: 'Eating fresh · Juice',

    p2_name: 'Vulavapadu',
    p2_te: 'వులవపాడు',
    p2_desc: 'A Nellore native known for exceptional sweetness. Ideal for eating fresh or making traditional desserts.',
    p2_fiber: 'Low',
    p2_best: 'Eating fresh · Desserts',

    p3_name: 'Rasalu',
    p3_te: 'రసాలు',
    p3_desc: 'Traditional favorite with rich aroma and deep flavor. Beloved across generations for its aromatic pulp.',
    p3_fiber: 'Medium',
    p3_best: 'Eating fresh · Traditional dishes',

    p4_name: 'Green (Coconut-like)',
    p4_te: 'పచ్చ (కొబ్బరి లాంటిది)',
    p4_desc: 'Unique variety with refreshing coconut-like taste. Perfect for raw mango dishes, pickles, and chutneys.',
    p4_fiber: 'Low',
    p4_best: 'Pickles · Chutneys · Cooking',

    // Why Us
    why_title: 'Why Choose Ganesh Mangoes?',
    why1_title: 'GI-Tagged Quality',
    why1_text: 'Authentic Baginapalli with Geographical Indication, certified from Andhra Pradesh.',
    why2_title: 'Farm-Fresh',
    why2_text: 'Handpicked directly from our Nellore orchards and dispatched the same day.',
    why3_title: 'Careful Packing',
    why3_text: 'Safe, hygienic packaging ensures your mangoes arrive in perfect condition.',
    why4_title: '100% Natural',
    why4_text: "No artificial ripening agents or chemicals — only nature's own process.",

    // About
    about_label: "Proprietor's Note",
    about_title: 'Meet Tharun Kumar',
    about_p1: 'Hi! I\'m Tharun Kumar, and for generations our family has been growing the finest mangoes in Nellore. Each mango is handpicked with care, ensuring you receive only the best quality.',
    about_p2: 'Your satisfaction is my personal promise. When you order from Ganesh Mangoes, you\'re not just buying fruit — you\'re connecting with our heritage.',
    about_quote: '"Every mango we ship is a piece of our heritage."',
    about_whatsapp: '💬 WhatsApp Me',

    // Reviews
    reviews_title: 'What Our Customers Say',
    r1_text: '"Fresh, sweet, and delivered perfectly packed! Baginapalli mangoes were absolutely amazing. Will order again every season!"',
    r1_name: 'Rajesh K.',
    r1_loc: 'Hyderabad',
    r2_text: '"The Rasalu variety was incredibly aromatic — just like how my grandmother used to get them. Genuine quality!"',
    r2_name: 'Priya S.',
    r2_loc: 'Bangalore',
    r3_text: '"Ordered 10kg of Vulavapadu for our office. Everyone loved it! Tharun sir was very responsive on WhatsApp."',
    r3_name: 'Suresh R.',
    r3_loc: 'Chennai',

    // Delivery
    delivery_title: 'Farm to Your Doorstep',
    delivery_sub: 'We deliver to major cities across India. Here\'s what to expect:',
    d_harvest: 'Handpicked',
    d_pack: 'Safe Packing',
    d_ship: 'Quick Shipping',
    d_deliver: 'Fresh Delivery',
    cities_title: 'Delivery Estimates',

    // Contact
    contact_title: 'Get in Touch',
    contact_sub: 'Have questions? Want to place a bulk order? Reach out directly!',
    contact_wa: '💬 Chat on WhatsApp',
    contact_maps: '📍 View on Google Maps',

    // Footer
    footer_copy: '© 2026 Ganesh Mangoes | Nellore, Andhra Pradesh',
    footer_made: 'Made with 🥭 in Andhra Pradesh',

    // Sticky bar
    sticky_order: 'Order on WhatsApp',
    sticky_selected: 'Selected',
  },
  te: {
    // Nav
    nav_varieties: 'రకాలు',
    nav_about: 'గురించి',
    nav_contact: 'సంప్రదించండి',
    nav_order: 'ఆర్డర్ చేయండి',

    // Hero
    hero_title: 'గణేష్',
    hero_title2: 'మామిడి',
    hero_sub: 'నెల్లూరు యొక్క అత్యుత్తమ, తాజాగా మీ ద్వారం వరకు.',
    hero_cta: '📱 WhatsApp లో ఆర్డర్ చేయండి',
    hero_cta2: 'రకాలు చూడండి',

    // Varieties
    varieties_label: 'మా ప్రీమియం పంట',
    varieties_title: 'ప్రాంతీయ రకాలు',
    varieties_sub: 'ఆంధ్రప్రదేశ్ యొక్క అత్యుత్తమ తోటల నుండి ఎంచుకున్నవి.',
    qty_label: 'పరిమాణం',
    total_label: 'మొత్తం',
    order_btn: '📱 WhatsApp లో ఆర్డర్ చేయండి',
    in_season: 'సీజన్ లో ఉంది!',
    coming_soon: 'త్వరలో వస్తుంది',
    taste_sweetness: 'తీపి',
    taste_fiber: 'ఫైబర్',
    taste_best: 'ఉత్తమంగా',

    // Products
    p1_name: 'బాగినపల్లి',
    p1_te: 'Baginapalli',
    p1_desc: 'ఆంధ్రప్రదేశ్ రాష్ట్ర ఫలం — GI టాగ్ పొందినది. తీపి, ఫైబర్-రహిత గుజ్జు.',
    p1_fiber: 'తక్కువ',
    p1_best: 'తినడానికి · రసం',

    p2_name: 'వులవపాడు',
    p2_te: 'Vulavapadu',
    p2_desc: 'నెల్లూరు స్థానిక ప్రత్యేకత. అసాధారణమైన తీపికి ప్రసిద్ధి.',
    p2_fiber: 'తక్కువ',
    p2_best: 'తినడానికి · తీపి వంటకాలు',

    p3_name: 'రసాలు',
    p3_te: 'Rasalu',
    p3_desc: 'సమృద్ధమైన సువాసన మరియు లోతైన రుచితో సాంప్రదాయ అభిమాని.',
    p3_fiber: 'మధ్యస్థం',
    p3_best: 'తినడానికి · సాంప్రదాయ వంటలు',

    p4_name: 'పచ్చ (కొబ్బరి లాంటిది)',
    p4_te: 'Green (Coconut-like)',
    p4_desc: 'ప్రత్యేక రకం, రిఫ్రెష్ రుచితో. పచ్చి మామిడి వంటకాలకు సరైనది.',
    p4_fiber: 'తక్కువ',
    p4_best: 'పచ్చళ్ళు · చట్నీలు · వంట',

    // Why Us
    why_title: 'గణేష్ మామిడిని ఎందుకు ఎంచుకోవాలి?',
    why1_title: 'GI-టాగ్ నాణ్యత',
    why1_text: 'ఆంధ్రప్రదేశ్ నుండి ప్రమాణపత్రం పొందిన అసలైన బాగినపల్లి.',
    why2_title: 'తాజా పంట',
    why2_text: 'నేరుగా మా నెల్లూరు తోటల నుండి తీసి అదే రోజు పంపిస్తాం.',
    why3_title: 'జాగ్రత్తగా ప్యాకింగ్',
    why3_text: 'సురక్షితమైన ప్యాకేజింగ్ తో మీ మామిడి పండ్లు సరిగ్గా చేరతాయి.',
    why4_title: '100% సహజం',
    why4_text: 'కృత్రిమ పక్వత లేదా రసాయనాలు లేవు — అన్నీ సహజంగా.',

    // About
    about_label: 'యజమాని మాట',
    about_title: 'తరుణ్ కుమార్ గురించి',
    about_p1: 'నమస్కారం! నేను తరుణ్ కుమార్. మా కుటుంబం తరతరాలుగా నెల్లూరులో అత్యుత్తమ మామిడి పండ్లు పండిస్తోంది. ప్రతి మామిడి శ్రద్ధగా చేతితో తీయబడుతుంది.',
    about_p2: 'మీ సంతృప్తి నా వ్యక్తిగత హామీ. గణేష్ మామిడి నుండి ఆర్డర్ చేసినప్పుడు, మీరు మా వారసత్వంతో అనుసంధానమవుతారు.',
    about_quote: '"మేము పంపే ప్రతి మామిడి మా వారసత్వంలో ఒక భాగం."',
    about_whatsapp: '💬 WhatsApp లో మాట్లాడండి',

    // Reviews
    reviews_title: 'మా కస్టమర్లు ఏమి చెప్తారు',
    r1_text: '"తాజాగా, తీపిగా, సరిగ్గా ప్యాక్ చేసి పంపారు! బాగినపల్లి మామిడి అద్భుతంగా ఉంది. ప్రతి సీజన్ లో ఆర్డర్ చేస్తాను!"',
    r1_name: 'రాజేష్ కె.',
    r1_loc: 'హైదరాబాద్',
    r2_text: '"రసాలు రకం అద్భుతమైన సువాసన కలిగి ఉంది — మా అమ్మమ్మ తీసుకొచ్చినట్టే ఉంది. అసలైన నాణ్యత!"',
    r2_name: 'ప్రియా ఎస్.',
    r2_loc: 'బెంగళూరు',
    r3_text: '"మా ఆఫీస్ కు 10kg వులవపాడు ఆర్డర్ చేశాను. అందరూ ఇష్టపడ్డారు! తరుణ్ సర్ WhatsApp లో చాలా వేగంగా స్పందించారు."',
    r3_name: 'సురేష్ ఆర్.',
    r3_loc: 'చెన్నై',

    // Delivery
    delivery_title: 'తోట నుండి మీ గుమ్మం వరకు',
    delivery_sub: 'భారతదేశంలో ప్రధాన నగరాలకు డెలివరీ చేస్తాం:',
    d_harvest: 'చేతితో తీయబడినవి',
    d_pack: 'సురక్షిత ప్యాకింగ్',
    d_ship: 'వేగవంతమైన షిప్పింగ్',
    d_deliver: 'తాజా డెలివరీ',
    cities_title: 'డెలివరీ అంచనాలు',

    // Contact
    contact_title: 'సంప్రదించండి',
    contact_sub: 'సందేహాలు ఉన్నాయా? బల్క్ ఆర్డర్ వేయాలా? నేరుగా సంప్రదించండి!',
    contact_wa: '💬 WhatsApp లో మాట్లాడండి',
    contact_maps: '📍 Google Maps లో చూడండి',

    // Footer
    footer_copy: '© 2026 గణేష్ మామిడి | నెల్లూరు, ఆంధ్రప్రదేశ్',
    footer_made: 'ఆంధ్రప్రదేశ్ లో 🥭 తో తయారు చేయబడింది',

    // Sticky bar
    sticky_order: 'WhatsApp లో ఆర్డర్ చేయండి',
    sticky_selected: 'ఎంచుకున్నది',
  }
};

const LangContext = createContext();

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState('en');
  const t = (key) => translations[lang][key] || translations['en'][key] || key;
  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => useContext(LangContext);
export default LangContext;
