// ─────────────────────────────────────────────────────────────
//  SITE CONFIG — edit your personal / brand details here.
//  Everything in the UI reads from this file.
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  // Brand
  brandName: 'Pressora',
  // TODO: add your real name (e.g. "Jane Doe"). While empty, the brand name is shown instead.
  ownerName: '',
  ownerRole: 'Web Developer & E-commerce Specialist',
  tagline: "I don't just build websites. I solve business problems through technology, design, and digital growth.",
  logo: '/images/brand/logo.png',
  logoSmall: '/images/brand/logo-sm.webp',

  // About — profile image. Set to null to show the placeholder,
  // or e.g. '/images/profile.webp' after adding your photo to client/public/images/.
  profileImage: null,

  // Contact
  // WhatsApp number in international format, digits only (no +, spaces or leading 0).
  whatsappNumber: '923286809179',
  whatsappDisplay: '+92 328 6809179',
  // TODO: add your email (leave empty string to hide it).
  email: '',

  // Social links — leave empty to hide.
  socials: {
    linkedin: '',
    instagram: '',
    github: '',
  },

  // SEO — set siteUrl to your production domain (used for canonical URL, OG tags and sitemap).
  siteUrl: 'https://pressora-portfolio.onrender.com',
  seo: {
    title: 'Pressora — Shopify, WordPress & MERN Developer | E-commerce & Meta Ads',
    description:
      'Pressora builds high-performing Shopify stores, WordPress websites and custom MERN applications, plus Meta Ads and ad creatives for businesses in the UK, USA, Germany, Pakistan and beyond.',
  },

  // Markets served (used in copy)
  markets: ['United Kingdom', 'United States', 'Germany', 'Pakistan'],

  availableForWork: true,
};

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Process', id: 'process' },
  { label: 'Contact', id: 'contact' },
];
