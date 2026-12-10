# PHOTOLAND — Photography Studio Website

> **Capturing Moments. Creating Memories.**

A luxury, responsive, and interactive photography studio website built for **PHOTOLAND**. Designed with a high-contrast dark editorial palette (matte black `#111111`, charcoal `#1C1C1C`, warm white `#F7F5F0`, champagne gold `#C6A46C`, and soft grey `#A5A5A5`), full-bleed photography, smooth Intersection Observer animations, masonry gallery filtering, and an interactive lightbox.

---

## Project Overview

The website presents the complete digital presence for **PHOTOLAND Photography Studio**, including:

- **Full-Screen Hero Section** with animated typography, subtle background zoom, parallax motion, and scroll indicator.
- **Sticky Glassmorphic Navigation Bar** with animated hover underlines, smooth scrolling, and responsive mobile drawer.
- **About Us & Animated Studio Counters** (`500+` Happy Clients, `1000+` Moments Captured, `5+` Years of Creativity, `50+` Events Covered).
- **8 Curated Service Cards** (Wedding, Pre-Wedding, Portrait, Fashion, Event, Product, Baby, and Cinematic Videography) that pre-select the chosen service in the booking form.
- **Masonry Gallery (19 Photographs)** with category filtering (`All`, `Wedding`, `Portraits`, `Fashion`, `Events`, `Nature`) and a keyboard-accessible **Lightbox Popup** with previous/next navigation.
- **Why Choose PHOTOLAND** feature highlights and **Our Team** artist cards.
- **Client Testimonials Carousel** powered by Bootstrap 5.
- **Booking Call-to-Action & Contact Section** with JavaScript form validation, WhatsApp action button, and Google Maps embed placeholder.

---

## Technologies Used

- **HTML5** (semantic landmarks and accessible markup)
- **CSS3** (custom properties, CSS multi-column masonry, transitions, keyframe animations, responsive media queries)
- **Bootstrap 5.3.3** (grid system, responsive collapse navbar, carousel component)
- **Bootstrap Icons 1.11.3**
- **Vanilla JavaScript (ES6+)** (Intersection Observer API, dynamic gallery filtering, lightbox controller, form validation, smooth scrolling)
- **Google Fonts** (`Cormorant Garamond` & `Plus Jakarta Sans`)

---

## Folder Structure

```text
PHOTOLAND/
│
├── index.html
│
├── Assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── script.js
│   │
│   ├── images/
│   │   ├── logo.png
│   │   ├── hero.jpg
│   │   ├── studio.jpg
│   │   ├── about.jpg
│   │   ├── profile.jpg
│   │   ├── gallery/
│   │   │   ├── wedding/
│   │   │   ├── portraits/
│   │   │   ├── fashion/
│   │   │   ├── events/
│   │   │   └── nature/
│   │   ├── services/
│   │   ├── team/
│   │   └── testimonials/
│   │
│   └── documents/
│       └── PHOTOLAND-Session-Guide.html
│
└── README.md
```

---

## How to Run the Website

1. **Direct Browser Preview:**
   Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).

2. **Local Development Server (Recommended):**
   Run a lightweight local server from the `PHOTOLAND` folder:
   ```bash
   npx serve .
   ```
   Or with Node.js / VS Code Live Server, then open the local URL shown in your terminal.

---

## How to Replace Images

All photography assets are stored locally inside `Assets/images/` and organized by section:

- **Brand & Core Sections:** Replace `Assets/images/logo.png`, `hero.jpg`, `studio.jpg`, `about.jpg`, and `profile.jpg` using the same filenames (or update the paths in `index.html` and `Assets/css/style.css`).
- **Services:** Replace files inside `Assets/images/services/` (`wedding.jpg`, `pre-wedding.jpg`, `portrait.jpg`, `fashion.jpg`, `event.jpg`, `product.jpg`, `baby.jpg`, `videography.jpg`).
- **Gallery:** Add or replace photos inside `Assets/images/gallery/<category>/` and update the corresponding `<figure class="gallery-item">` blocks inside `#galleryGrid` in `index.html`. Adjust `ratio-tall`, `ratio-portrait`, `ratio-square`, or `ratio-landscape` classes for masonry rhythm.
- **Team & Testimonials:** Replace files in `Assets/images/team/` and `Assets/images/testimonials/`.

---

## How to Customize Contact Details

1. **Phone, Email, Address & Hours:**
   Update the placeholder values inside `#contact` and the `<footer>` in `index.html`.
2. **WhatsApp Link:**
   Replace `https://wa.me/00000000000` in the contact section and footer with your studio WhatsApp number in international format (digits only).
3. **Google Maps Embed:**
   Replace the `.map-placeholder` block inside `#contact` in `index.html` with your official Google Maps `<iframe>` embed code.
4. **Booking Form Backend:**
   The `#bookingForm` validation and confirmation handler lives in `Assets/js/script.js` inside `initBookingFormValidation()`. Connect your preferred form endpoint (such as Formspree, Netlify Forms, or a custom API) inside the submit handler after validation succeeds.

---

&copy; 2026 PHOTOLAND Photography Studio. All Rights Reserved.
