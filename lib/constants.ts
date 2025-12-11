// Site configuration
export const SITE_CONFIG = {
  name: "PLR Drive",
  tagline: "Quality Content Rights, Zero Hassle",
  description:
    "Premium PLR content for modern entrepreneurs. Ready-to-rebrand digital products that save you time.",
  url: "https://plrdrive.com",
  email: "support@plrdrive.com",
  social: {
    twitter: "https://twitter.com/plrdrive",
    facebook: "https://facebook.com/plrdrive",
    instagram: "https://instagram.com/plrdrive",
  },
} as const;

// Product categories
export const CATEGORIES = [
  { slug: "business", name: "Business", icon: "💼" },
  { slug: "health", name: "Health & Fitness", icon: "💪" },
  { slug: "self-development", name: "Self Development", icon: "🧠" },
  { slug: "finance", name: "Finance", icon: "💵" },
  { slug: "marketing", name: "Marketing", icon: "📈" },
  { slug: "technology", name: "Technology", icon: "💻" },
  { slug: "relationships", name: "Relationships", icon: "❤️" },
  { slug: "productivity", name: "Productivity", icon: "⚡" },
] as const;

// File formats
export const FILE_FORMATS = [
  "PDF",
  "DOCX",
  "XLSX",
  "PPTX",
  "ZIP",
  "MP4",
  "MP3",
  "PNG",
  "PSD",
  "AI",
] as const;

// Navigation links
export const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/categories", label: "Categories" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;

export const FOOTER_LINKS = {
  quickLinks: [
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About Us" },
  ],
  support: [
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
    { href: "/licensing", label: "Licensing" },
    { href: "/refunds", label: "Refunds" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
} as const;

// Pricing
export const CURRENCY = "USD";
export const CURRENCY_SYMBOL = "$";

// Pagination
export const DEFAULT_PAGE_SIZE = 12;
export const PAGE_SIZE_OPTIONS = [12, 24, 48] as const;

// Image placeholders
export const PLACEHOLDER_IMAGE = "/images/placeholder-product.png";
export const PLACEHOLDER_AVATAR = "/images/placeholder-avatar.png";

// Feature highlights for homepage
export const FEATURES = [
  {
    icon: "⚡",
    title: "Instant Access",
    description:
      "Download your PLR products immediately after purchase. No waiting, no delays.",
  },
  {
    icon: "✏️",
    title: "Fully Editable",
    description:
      "Modify, rebrand, and customize all content to perfectly match your brand.",
  },
  {
    icon: "💰",
    title: "Resell Rights",
    description:
      "Full PLR rights included. Sell as your own and keep 100% of the profit.",
  },
] as const;

// Trust badges
export const TRUST_BADGES = [
  "Instant Download",
  "Full PLR Rights",
  "30-Day Guarantee",
] as const;
