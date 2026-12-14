// Services shown in the Services section and the contact form dropdown.
// `icon` is a lucide-react icon name (see src/components/Icon.jsx for the map).

export const services = [
  {
    id: 'shopify',
    number: '01',
    title: 'Shopify Development',
    icon: 'ShoppingBag',
    description:
      'Professional Shopify stores designed to create seamless shopping experiences and support business growth.',
    items: [
      'Shopify Store Setup',
      'Custom Shopify Theme Development',
      'Theme Customization',
      'Product & Collection Setup',
      'Shopify App Integration',
      'Store Redesign',
      'Conversion Optimization',
      'Shopify Store Management',
    ],
  },
  {
    id: 'wordpress',
    number: '02',
    title: 'WordPress Development',
    icon: 'LayoutTemplate',
    description:
      'Modern WordPress websites that combine professional design, performance, and flexibility.',
    items: [
      'Business Websites',
      'WordPress Customization',
      'Elementor Development',
      'WooCommerce Stores',
      'Landing Pages',
      'Plugin Integration',
      'Website Redesign',
      'Speed Optimization',
    ],
  },
  {
    id: 'mern',
    number: '03',
    title: 'Custom MERN Development',
    icon: 'CodeXml',
    description: 'Custom web applications built around your business requirements.',
    items: [
      'React.js Applications',
      'Node.js Development',
      'Express.js APIs',
      'MongoDB Integration',
      'Custom Dashboards',
      'Admin Panels',
      'Business Web Applications',
    ],
  },
  {
    id: 'meta-ads',
    number: '04',
    title: 'Meta Ads Management',
    icon: 'Megaphone',
    description:
      'Strategic Facebook and Instagram advertising designed to reach the right audience and generate business opportunities.',
    items: [
      'Meta Ads Campaign Setup',
      'Audience Research',
      'Campaign Management',
      'Retargeting',
      'Pixel and Conversion Tracking',
      'Campaign Optimization',
      'Performance Monitoring',
    ],
  },
  {
    id: 'static-creatives',
    number: '05',
    title: 'Static Ad Creatives',
    icon: 'Image',
    description:
      'Professional advertising graphics that communicate your offer and capture attention.',
    items: [
      'Facebook Ad Designs',
      'Instagram Ad Creatives',
      'Promotional Banners',
      'Product Advertisements',
      'Social Media Graphics',
      'Campaign Creative Design',
    ],
  },
  {
    id: 'video-creatives',
    number: '06',
    title: 'Video Ad Creatives',
    icon: 'Clapperboard',
    description:
      'Engaging video advertisements and short-form content for modern digital campaigns.',
    items: [
      'Product Video Ads',
      'Social Media Reels',
      'Promotional Videos',
      'Short-Form Video Editing',
      'Advertising Video Creatives',
    ],
  },
];

// Extra options for the contact form "Service required" dropdown.
export const serviceOptions = [
  ...services.map((s) => s.title),
  'Website UI/UX Design',
  'Website Optimization',
  'Something else',
];
