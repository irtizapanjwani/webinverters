import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/site";
import { SERVICE_PAGES } from "./components/servicePages";
import { PROJECTS } from "./portfolio/portfolioData";

/** /sitemap.xml — every public page. The ad landing page
 *  (/web-design-and-development/) is left out on purpose: it is for paid
 *  traffic and would compete with the Services pages in search. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;
  const lastModified = new Date();

  type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];
  const pages: { path: string; priority: number; changeFrequency: Freq }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/services/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/pricing/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/portfolio/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about/", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact/", priority: 0.7, changeFrequency: "yearly" },
    { path: "/privacy-policy/", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms-and-conditions/", priority: 0.2, changeFrequency: "yearly" },
    { path: "/refund-policy/", priority: 0.2, changeFrequency: "yearly" },
  ];
  const main = pages.map(({ path, ...rest }) => ({ url: url(path), lastModified, ...rest }));

  const services = SERVICE_PAGES.map((p) => ({
    url: url(`/services/${p.slug}/`),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projects = PROJECTS.map((p) => ({
    url: url(`/portfolio/${p.slug}/`),
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...main, ...services, ...projects];
}
