// ─────────────────────────────────────────────────────────────
//  PROJECTS — single source of truth for project cards and case studies.
//
//  Content rules:
//  • "challenge" / "solution" are project summaries, NOT client quotes.
//  • "platform" is only filled in where verified. Every site was
//    checked against its public HTML (Shopify CDN / WordPress + WooCommerce assets).
//  • "features" list only what is visible on the live site / screenshot.
//  • No metrics, revenue or testimonials — add real ones only if you have them.
//
//  Images live in client/public/images/projects/  (see README for naming).
// ─────────────────────────────────────────────────────────────

const img = (slug) => ({
  cover: `/images/projects/${slug}-cover.webp`,
  full: `/images/projects/${slug}.webp`,
  gallery: [1, 2, 3].map((n) => `/images/projects/${slug}-${n}.webp`),
});

export const projects = [
  {
    slug: 'autoglow',
    name: 'AutoGlow PK',
    url: 'https://autoglowpk.shop/',
    // NOTE: the original brief described AutoGlow as an automotive accessories store.
    // The live site (and supplied screenshot) is a supplements store priced in AED,
    // so the copy below reflects what visitors will actually see. Edit if needed.
    category: 'Health & Supplements E-commerce',
    markets: ['UAE'],
    color: '#1b2a5e',
    year: null,
    summary:
      'A supplements storefront for protein, amino acids, vitamins, gummies and wellness essentials, curated for the UAE market.',
    overview:
      'AutoGlow is an online store offering protein powders, amino acids, vitamins & minerals, gummies & collagen and performance products from brands such as NP Nutrition, Applied Nutrition and FitGum, with every price shown in AED.',
    challenge:
      'Present a broad, multi-brand supplement catalogue in a way that lets shoppers find the right product quickly, whether they browse by product type or by personal goal.',
    approach:
      'Structure the catalogue around two entry points (product category and fitness goal) and keep the purchase path short with clear pricing and add-to-cart actions directly on product cards.',
    solution:
      'A clean, trustworthy Shopify storefront with category navigation, a best-sellers grid, goal-based shopping, featured product carousels and reassurance blocks covering checkout, pricing and support.',
    features: [
      'Hero slider with lifestyle product imagery',
      'Shop by Category tiles (Protein, Amino Acids, Vitamins, Gummies, Performance)',
      'Best Sellers grid with quick add-to-cart',
      'Shop by Goal: Muscle, Wellness, Recovery, Nutrition',
      'Featured Protein product carousel',
      '“Why shop with us” trust section',
      'Newsletter sign-up and structured footer navigation',
    ],
    platform: ['Shopify'],
    images: img('autoglow'),
  },
  {
    slug: 'rovelinen',
    name: 'RoveLinen',
    url: 'https://rovelinen.com/',
    category: 'Organic Cotton & Lifestyle E-commerce',
    markets: ['UK', 'USA', 'Germany'],
    color: '#c9b49a',
    summary:
      'An organic cotton brand selling garment bags, muslin bags and storage solutions to an international audience.',
    overview:
      'RoveLinen is an e-commerce brand focused on 100% organic cotton bags (garment bags, muslin drawstring bags and storage bags) designed to replace single-use plastic at home and in business.',
    challenge:
      'Present sustainable product collections to international shoppers in a way that feels premium and builds trust, while also supporting businesses who want custom-branded bags.',
    approach:
      'Lead with calm, editorial product photography and surface trust signals early: certifications, organic materials and shipping. Then give separate, clear paths for everyday shoppers and for brands ordering custom bags.',
    solution:
      'A refined, international-ready storefront with collection cards, bestsellers, storytelling blocks, a dedicated certifications section, customer reviews and clear calls to action for custom orders and sizing.',
    features: [
      'Full-width hero slider with editorial photography',
      'Trust bar: organic cotton, GOTS, ISO 9001 and shipping',
      'Collection cards for Garment, Muslin and Storage bags',
      'Bestsellers with sale badges and star ratings',
      'Numbered storytelling blocks (home, brands, sizing)',
      'Certifications section (ISO 9001, GOTS / OEKO-TEX, SA8000)',
      'Customer reviews carousel',
      'Custom-order and size-guide entry points',
      'Live chat and currency / market selector',
    ],
    platform: ['Shopify'],
    images: img('rovelinen'),
  },
  {
    slug: 'naturasak',
    name: 'NaturaSak',
    url: 'https://www.naturasak.com/',
    category: 'Organic Cotton Products',
    markets: ['UK', 'USA', 'Germany'],
    color: '#2f6b66',
    summary:
      'Natural and organic cotton muslin, drawstring, storage and garment bags with custom printing and bulk pricing.',
    overview:
      'NaturaSak makes natural and organic cotton bags (muslin drawstring, storage, garment and mesh bags) for households and businesses, with custom printing, bulk pricing and delivery across the EU, UK and US.',
    challenge:
      'Communicate a wide product range and the customisation options (printing, bulk orders) while keeping the shopping experience simple for both retail and business buyers.',
    approach:
      'Organise products by bag shape and use, explain the custom-print process in clear steps, and pair the shop with a direct enquiry route for bulk and printed orders.',
    solution:
      'A structured e-commerce experience with a USP ticker, product carousels, a "Shop by bag" grid, a step-by-step custom printing flow, a quality and service section, reviews and an enquiry form.',
    features: [
      'Editorial hero with dual calls to action',
      'Scrolling USP ticker (natural cotton, custom printing, bulk pricing, stocked in Germany)',
      'Product carousels with sale pricing',
      '“Shop by bag” grid covering seven bag types',
      'Custom-print process: pick bag → share artwork → proof → delivery',
      '“Quality you can feel” bento-style section',
      'Customer reviews slider',
      'Bulk / custom enquiry form',
    ],
    platform: ['Shopify'],
    images: img('naturasak'),
  },
  {
    slug: 'minimap',
    name: 'Minimap Co',
    url: 'https://minimapco.com/',
    category: 'Fashion & Accessories E-commerce',
    markets: ['Pakistan'],
    color: '#c79a4b',
    summary:
      'An accessories store for vintage watches, rings, necklaces, bracelets, charms and gifting products.',
    overview:
      'Minimap Co is an online accessories store featuring vintage-style watches, Italian bracelets, rings, necklaces, earrings, charms & keychains, gift bouquets and more.',
    challenge:
      'Present a broad, fast-changing collection of fashion accessories in an attractive, organised storefront that still feels boutique.',
    approach:
      'Use a minimal black-and-white frame so product photography carries the brand, break the range into visual category tiles, and add social proof and FAQs to answer common buying questions.',
    solution:
      'A clean boutique storefront with a hero slider, latest arrivals carousel, an image-led category grid, tabbed bestsellers, a customer-review gallery and an on-page FAQ.',
    features: [
      'Hero slider spotlighting vintage watches',
      'Latest arrivals carousel with sale and sold-out states',
      'Image-led grid with 11 product categories',
      'Bestsellers tabbed by Watches, Necklaces and Bracelets',
      'Customer review screenshots gallery',
      'FAQ accordion covering orders and delivery',
      'Footer with policies and newsletter sign-up',
    ],
    platform: ['Shopify'],
    images: img('minimap'),
  },
  {
    slug: 'minabakes',
    name: 'Mina Bakes',
    url: 'https://minabakes.com/',
    category: 'Bakery & Food E-commerce',
    markets: ['Pakistan'],
    color: '#5a3424',
    summary:
      'A home-bakery brand selling sponge cakes, brownies, cookies and cupcakes, plus custom celebration cakes.',
    overview:
      'Mina Bakes is a bakery brand selling signature sponge cakes, brownies, cookies, cupcakes and bite-sized treats, all baked to order, alongside custom cakes for celebrations.',
    challenge:
      'Make bakery products easy to discover and order online, and give customers a clear way to request custom and special-occasion cakes.',
    approach:
      'Build a warm, appetising visual identity, organise treats into intuitive categories, and explain the ordering process step by step so made-to-order baking feels simple.',
    solution:
      'A visually rich bakery storefront with category cards, a filterable product grid, a custom-cake call to action, brand story, a four-step "how ordering works" guide and WhatsApp contact.',
    features: [
      'Seasonal announcement bar and hero slider',
      'Arch-shaped category cards with “coming soon” states',
      'Product grid with category filter tabs',
      '“Create your dream cake” custom-order banner',
      'Brand values and “Our story” sections',
      '“How ordering works” four-step guide',
      'Newsletter and floating WhatsApp button',
    ],
    platform: ['Shopify'],
    images: img('minabakes'),
  },
  {
    slug: 'socialmart',
    name: 'SocialMart',
    url: 'https://socialmart.pk/',
    category: 'Fashion & Lifestyle E-commerce',
    markets: ['Pakistan'],
    color: '#c8102e',
    summary:
      "A women's fashion and lifestyle store for nightwear, lingerie, essentials, modest wear and accessories.",
    overview:
      "SocialMart is an online store for women's nightwear, pajama sets, lingerie, bodyshapers, modest collections, tops, bottoms and accessories, with discreet packaging.",
    challenge:
      'Organise a very wide product range into an accessible shopping experience where customers can quickly find the category they came for.',
    approach:
      'Combine a detailed mega-menu with large, editorial category banners on the homepage, and add value-led entry points (bundles, budget picks) plus shoppable video.',
    solution:
      'A structured storefront with category banners, bestseller rows, value promotions, a "Watch and Buy" video section and a footer with size and shopping information.',
    features: [
      'Discreet-packaging announcement bar',
      'Multi-level navigation for a large catalogue',
      '“Most loved designs” product row',
      'Editorial category banners',
      '“Value bundles” and “Everything under 999” promotions',
      '“Watch and Buy” shoppable video section',
      'Size calculator and policy links in the footer',
    ],
    platform: ['Shopify'],
    images: img('socialmart'),
  },
  {
    slug: 'maison-cottonverse',
    name: 'Maison Cottonverse',
    url: 'https://maisoncottonverse.com/',
    category: 'Fashion & Cultural Streetwear',
    markets: ['UK'],
    color: '#1f4d33',
    summary:
      'A purpose-driven streetwear brand built around culture, identity, unity and meaningful fashion.',
    overview:
      'Maison Cottonverse is cultural streetwear built around identity, unity and purpose, with collections such as New Arrivals, Unity and Shaheen, and a brand mission that goes beyond clothing.',
    challenge:
      'Communicate a brand story and purpose beyond simply selling clothing, without losing the clarity of a shopping experience.',
    approach:
      'Treat the homepage as a brand narrative: lead with cinematic imagery and the mission, explain the purpose, then guide visitors into the collections.',
    solution:
      'A brand-focused digital experience with storytelling sections, purpose and talent initiatives, collection cards, a product grid, a story banner and an Instagram feed, all in a strong visual identity.',
    features: [
      'Cinematic hero with brand manifesto',
      'Brand introduction with key pillars',
      'Purpose sections: giving back and emerging talent',
      'Collection cards: New Arrivals, Unity, Shaheen',
      'Scrolling brand message ticker',
      'Product grid and story banner',
      'Instagram feed and multi-currency footer',
    ],
    platform: ['Shopify'],
    images: img('maison-cottonverse'),
  },
  {
    slug: 'topshops',
    name: 'Top Shops',
    url: 'https://topshops.pk/',
    category: 'Home Storage & Organization E-commerce',
    markets: ['Pakistan'],
    color: '#c8102e',
    summary:
      'A home storage and organization store for storage bags, drawer organizers, travel gear and household essentials.',
    overview:
      'Top Shops sells smart storage solutions for home, travel and everyday life: storage bags, drawer partitions, hanging organizers, shoe storage, jewelry organizers, travel and toiletry bags, laundry care and more, delivered across Pakistan.',
    challenge:
      'Organize a very large catalogue spread across 20+ product categories so shoppers can browse easily and find the right organizer without getting lost.',
    approach:
      'Give every category its own entry point (a multi-row menu, homepage category rows and an icon-based category grid) and put the flat-rate shipping offer up front to reduce hesitation at checkout.',
    solution:
      'A WooCommerce store built with Elementor, featuring a curated-collections hero, a flat-rate shipping banner, category-by-category product rows, a "Popular Product Categories" icon grid and promotional collection banners.',
    features: [
      'Curated-collections hero slider with category cards',
      'Multi-row navigation covering 20+ categories',
      'Flat-rate shipping banner (Rs 200 anywhere in Pakistan)',
      'Category product rows: storage bags, drawer partitions, travel gear and more',
      'Sale badges with original and discounted prices',
      '“Popular Product Categories” icon grid',
      'Promotional banners for shoe storage, picnic and cosmetic pouches',
      'Product search, WhatsApp and social links in the header',
    ],
    platform: ['WordPress', 'WooCommerce', 'Elementor'],
    images: img('topshops'),
  },
  {
    slug: 'anabia-fatima',
    name: 'Anabia Fatima',
    url: 'https://anabiafatima.store/',
    category: "Women's Fashion E-commerce",
    markets: ['Pakistan'],
    color: '#7a1f3d',
    summary:
      "A women's clothing brand offering Dhanak, Khaddar, Linen and Lawn 3-piece collections with an elegant, editorial feel.",
    overview:
      "Anabia Fatima is a women's fashion store offering embroidered and printed suits across Dhanak, Airjet Dhanak, Khaddar, Linen and Lawn 3PC collections, with a focus on elegant design and quality fabrics.",
    challenge:
      'Present seasonal fabric collections in a way that feels premium and editorial, while keeping it easy to shop by fabric type.',
    approach:
      'Lead with large fashion photography and a rich burgundy palette, organize the range by fabric collection, and use storytelling sections to build trust in quality and style.',
    solution:
      'A refined Shopify storefront with a full-width hero, fabric collection cards, a "Just dropped" product row, editorial brand banners, a philosophy section, customer reviews and an Instagram feed.',
    features: [
      'Delivery-charges announcement bar',
      'Full-width fashion hero slider',
      'Collection cards by fabric (Dhanak, Khaddar, Airjet Dhanak, Linen, Lawn 3PC)',
      '“Just dropped” products with sale and sold-out badges',
      '“The art of dressing” editorial banner',
      'Brand philosophy section with image collage',
      'Customer reviews slider',
      'Instagram feed and newsletter sign-up',
    ],
    platform: ['Shopify'],
    images: img('anabia-fatima'),
  },
  {
    slug: 'elara-luxe',
    name: 'Elara Luxe',
    url: 'https://elaraluxe.store/',
    category: 'Jewellery E-commerce',
    markets: ['Pakistan'],
    color: '#4f7a63',
    summary:
      'A jewellery store for elegant, anti-tarnish rings, bracelets, handcuffs, earrings and necklaces.',
    overview:
      'Elara Luxe is a jewellery brand selling elegant stainless-steel, anti-tarnish rings, necklaces, earrings, bracelets and handcuffs, designed to be worn every day.',
    challenge:
      'Showcase small, detailed products attractively and build trust with new customers, while clearly communicating delivery and payment terms.',
    approach:
      'Use warm, close-up product photography with a soft green brand palette, make categories easy to browse visually, and surface payment, delivery and real customer feedback early.',
    solution:
      'A polished Shopify storefront with a hero slider, visual category carousel, best-sellers with discount badges, split promotional banners, a USP ticker, customer-feedback screenshots and an Instagram gallery.',
    features: [
      'Payment-terms announcement bar',
      'Hero slider for featured collections',
      '“Shop by Category” visual carousel',
      'Best Selling products with discount and “New” badges plus wishlist',
      'Split promotional banners for Handcuffs and Rings',
      'Scrolling USP ticker (free delivery over Rs 3000, payment options)',
      '“Happy Customers” feedback screenshot carousel',
      'Instagram gallery and footer contact details',
    ],
    platform: ['Shopify'],
    images: img('elara-luxe'),
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
