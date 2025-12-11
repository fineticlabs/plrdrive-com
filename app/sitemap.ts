import { MetadataRoute } from "next";

const BASE_URL = "https://plrdrive.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  // Only include pages that actually exist
  // Add more URLs here as you create new pages
  const pages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1,
    },
    // Uncomment as you create these pages:
    // { url: `${BASE_URL}/products`, lastModified: currentDate, changeFrequency: "daily", priority: 0.9 },
    // { url: `${BASE_URL}/categories`, lastModified: currentDate, changeFrequency: "weekly", priority: 0.8 },
    // { url: `${BASE_URL}/about`, lastModified: currentDate, changeFrequency: "monthly", priority: 0.6 },
    // { url: `${BASE_URL}/blog`, lastModified: currentDate, changeFrequency: "daily", priority: 0.7 },
    // { url: `${BASE_URL}/contact`, lastModified: currentDate, changeFrequency: "monthly", priority: 0.5 },
    // { url: `${BASE_URL}/faq`, lastModified: currentDate, changeFrequency: "monthly", priority: 0.5 },
    // { url: `${BASE_URL}/privacy`, lastModified: currentDate, changeFrequency: "yearly", priority: 0.3 },
    // { url: `${BASE_URL}/terms`, lastModified: currentDate, changeFrequency: "yearly", priority: 0.3 },
  ];

  return pages;
}
