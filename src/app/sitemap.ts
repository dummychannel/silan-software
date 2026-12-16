import type { MetadataRoute } from "next";
import { DSA_LESSONS } from "@/data/dsa-lessons";

export const dynamic = "force-static";

const BASE_URL = "https://www.silansoftware.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const dsaRoutes = DSA_LESSONS.map((lesson) => ({
    path: `/academy/${lesson.slug}`,
    priority: 0.75,
    changeFrequency: "monthly" as const,
  }));

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/products/hospital-management", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/products/asset-management", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/products/attendance-management", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/solutions", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/services/agentic-ai-automation", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services/web-application-development", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/mobile-application-development", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services/enterprise-application-development", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/careers", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/internship", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/academy", priority: 0.8, changeFrequency: "weekly" as const },
    ...dsaRoutes,
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
