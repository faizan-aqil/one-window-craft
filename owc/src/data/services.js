import {
  FaAmazon, FaEbay, FaEtsy, FaTiktok, FaStore, FaShieldAlt, FaChartLine, FaShoppingCart,
} from 'react-icons/fa'

// NOTE: copy below is placeholder text — replace with client's final wording.
export const services = [
  {
    slug: 'amazon-automation',
    group: 'Marketplace Automation',
    title: 'Amazon Automation',
    icon: FaAmazon,
    short: 'Listings, inventory, repricing and order workflows that run without daily manual work.',
    description:
      'We set up and automate your Amazon seller operations so your team spends time on growth, not spreadsheets. From listing uploads to repricing rules and customer message handling, every repeatable task gets a workflow.',
    features: [
      'Bulk listing creation and updates',
      'Inventory and stock-level syncing',
      'Dynamic repricing rules',
      'Order, shipping and returns workflows',
      'Performance reporting dashboards',
    ],
  },
  {
    slug: 'walmart-automation',
    group: 'Marketplace Automation',
    title: 'Walmart Automation',
    icon: FaShoppingCart,
    short: 'Walmart Marketplace catalog, pricing and fulfilment handled by smart workflows.',
    description:
      'Walmart Marketplace rewards sellers who keep catalog data clean and orders on time. We automate item setup, price and inventory feeds, and order handling to protect your seller metrics.',
    features: [
      'Item setup and catalog feeds',
      'Price and inventory synchronisation',
      'Order acknowledgement and tracking updates',
      'Seller performance monitoring',
      'Multi-channel stock control',
    ],
  },
  {
    slug: 'ebay-automation',
    group: 'Marketplace Automation',
    title: 'eBay Automation',
    icon: FaEbay,
    short: 'Faster listing, smarter pricing and automated order management on eBay.',
    description:
      'Our eBay automation covers listing templates, bulk edits, offers and order processing so your store stays active and competitive around the clock.',
    features: [
      'Bulk listing and template management',
      'Automated offers and repricing',
      'Order and shipping workflows',
      'Feedback and message automation',
      'Sales and margin reporting',
    ],
  },
  {
    slug: 'etsy-automation',
    group: 'Marketplace Automation',
    title: 'Etsy Automation',
    icon: FaEtsy,
    short: 'Keep your Etsy shop optimised, stocked and shipping with less manual effort.',
    description:
      'We help Etsy sellers streamline listing creation, tags and titles, inventory and fulfilment so the shop can scale without losing its handmade quality.',
    features: [
      'Listing creation and optimisation',
      'Tag, title and variation management',
      'Order and shipping automation',
      'Customer message templates',
      'Shop analytics and reporting',
    ],
  },
  {
    slug: 'tiktok-shop-automation',
    group: 'Marketplace Automation',
    title: 'TikTok Shop Automation',
    icon: FaTiktok,
    short: 'Product feeds, orders and creator-driven sales managed in one connected flow.',
    description:
      'TikTok Shop moves fast. We connect your catalog, inventory and orders so campaigns and viral moments never run into stock or fulfilment problems.',
    features: [
      'Product catalog setup and syncing',
      'Inventory and order automation',
      'Promotion and campaign tracking',
      'Shop health monitoring',
      'Unified sales reporting',
    ],
  },
  {
    slug: 'store-creation',
    group: 'Store Setup',
    title: 'Store Creation for All Platforms',
    icon: FaStore,
    short: 'Complete store setup on Amazon, Walmart, eBay, Etsy and TikTok Shop.',
    description:
      'We build your marketplace presence from scratch: account registration guidance, brand and store setup, policies, categories, and your first optimised listings, all done to platform requirements.',
    features: [
      'Seller account setup and verification support',
      'Store branding and storefront design',
      'Policy, shipping and returns configuration',
      'Category approvals and first listings',
      'Launch checklist and handover',
    ],
  },
  {
    slug: 'account-reinstatement',
    group: 'Account Recovery',
    title: 'Account Reinstatement Service',
    icon: FaShieldAlt,
    short: 'Suspended account? We prepare and submit a clear plan of action to get you back.',
    description:
      'A suspension can stop your income overnight. We review the notice, find the root cause, and prepare a professional appeal and plan of action tailored to each platform’s requirements.',
    features: [
      'Suspension notice and account health review',
      'Root-cause analysis',
      'Plan of action and appeal writing',
      'Follow-up with the platform',
      'Prevention checklist after reinstatement',
    ],
  },
  {
    slug: 'brand-scaling',
    group: 'Brand Scaling',
    title: 'Brand Scaling Services',
    icon: FaChartLine,
    short: 'Turn your store into a recognised brand with positioning, creative, ads and multichannel growth.',
    description:
      'We take a store that is already selling and build it into a brand customers remember. Brand positioning, premium listing and store creative, advertising and multichannel expansion are planned and run together, with clear monthly reporting.',
    features: [
      'Brand strategy and positioning',
      'Brand store, A+ content and creative',
      'Paid advertising management',
      'Multichannel expansion',
      'Monthly growth reports',
    ],
  },
]

export const marketplaces = ['Amazon', 'Walmart', 'eBay', 'Etsy', 'TikTok Shop']

export const getService = (slug) => services.find((s) => s.slug === slug)
