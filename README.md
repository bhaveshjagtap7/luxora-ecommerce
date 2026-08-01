<div align="center">

  # 👑 LUXORA
  ### *Haute Couture & Modern Luxury Fashion E-Commerce*

  [![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-8.2.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.4.7-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
  [![License](https://img.shields.io/badge/License-MIT-C8A96A?style=for-the-badge)](LICENSE)

  <p align="center">
    <b>An Awwwards-grade, Apple & Zara inspired luxury fashion shopping experience crafted with React.js, Tailwind CSS, Framer Motion, and Lenis Smooth Momentum Scrolling.</b>
  </p>

  [Live Demo](https://github.com/bhaveshjagtap7/luxora-ecommerce) • [Report Bug](https://github.com/bhaveshjagtap7/luxora-ecommerce/issues) • [Request Feature](https://github.com/bhaveshjagtap7/luxora-ecommerce/issues)

</div>

---

## 📖 Table of Contents

- [🌟 Overview](#-overview)
- [✨ Key Features](#-key-features)
- [🎨 Design System & Palette](#-design-system--palette)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Folder Architecture](#-folder-architecture)
- [🚀 Quick Start](#-quick-start)
- [📄 License & Credits](#-license--credits)

---

## 🌟 Overview

**LUXORA** is a bespoke, production-ready luxury fashion e-commerce web application inspired by modern haute couture ateliers, Apple minimalist polish, and Zara runway layouts. 

The application delivers an uncompromised shopping experience with ultra-smooth 60FPS hardware-accelerated animations, an Awwwards custom trailing cursor, dynamic cart and wishlist drawers, live search filtering, and bespoke product inspection modals.

---

## ✨ Key Features

### 💎 Editorial Split Hero Section
- **Warm Beige Aesthetic**: Warm rounded container (`rounded-[32px]`) with backdrop ambient glow.
- **Luxury Content Layout**: High-contrast headline (*Elevate Your Everyday Style*), top pill badge, dual CTA buttons, and floating value proposition chips (Free Worldwide Shipping, 30-Day Bespoke Returns, 100% Certified Italian).
- **Floating Highlight Card**: Interactive glassmorphic product highlight card (*Monogram Tuscan Calfskin Tote*) floating over high-resolution editorial photography.

### 🛍️ Department Categories
- **6 Circular Category Cards**: Men (`140+ Items`), Women (`210+ Items`), Shoes (`95+ Items`), Bags (`75+ Items`), Watches (`45+ Items`), Accessories (`120+ Items`).
- **Interactive Micro-Interactions**: Hover lift, image scale-110 zoom, and gold accent ring.

### 🏷️ Dual Promotional Banners
- **Summer Sale**: Tuscan leather tote showcase with up to 50% off discount.
- **New Arrivals Capsule**: Designer aviator sunglasses showcase.

### 📦 Dynamic Cart & Shopping Bag Drawer
- **Free Shipping Threshold Bar**: Live progress indicator towards $300 free express delivery.
- **Promo Code System**: Validates VIP codes (`LUXE2026`) and applies instant 15% discounts.
- **Quantity & Checkout**: Real-time line item controls, estimated subtotal calculation, and instant checkout trigger.

### 💖 Wishlist & Quick View Salon
- **Saved Wishlist Drawer**: Saved products panel with 1-click "Move to Bag" functionality.
- **Quick View Inspection Modal**: Thumbnail switcher, shade swatch picker, size selector, and specs accordions.

### 🔍 Instant Live Search & VIP Salon
- **Real-Time Search Overlay**: Query filters through product titles, categories, tags, and materials (e.g. *Cashmere*, *Silk*, *Leather*) with trending search chips.
- **VIP Client Modal**: Sign in and registration modal for private salon members.

### 🎯 Custom Follower Cursor & Smooth Momentum Physics
- **Awwwards Custom Cursor**: Gold follower ring with trailing center dot that dynamically expands when hovering over buttons, cards, and navigation links.
- **60FPS Section Entrance Reveals**: Scroll reveals using custom Apple/Awwwards cubic-bezier curve `[0.16, 1, 0.3, 1]`.

---

## 🎨 Design System & Palette

| Token | Color | Hex Code | Usage |
| :--- | :--- | :--- | :--- |
| **Background** | Soft Warm Beige | `#FAF8F5` | Main page body background |
| **Secondary BG** | Cream | `#F3EFEA` | Card containers & hero backdrop |
| **Primary Text** | Deep Obsidian | `#1E1E1E` | Headlines & primary body text |
| **Secondary Text** | Muted Grey | `#6B6B6B` | Subtitles & metadata labels |
| **Gold Accent** | Tuscan Gold | `#C8A96A` | Highlights, active indicators & badges |
| **Buttons** | Solid Black | `#111111` | Primary CTA buttons |
| **Borders** | Soft Border | `#ECECEC` | Card borders & section dividers |

---

## 🛠️ Tech Stack

| Technology | Purpose |
| :--- | :--- |
| **React 18** | UI component architecture & reactive state |
| **Vite** | Next-generation fast frontend tooling |
| **Tailwind CSS v3** | Custom utility design system & color tokens |
| **Framer Motion** | Declarative 60FPS scroll reveals & micro-interactions |
| **Swiper.js** | Touch-enabled best sellers carousel slider |
| **Lenis** | Smooth momentum scrolling physics |
| **Lucide & React Icons** | Sleek, minimal iconography |
| **Context API** | Global state for Cart, Wishlist, QuickView, Search & Toasts |

---

## 📁 Folder Architecture

```
luxora-ecommerce/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AccountModal.jsx
│   │   ├── BestSellerSlider.jsx
│   │   ├── BrandStory.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CategorySection.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── FeaturedCollection.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── InstagramGallery.jsx
│   │   ├── Loader.jsx
│   │   ├── MegaMenu.jsx
│   │   ├── Navbar.jsx
│   │   ├── Newsletter.jsx
│   │   ├── ProductCard.jsx
│   │   ├── PromoBanner.jsx
│   │   ├── QuickViewModal.jsx
│   │   ├── SearchModal.jsx
│   │   ├── SmoothReveal.jsx
│   │   ├── Testimonials.jsx
│   │   ├── ToastNotification.jsx
│   │   ├── TrendingProducts.jsx
│   │   └── WishlistDrawer.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── QuickViewContext.jsx
│   │   ├── SearchContext.jsx
│   │   ├── ToastContext.jsx
│   │   └── WishlistContext.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ 
- **npm** or **yarn**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/bhaveshjagtap7/luxora-ecommerce.git
   cd luxora-ecommerce
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📄 License & Credits

Designed & Developed with ❤️ by **[Bhavesh Jagtap](https://github.com/bhaveshjagtap7)**.

Distributed under the **MIT License**. See `LICENSE` for more information.
