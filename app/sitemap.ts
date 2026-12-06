import type { MetadataRoute } from "next";
import { productDetails } from "@/lib/products";
import { serviceDetails } from "@/lib/services";
import { aiSolutionsCatalog, iotSolutionsCatalog } from "@/lib/content/ai-iot-catalog";
import { blogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/career`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/services`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/products`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/ai`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/iot`, changeFrequency: "monthly", priority: 0.9 },
    ...productDetails.map(product => ({ url: `${siteUrl}/products/${product.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...serviceDetails.map(service => ({ url: `${siteUrl}/services/${service.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...Object.keys(aiSolutionsCatalog).map(slug => ({ url: `${siteUrl}/ai/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...Object.keys(iotSolutionsCatalog).map(slug => ({ url: `${siteUrl}/iot/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${siteUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...blogPosts.map(post => ({ url: `${siteUrl}/blog/${post.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${siteUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/contact-sales`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
