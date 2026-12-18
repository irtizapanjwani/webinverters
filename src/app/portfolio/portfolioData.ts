/** Portfolio projects: client work with a live site. Each project has a
 *  real screenshot of its whole homepage in /public/portfolio, taken in a
 *  browser with nothing drawn on top, about 1300 to 1385px wide, and `cover`, the same
 *  screenshot cut at the bottom of the site's hero section. Cards show the
 *  cover and scroll through the whole page on hover; the case study page
 *  scrolls through it on its own. `builtWith` is what the live site serves (checked from its
 *  pages: /_next/ assets and Next.js meta tags, wp-content paths and the
 *  Elementor generator tag, Shopify meta tags and cdn.shopify.com). */

export type Category = "WEB APP" | "WEBSITE";

export type Shot = { src: string; w: number; h: number };

/** The hero section alone. `x` is where to anchor it (object-position, %)
 *  when a card is narrower than the hero, so the headline stays in view. */
export type Cover = Shot & { x?: number };

export type Project = {
  slug: string;
  title: string;
  category: Category;
  tag: string;
  tagline: string;
  summary: string;
  /** The whole homepage, top to bottom, about 1300 to 1385px wide. */
  screenshot: Shot;
  /** The hero section only, cut from `screenshot` (card covers). */
  cover: Cover;
  theme: { from: string; to: string; accent: string; glow: string };
  client: { about: string; industry: string; location: string; url: string };
  services: string[];
  /** The platform the live site runs on, shown as Stack on the case study. */
  builtWith: string;
  stack: string[];
  challenges: { title: string; body: string }[];
  features: { title: string; body: string }[];
  delivered: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "bwaraat-academy-lms",
    title: "Bwaraat Academy",
    category: "WEB APP",
    tag: "Healthcare Training · LMS",
    tagline: "Building healthcare careers from entry level to clinical leadership.",
    summary:
      "A learning platform and website for a UK healthcare training academy, with separate journeys for individual learners, employers and trainers, and a learning system behind it that we carried from partly built to launch.",
    screenshot: { src: "/portfolio/bwaraat-full.webp", w: 1385, h: 4837 },
    cover: { src: "/portfolio/bwaraat-cover.webp", w: 1385, h: 964 },
    theme: { from: "#1f2a12", to: "#4d5d2a", accent: "#e0b84f", glow: "#8a9a4a" },
    client: {
      about:
        "Bwaraat Academy trains people for UK healthcare and care roles, from new starters to clinical leaders. Learners, employers training their teams, and trainers and assessors all use the same platform.",
      industry: "Healthcare Education",
      location: "United Kingdom",
      url: "https://www.bwaraatacademy.co.uk",
    },
    services: ["LMS development", "Website", "Feature development", "Bug fixing & QA", "Deployment"],
    builtWith: "Next.js",
    stack: ["Next.js", "React", "MongoDB", "Vercel"],
    challenges: [
      {
        title: "Picking up someone else's code",
        body: "Most of the platform had been written by a previous developer. We audited the codebase first, so new work built on what was there instead of fighting it.",
      },
      {
        title: "Fixing what blocked students",
        body: "Two bugs were getting in the way of the learning flow. They were traced to the root cause and fixed, not patched over.",
      },
      {
        title: "Shipping a full scope on a deadline",
        body: "The client's scope document listed new features with a fixed delivery date. Work was split into small, testable pieces so progress was visible every day.",
      },
    ],
    features: [
      { title: "Three clear journeys", body: "Separate paths for individual learners, employers and trainers or assessors." },
      { title: "Learner dashboard", body: "Every learner sees their courses, progress and next steps in one place." },
      { title: "Lesson player", body: "Distraction-free lesson pages that work on any screen size." },
      { title: "Admin control", body: "The academy team manages courses and students without touching code." },
    ],
    delivered: [
      "Bug fixes in the core learning flow",
      "New features from the client's scope",
      "Deployment on the client's own accounts",
      "Short progress notes the team could share",
    ],
  },
  {
    slug: "vekat-group",
    title: "VEKAT Group",
    category: "WEBSITE",
    tag: "Corporate · Multi-Sector",
    tagline: "One clear home for a company working across eight industries.",
    summary:
      "A corporate website for an Abuja-based group spanning trade, real estate, healthcare, agriculture, telecoms and consultancy, with a member registration flow for its Home Bridge Cooperative.",
    screenshot: { src: "/portfolio/vekat-full.webp", w: 1385, h: 5201 },
    cover: { src: "/portfolio/vekat-cover.webp", w: 1385, h: 866 },
    theme: { from: "#0b2a1c", to: "#1d5a3a", accent: "#e3a93a", glow: "#2f7a50" },
    client: {
      about:
        "VEKAT Nig Ltd is a private company in Abuja, Nigeria, running a diversified group of businesses and acting as the umbrella company for the Home Bridge Cooperative.",
      industry: "Corporate / Conglomerate",
      location: "Abuja, Nigeria",
      url: "https://www.vekat.org",
    },
    services: ["Website design", "Web development", "Registration flow", "Launch & handover"],
    builtWith: "Next.js",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    challenges: [
      {
        title: "Eight businesses, one story",
        body: "Visitors had to understand a group with eight divisions in seconds. We organised it into clear business areas with a short summary for each.",
      },
      {
        title: "Earning trust online",
        body: "Partners and government bodies look for proof of legitimacy. Company registration details and contact information are easy to find on every page.",
      },
      {
        title: "Turning interest into members",
        body: "The cooperative needed sign-ups, not just page views, so registration is a guided, multi-step form instead of a long single page.",
      },
    ],
    features: [
      { title: "Business areas", body: "Eight divisions presented as clear, scannable sections." },
      { title: "Featured cooperative", body: "A dedicated section for Home Bridge with membership details and cohort locations." },
      { title: "Multi-step registration", body: "Membership type, cohort, interests and referral source, followed by a payment step." },
      { title: "Always-on contact", body: "A persistent registration link plus direct email and phone links." },
    ],
    delivered: [
      "Full corporate website",
      "Member registration with payment step",
      "Codebase and hosting handed to the client",
      "Live on vekat.org",
    ],
  },
  {
    slug: "home-bridge-cooperative",
    title: "Home Bridge Cooperative",
    category: "WEB APP",
    tag: "Cooperative · Fintech",
    tagline: "Helping the diaspora and people at home save, invest and build together.",
    summary:
      "A member platform for a diaspora–local development cooperative, making membership, cohorts and contributions simple to follow from anywhere in the world.",
    screenshot: { src: "/portfolio/homebridge-full-v2.webp", w: 1385, h: 8128 },
    cover: { src: "/portfolio/homebridge-cover.webp", w: 1385, h: 1075 },
    theme: { from: "#2a2410", to: "#7a6a2e", accent: "#f3e3b0", glow: "#c9a94a" },
    client: {
      about:
        "Home Bridge is a development cooperative under VEKAT that connects Nigerians and Africans abroad with people in Nigeria, so members can pool savings and invest in building projects together, organised in cohorts such as Abuja FCT and Edo State.",
      industry: "Cooperative / Finance",
      location: "Nigeria & diaspora",
      url: "https://www.homebridgecooperative.org",
    },
    services: ["Product design", "Web platform", "Mobile-first UX", "Registration flow"],
    builtWith: "Next.js",
    stack: ["Next.js", "React", "TypeScript"],
    challenges: [
      {
        title: "Members on different continents",
        body: "Members live in different countries and time zones, so everything had to work on a phone, on any connection.",
      },
      {
        title: "Money needs trust",
        body: "Contributions and membership status are shown plainly, with no jargon, so members always know where they stand.",
      },
      {
        title: "Cohorts, not one big group",
        body: "Members join location-based cohorts. The app keeps each member focused on their own cohort and progress.",
      },
    ],
    features: [
      { title: "Guided onboarding", body: "Choose a membership type and cohort in a few simple steps." },
      { title: "Member dashboard", body: "Membership status and contributions at a glance." },
      { title: "Cohort view", body: "Each cohort's location and details in one place." },
      { title: "Mobile-first", body: "Designed for the phone first, because most members join from one." },
    ],
    delivered: [
      "Live member website",
      "Step-by-step registration",
      "Membership and cohort flows",
      "Consistent look with the VEKAT brand family",
    ],
  },
  {
    slug: "jrapha-care-pharmacy",
    title: "Jrapha Care",
    category: "WEB APP",
    tag: "Healthcare · E-Commerce",
    tagline: "A UK online pharmacy where booking, prescriptions and shopping live together.",
    summary:
      "A healthcare platform for a GPhC-registered UK pharmacy: online consultations, real-time appointment booking, repeat prescriptions and a pharmacy shop with secure payments, moved onto the client's own hosting.",
    screenshot: { src: "/portfolio/jrapha-full.webp", w: 1385, h: 9360 },
    cover: { src: "/portfolio/jrapha-cover.webp", w: 1385, h: 881 },
    theme: { from: "#0a3a2b", to: "#178a5f", accent: "#7fe3b5", glow: "#22b07a" },
    client: {
      about:
        "Jrapha Care (Jrapha Pharmacy Ltd) is an online pharmacy and private healthcare provider based in Raunds, Northamptonshire, serving patients across the UK.",
      industry: "Healthcare / Pharmacy",
      location: "Raunds, United Kingdom",
      url: "https://jraphapharmacy.co.uk",
    },
    services: ["Web platform", "Booking & payments", "Hosting migration", "Ongoing support"],
    builtWith: "Next.js",
    stack: ["Next.js", "React", "Tailwind CSS", "Stripe", "Cloudinary", "Vercel"],
    challenges: [
      {
        title: "Many services, one front door",
        body: "GP consultations, travel clinic, weight management, prescriptions and a shop all needed to feel like one simple place, not six separate tools.",
      },
      {
        title: "Healthcare-grade trust",
        body: "Patients need to see registration details, real pharmacists and secure payments before they book or buy.",
      },
      {
        title: "Owning the platform",
        body: "The live site sat on a previous developer's hosting account. It was moved to the client's own account without downtime for patients.",
      },
    ],
    features: [
      { title: "Real-time booking", body: "Patients pick a service and a time slot and book instantly." },
      { title: "Pharmacy shop", body: "Health products with secure Stripe checkout and tracked UK delivery." },
      { title: "Repeat prescriptions", body: "Reorder regular medication online in a few taps." },
      { title: "Health Hub", body: "A family account for appointments, prescriptions and records." },
    ],
    delivered: [
      "Booking, consultations and shop in one platform",
      "Secure online payments",
      "Migration to the client's own hosting",
      "Live on jraphapharmacy.co.uk",
    ],
  },
  {
    slug: "smarty-parrot",
    title: "Smarty Parrot",
    category: "WEBSITE",
    tag: "E-commerce · Toys",
    tagline: "A toy shop that helps parents find the right toy for their child's age.",
    summary:
      "An online toy store for families in Lebanon, with shopping by age, educational boxes, bundles and an \"Ask Smarty\" quiz that suggests toys.",
    screenshot: { src: "/portfolio/smartyparrot-full.webp", w: 1309, h: 3931 },
    cover: { src: "/portfolio/smartyparrot-cover.webp", w: 1309, h: 798, x: 10 },
    theme: { from: "#0b5f5a", to: "#0f8c83", accent: "#f6784f", glow: "#14b0a4" },
    client: {
      about:
        "Smarty Parrot is an online toy shop that sells smart and educational toys for curious kids, with delivery across Lebanon.",
      industry: "Retail / Toys",
      location: "Lebanon",
      url: "https://smartyparrot.com/",
    },
    services: ["Website design", "Online store", "Product catalogue", "Launch"],
    builtWith: "WordPress, WooCommerce, Elementor",
    stack: ["WordPress", "WooCommerce", "Elementor"],
    challenges: [
      {
        title: "Choosing a toy by age",
        body: "Parents shop with a child's age in mind, so the store lets them browse by age from the main menu and the homepage.",
      },
      {
        title: "Help for undecided shoppers",
        body: "The \"Ask Smarty\" toy finder asks a few questions and points parents to toys that fit.",
      },
      {
        title: "Gifts and bundles",
        body: "Educational boxes and bundles sit next to single toys, so a complete gift is a few clicks away.",
      },
    ],
    features: [
      { title: "Shop by age", body: "Collections grouped by the child's age." },
      { title: "Ask Smarty", body: "A short quiz that suggests toys." },
      { title: "New arrivals and best sellers", body: "Homepage rows that keep the range fresh." },
      { title: "Delivery across Lebanon", body: "Shown in the top bar on every page." },
    ],
    delivered: ["Online toy store", "Toy finder quiz", "Age-based collections", "Live on smartyparrot.com"],
  },
  {
    slug: "amplify-total-experience",
    title: "Amplify Total Experience",
    category: "WEBSITE",
    tag: "B2B · AI & Contact Centers",
    tagline: "A clear story for agentic AI and contact-center solutions.",
    summary:
      "A company website for Amplify Total Experience, which builds agentic AI and contact-center solutions on AWS (Amazon Connect) and Zoom, with results, a customer case study and partner credentials.",
    screenshot: { src: "/portfolio/amplify-full.webp", w: 1385, h: 6311 },
    cover: { src: "/portfolio/amplify-cover.webp", w: 1385, h: 779, x: 15 },
    theme: { from: "#14161c", to: "#2b2f38", accent: "#f7941d", glow: "#5a4a3a" },
    client: {
      about:
        "Amplify Total Experience builds agentic AI and contact-center solutions for businesses on AWS and Zoom.",
      industry: "Technology / Customer Experience",
      location: "United States",
      url: "https://amplifyte.com/",
    },
    services: ["Website design", "Web development", "Content layout", "Launch"],
    builtWith: "WordPress, Elementor",
    stack: ["WordPress", "Elementor"],
    challenges: [
      {
        title: "Explaining a technical offer",
        body: "Agentic AI and contact-center platforms are hard to picture, so the homepage opens with a customer and AI agent conversation that shows the result.",
      },
      {
        title: "Proof for buyers",
        body: "Results figures and a customer case study sit high on the page, where decision makers look first.",
      },
      {
        title: "Credibility with partners",
        body: "AWS and Zoom partner badges and business certifications are shown together in one section.",
      },
    ],
    features: [
      { title: "Hero conversation", body: "A short customer and AI agent exchange that shows the product." },
      { title: "Results", body: "Headline figures from client work." },
      { title: "Case study", body: "A customer story with the outcome." },
      { title: "Partners and certifications", body: "AWS, Zoom, WBENC and SBA WOSB." },
    ],
    delivered: ["Company website", "Solutions pages", "Case study section", "Live on amplifyte.com"],
  },
  {
    slug: "raga-fashion",
    title: "RAGA",
    category: "WEBSITE",
    tag: "E-commerce · Fashion",
    tagline: "A bohemian fashion label's store, from Venice Beach to your door.",
    summary:
      "An online store for RAGA, a Los Angeles fashion brand with bohemian clothing for women and shirts and jackets for men, with seasonal collections, best sellers and the brand's story.",
    screenshot: { src: "/portfolio/raga-full.webp", w: 1309, h: 6330 },
    cover: { src: "/portfolio/raga-cover.webp", w: 1309, h: 888 },
    theme: { from: "#2b1a12", to: "#5a3626", accent: "#e9c9a8", glow: "#8a5a3c" },
    client: {
      about:
        "RAGA is a fashion brand on Venice Blvd in Los Angeles, \"Born in India. Raised in Venice Beach.\", with a story going back to 1976.",
      industry: "Retail / Fashion",
      location: "Los Angeles, USA",
      url: "https://shopraga.com/",
    },
    services: ["Store design", "Online store", "Collections and navigation", "Launch"],
    builtWith: "Shopify",
    stack: ["Shopify"],
    challenges: [
      {
        title: "A brand with a story",
        body: "RAGA's roots matter to its customers, so the homepage gives the brand story its own section next to the products.",
      },
      {
        title: "Two audiences in one store",
        body: "Women's and men's ranges each have a clear entry point from the menu and the homepage.",
      },
      {
        title: "Keeping the season in front",
        body: "The newest collection leads the homepage, with best sellers and signature styles right after.",
      },
    ],
    features: [
      { title: "Seasonal hero", body: "The current collection, front and centre." },
      { title: "Best sellers and signature styles", body: "Product rows that lead to the most popular pieces." },
      { title: "The RAGA story", body: "The brand's history, told on the homepage." },
      { title: "As Seen In", body: "Press logos that build trust." },
    ],
    delivered: ["Online fashion store", "Women's and men's collections", "Brand story section", "Live on shopraga.com"],
  },
  {
    slug: "le-leo-residences",
    title: "Le Léo",
    category: "WEBSITE",
    tag: "Real Estate · Luxury Rentals",
    tagline: "Luxury rental homes in Jersey City, shown the way they feel to live in.",
    summary:
      "A leasing website for Le Léo, a collection of luxury rental residences in Journal Square, Jersey City, with studios and one and two bedroom homes, amenities, the neighborhood and an enquiry form.",
    screenshot: { src: "/portfolio/leleo-full.webp", w: 1309, h: 7062 },
    cover: { src: "/portfolio/leleo-cover.webp", w: 1309, h: 911 },
    theme: { from: "#0b2a5b", to: "#1a3f7a", accent: "#c2502a", glow: "#3a5f9c" },
    client: {
      about:
        "Le Léo is a collection of luxury rental residences in Journal Square, Jersey City, managed by Ironstate.",
      industry: "Real Estate / Residential Leasing",
      location: "Jersey City, NJ, USA",
      url: "https://www.leleo.com/",
    },
    services: ["Website design", "Web development", "Leasing enquiries", "Launch"],
    builtWith: "Next.js",
    stack: ["Next.js", "React"],
    challenges: [
      {
        title: "Selling a feeling, not a floor plan",
        body: "Large interior photography and calm typography let renters picture themselves living there before they look at prices.",
      },
      {
        title: "From browsing to a viewing",
        body: "Availability, Contact and Apply Now stay in the header on every screen, and the page ends with an enquiry form for the leasing team.",
      },
      {
        title: "The neighborhood as a reason to move",
        body: "A section on Journal Square, moments from the PATH train, shows what living there is like outside the building.",
      },
    ],
    features: [
      { title: "Residences", body: "Studio, one and two bedroom homes." },
      { title: "Amenities", body: "Indoor and outdoor spaces for work, rest and fun." },
      { title: "Neighborhood", body: "Dining, shopping and nightlife in Journal Square." },
      { title: "Say Hello form", body: "Enquiries go straight to the leasing team." },
    ],
    delivered: ["Leasing website", "Availability and residences pages", "Enquiry form", "Live on leleo.com"],
  },
  {
    slug: "jetty",
    title: "Jetty",
    category: "WEBSITE",
    tag: "Fintech · Renting",
    tagline: "Financial services for renters, explained for both sides of the lease.",
    summary:
      "The marketing website for Jetty, a financial services company for real estate, presenting its deposit replacement, renters insurance and credit building products to renters and property managers.",
    screenshot: { src: "/portfolio/jetty-full.webp", w: 1309, h: 10252 },
    cover: { src: "/portfolio/jetty-cover.webp", w: 1309, h: 1281 },
    theme: { from: "#1e2340", to: "#2b3157", accent: "#00c9b7", glow: "#3fd6c8" },
    client: {
      about:
        "Jetty is a financial services company for real estate. Its products aim to make renting more affordable for renters and more profitable for property managers, and it says it is available in two million rental units across the country.",
      industry: "Fintech / Real Estate",
      location: "USA",
      url: "https://www.jetty.com/",
    },
    services: ["Website design", "Web development", "Launch"],
    builtWith: "Next.js",
    stack: ["Next.js"],
    challenges: [
      {
        title: "Two audiences on one homepage",
        body: "Renters and property managers want different things, so the page splits early into For Renters and For Properties and every product offers a path for each.",
      },
      {
        title: "Making financial products friendly",
        body: "Bright 3D illustrations of homes and everyday objects turn deposits, insurance and credit into something renters can picture.",
      },
      {
        title: "Earning trust",
        body: "A partners section shows the property management companies that use Jetty, next to a note that its products are backed by established financial institutions.",
      },
    ],
    features: [
      { title: "Jetty Deposit", body: "A low monthly or one-time payment in place of a cash security deposit." },
      { title: "Jetty Protect", body: "Renters insurance designed for real estate." },
      { title: "Jetty Credit", body: "Builds credit history from rent payments." },
      { title: "Partners section", body: "Logos of the property companies in the Jetty network." },
    ],
    delivered: ["Marketing website", "Renters and properties paths", "Product sections", "Live on jetty.com"],
  },
];

export const CATEGORIES = ["ALL", "WEB APP", "WEBSITE"] as const;

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
