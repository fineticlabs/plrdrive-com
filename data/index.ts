// Static data and mock data barrel export
// This is where you can store:
// - Mock products for development
// - Static page content
// - Configuration data

export const MOCK_PRODUCTS = [
  {
    id: "1",
    slug: "social-media-content-bundle",
    title: "Social Media Content Bundle",
    description:
      "50+ ready-to-use posts, templates, and graphics for Instagram, Facebook, and LinkedIn.",
    price: 27,
    category: { id: "1", slug: "marketing", name: "Marketing", productCount: 45 },
    format: ["PDF", "DOCX"],
    tags: ["social media", "templates", "marketing"],
    isNew: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    slug: "business-plan-templates",
    title: "Business Plan Templates",
    description:
      "Professional templates with financial projections, market analysis, and executive summaries.",
    price: 47,
    category: { id: "2", slug: "business", name: "Business", productCount: 45 },
    format: ["XLSX", "PDF"],
    tags: ["business", "templates", "planning"],
    isBestseller: true,
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "3",
    slug: "fitness-guide-collection",
    title: "Fitness Guide Collection",
    description:
      "Complete workout plans, nutrition guides, and meal prep templates for your audience.",
    price: 37,
    category: { id: "3", slug: "health", name: "Health", productCount: 32 },
    format: ["PDF", "MP4"],
    tags: ["fitness", "health", "workout"],
    isFeatured: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export const MOCK_TESTIMONIALS = [
  {
    id: "1",
    quote:
      "The quality of these PLR products is outstanding. I've been able to launch my info product business in weeks instead of months. The templates are professional and easy to customize.",
    author: "Sarah Johnson",
    role: "Digital Entrepreneur",
    rating: 5,
  },
  {
    id: "2",
    quote:
      "Finally found a PLR source I can trust. The products are high quality and actually usable without major rewrites.",
    author: "Michael Chen",
    role: "Online Coach",
    rating: 5,
  },
];
