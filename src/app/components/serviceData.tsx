export type ServiceItem = {
  /** Used in links to this service: /#service-<slug> opens the landing page's
   *  services section with this tab selected. */
  slug: string;
  title: string;
  shortTitle: string;
  /** The card title in the navbar's Services menu — short enough to sit on
   *  a narrow card beside its arrow. */
  menuTitle: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  /** Transparent 3D illustration for this service's card on the Services
   *  page, drawn straight onto the card's gradient. */
  cardImage: string;
  /** This service's own page. Links to the service go here; a service
   *  without one would open its tab on the landing page instead. */
  page?: string;
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-design",
    page: "/services/web-design",
    cardImage: "/services/website_service.png",
    title: "Web Design & Development",
    shortTitle: "Web Design & Development",
    menuTitle: "Web Design",
    description:
      "Fast, scalable, beautifully engineered websites built to convert and built to last.",
    tags: ["Next.js & React", "Headless CMS", "Enterprise Performance", "Tailored Architecture"],
    image: "/services-landing-page/web-design.jpg",
    imageAlt: "Modern website design on a laptop screen",
    imageFit: "contain",
  },
  {
    slug: "mobile-apps",
    page: "/services/mobile-apps",
    cardImage: "/services/mobile_service.png",
    title: "Mobile App Development",
    shortTitle: "Mobile App Development",
    menuTitle: "Mobile Apps",
    description:
      "Native and cross-platform apps engineered for performance and a delightful experience.",
    tags: ["iOS & Android Native", "React Native & Flutter", "Offline Architecture", "Biometric Security"],
    image: "/services-landing-page/mobile-dev.jpg",
    imageAlt: "Mobile app development on smartphone screens",
    imageFit: "contain",
  },
  {
    slug: "ecommerce",
    page: "/services/ecommerce",
    cardImage: "/services/ecommerce_service_clean.png",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    menuTitle: "E‑commerce",
    description:
      "Custom storefronts on Shopify, WooCommerce, and headless stacks that sell around the clock.",
    tags: ["Headless Commerce", "Custom Checkout Flows", "Payment Integration", "Inventory Sync"],
    image: "/services-landing-page/firefly-ecommerce.png",
    imageAlt: "E-commerce online shopping interface",
    imageFit: "contain",
  },
  {
    slug: "branding",
    page: "/services/branding",
    cardImage: "/services/branding_service.png",
    title: "Branding",
    shortTitle: "Branding",
    menuTitle: "Branding",
    description:
      "Identity systems, logos, and visual languages that make businesses instantly recognizable.",
    tags: ["Visual Identity Systems", "Logo & Wordmark Design", "Brand Guidelines", "Motion Branding"],
    image: "/services-landing-page/branding-service.png",
    imageAlt: "Brand identity design materials and logo",
    imageFit: "contain",
  },
  {
    slug: "seo",
    page: "/services/seo",
    cardImage: "/services/seo-service.png",
    title: "SEO, AEO & GEO",
    shortTitle: "SEO, AEO & GEO",
    menuTitle: "SEO, AEO & GEO",
    description:
      "SEO, AEO and GEO strategies that get you found in search and in AI answers — and keep you found.",
    tags: ["Technical SEO Audits", "Answer Engine Optimization", "Generative Engine Optimization", "Content Strategy"],
    image: "/services-landing-page/seo-aeo-geo.png",
    imageAlt: "Wooden blocks spelling SEO under a magnifying glass, with blocks for AEO, GEO, ranking, traffic, content and analysis",
    imageFit: "contain",
  },
  {
    slug: "social-media",
    page: "/services/social-media",
    cardImage: "/services/social_service_clean.png",
    title: "Social Media Management",
    shortTitle: "Social Media",
    menuTitle: "Social Media",
    description:
      "Content, community, and campaigns that turn followers into customers.",
    tags: ["Content Calendars", "Multi-Platform Scheduling", "Community Management", "Performance Analytics"],
    image: "/services-landing-page/social-service.png",
    imageAlt: "Social media management on multiple platforms",
    imageFit: "contain",
  },
];
