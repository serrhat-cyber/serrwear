/* ==========================================================================
   SITE SETTINGS — THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change a value between the quotes, save, and upload to GitHub.
   (Or just tell me what to change and I'll send you the new file.)
   ========================================================================== */
const SITE = {

  /* ---------- BRAND ---------- */
  brand: {
    nameMain:   'SERR ',           // first part of the name (normal color)
    nameAccent: 'WEAR',           // second part (accent color). Leave '' if you want one color.
    logo:       '',                // logo image, e.g. 'images/logo.png'. Leave '' for text only.
    showNameWithLogo: true,        // true = logo + name, false = logo only
    pageTitle:  'Tees, Jeans, Jackets & Accessories',   // shown in the browser tab
    description:'Modern streetwear: t-shirts, jeans, jackets and accessories.',
    favicon:    '',                // small tab icon, e.g. 'images/favicon.png'
  },

  /* ---------- COLORS ---------- */
  colors: {
    brand:          '#111111',     // logo text, filter buttons, footer background
    accent:         '#e63946',     // highlights, hover, accent part of the name
    background:     '#ffffff',     // page background
    backgroundAlt:  '#f5f5f4',     // alternate sections
    text:           '#1a1a1a',
    textMuted:      '#6b6b6b',

    // Category colors
    tshirts:        '#4f6df5',
    jeans:          '#2b3a67',
    jackets:        '#7a4b2a',
    accessories:    '#c9a227',
  },

  /* ---------- HERO TEXT ---------- */
  hero: {
    eyebrow:  'New Collection',
    title:    'Wear what<br>defines you.',     // <br> = new line
    subtitle: 'T-shirts, jeans, jackets and accessories made for everyday style.',
    button:   'Shop the look',
    tagline:  'Confidence,<br>wrapped in warmth',
  },

  /* ---------- HERO COLOR SHOWCASE (the moving jacket) ----------
     One entry per color. Background colors are bg1 -> bg2.
     fg = text color on top, on = text color inside buttons.
     image: 'images/jacket-orange.png' (transparent PNG) or null for the drawn placeholder. */
  slides: [
    { name: 'Puffer Jacket — Orange', bg1: '#ff7a1a', bg2: '#a84300', fg: '#ffffff', on: '#a84300', jacket: '#ff7a1a', price: '$149', old: '$199', image: null },
    { name: 'Puffer Jacket — Black',  bg1: '#3a3a3a', bg2: '#0e0e0e', fg: '#ffffff', on: '#0e0e0e', jacket: '#2b2b2b', price: '$149', old: '$199', image: null },
    { name: 'Puffer Jacket — White',  bg1: '#e4e7ea', bg2: '#9aa3ab', fg: '#1a1a1a', on: '#ffffff', jacket: '#f6f6f6', price: '$149', old: '$199', image: null },
    { name: 'Puffer Jacket — Red',    bg1: '#d11a2a', bg2: '#5e0009', fg: '#ffffff', on: '#5e0009', jacket: '#e0243a', price: '$149', old: '$199', image: null },
  ],
  slideSeconds: 4.5,               // how long each color stays

  /* ---------- PRODUCTS ----------
     cat must be: tshirts, jeans, jackets or accessories.
     image: 'images/photo.jpg' or '' to show the category color. */
  products: [
    { cat: 'tshirts',     name: 'Classic Tee',    price: '$25', image: '' },
    { cat: 'tshirts',     name: 'Oversized Tee',  price: '$30', image: '' },
    { cat: 'jeans',       name: 'Slim Fit Jeans', price: '$55', image: '' },
    { cat: 'jeans',       name: 'Baggy Jeans',    price: '$60', image: '' },
    { cat: 'jackets',     name: 'Denim Jacket',   price: '$80', image: '' },
    { cat: 'jackets',     name: 'Bomber Jacket',  price: '$95', image: '' },
    { cat: 'accessories', name: 'Leather Belt',   price: '$20', image: '' },
    { cat: 'accessories', name: 'Cap',            price: '$18', image: '' },
  ],

  /* ---------- ABOUT ---------- */
  about: {
    title: 'Our Story',
    text:  'Write a short story about your brand here: who you are, what you believe in, and why your clothes are special.',
  },

  /* ---------- CONTACT & SOCIAL ---------- */
  contact: {
    formspreeId: 'YOUR_FORM_ID',   // from formspree.io (free) so messages reach your email
    email:       'hello@serrwear.com',
    instagram:   'https://instagram.com/serrwear',
    tiktok:      'https://tiktok.com/@serrwear',
  },
};
