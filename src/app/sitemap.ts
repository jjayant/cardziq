import { getAllDetailSlugs } from "@/data/card-details";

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

  return [...staticPages, ...cardPages];
}
