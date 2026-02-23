import { getAllDetailSlugs } from "@/data/card-details";

const CATEGORY_SLUGS = ["online-shopping", "food-delivery", "groceries", "fuel", "utility-bills", "upi-payments"];

export default function sitemap() {
  const baseUrl = "https://cardziq.vercel.app";
  const cardSlugs = getAllDetailSlugs();

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1.0 },
  ];

  const cardPages = cardSlugs.map((slug) => ({
    url: `${baseUrl}/cards/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryPages = CATEGORY_SLUGS.map((slug) => ({
    url: `${baseUrl}/best/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...categoryPages, ...cardPages];
}
