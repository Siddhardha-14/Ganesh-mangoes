# 🥭 Ganesh Mangoes — Premium Nellore Mangoes Online Store

> **Order authentic Andhra Pradesh mangoes directly from the farm, delivered fresh to your doorstep via WhatsApp.**

Ganesh Mangoes is a modern, responsive e-commerce storefront for **Tharun Kumar SV's** mango farm based in **Nellore, Andhra Pradesh (524002)**. Customers can browse premium mango varieties, select quantities, and place orders instantly through **WhatsApp** — no login or payment gateway needed.

📞 **Contact:** +91 9100650600

---

## ✨ Features

- **🛒 WhatsApp-Based Ordering** — One-tap order flow that opens a pre-filled WhatsApp message with mango name, quantity & total price.
- **🌐 Bilingual Support (English / Telugu)** — Full language toggle with translations for all UI text, product descriptions, and reviews.
- **📱 Fully Responsive** — Mobile-first design with a sticky order bar, hamburger navigation drawer, and optimized layouts for all screen sizes.
- **🥭 4 Premium Mango Varieties:**
  | Variety | Telugu | Price |
  |---------|--------|-------|
  | Baginapalli (Banganapalli) | బంగినపల్లి | ₹150/kg |
  | Vulavapadu | వులవపాడు | ₹120/kg |
  | Rasalu | రసాలు | ₹130/kg |
  | Green Mango | పచ్చి మామిడి | ₹100/kg |
- **⭐ Customer Reviews** — WhatsApp-verified testimonials with star ratings.
- **🚚 Delivery Information** — Coverage areas and delivery details.
- **📍 About Section** — Farm story and proprietor profile with photo.
- **🎨 Premium Editorial Design** — Glassmorphism header, animated hero section, gradient CTAs, and smooth micro-animations.
- **🔍 SEO Optimized** — Open Graph tags, Twitter Cards, JSON-LD structured data, and semantic HTML.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 19** | UI component library |
| **Vite 8** | Build tool & dev server |
| **Vanilla CSS** | Custom design system with CSS variables |
| **Google Fonts** | Poppins, Inter, Plus Jakarta Sans, Noto Sans Telugu |
| **WhatsApp API** | Direct ordering via `wa.me` deep links |
| **ESLint** | Code quality & linting |

---

## 📂 Project Structure

```
Ganesh-mangoes/
├── public/                          # Static assets
│   ├── banganapalli_mango_*.png     # Product images
│   ├── vulavapadu_mango_*.png
│   ├── rasalu_mango.png
│   ├── green_mango.png
│   ├── premium_mango_hero_*.png     # Hero section image
│   ├── ganesh_hero_bg.jpg           # Hero background
│   ├── tharun_proprietor.png        # Proprietor photo
│   ├── favicon.svg                  # Site favicon
│   └── icons.svg                    # Icon sprites
├── src/
│   ├── components/
│   │   ├── Header.jsx               # Fixed navbar with scroll effect
│   │   ├── Hero.jsx                 # Full-screen hero with CTA
│   │   ├── ProductList.jsx          # Mango product cards grid
│   │   ├── WhyUs.jsx                # Value propositions
│   │   ├── About.jsx                # Farm story & proprietor
│   │   ├── Reviews.jsx              # Customer testimonials
│   │   ├── Delivery.jsx             # Delivery coverage info
│   │   ├── Contact.jsx              # Contact details & map
│   │   ├── StickyOrderBar.jsx       # Mobile sticky order bar
│   │   └── Footer.jsx               # Site footer
│   ├── context/
│   │   └── LangContext.jsx          # Bilingual i18n (EN/TE) provider
│   ├── App.jsx                      # Main app layout
│   ├── main.jsx                     # React entry point
│   └── index.css                    # Full design system & styles
├── index.html                       # HTML entry with SEO meta tags
├── vite.config.js                   # Vite configuration
├── package.json                     # Dependencies & scripts
├── eslint.config.js                 # ESLint configuration
└── README.md                        # This file
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+ and **npm**

### Installation

```bash
# Clone the repository
git clone https://github.com/Siddhardha-14/Ganesh-mangoes.git
cd Ganesh-mangoes

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📸 Key Sections

1. **Hero** — Full-bleed background with animated mango image and primary CTA.
2. **Varieties** — 4-column product grid with sweetness ratings, fiber info, quantity selector, and instant WhatsApp order.
3. **Why Us** — Key differentiators (farm-fresh, GI-tagged, same-day dispatch).
4. **About** — Tharun Kumar's story and the Ganesh Mangoes brand.
5. **Reviews** — Verified customer testimonials.
6. **Delivery** — Shipping coverage and delivery information.
7. **CTA Banner** — Seasonal call-to-action with gradient background.
8. **Contact** — Phone, WhatsApp, and address details.

---

## 👤 Proprietor

**Tharun Kumar SV**
📍 Nellore-2, Andhra Pradesh 524002
📞 +91 9100650600
💬 [WhatsApp](https://wa.me/919100650600)

---

## 📄 License

This project is proprietary to Ganesh Mangoes. All rights reserved.
