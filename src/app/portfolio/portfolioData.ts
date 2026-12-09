/** Portfolio projects. Real client work first, then in-house concept projects
 *  (marked `concept: true` and badged as such on the site, so visitors are
 *  never misled about who the client was). Thumbnails are drawn in code by
 *  ProjectThumb using each project's `theme` and `mock`. */

export type Category = "WEB APP" | "WEBSITE" | "MOBILE APP";

export type MockKind =
  | "lms"
  | "corporate"
  | "coop"
  | "pharmacy"
  | "booking"
  | "fintech"
  | "restaurant";

export type Project = {
  slug: string;
  title: string;
  category: Category;
  tag: string;
  tagline: string;
  summary: string;
  concept?: boolean;
  mock: MockKind;
  /** Real screenshots in /public/portfolio. When set, the thumbnail shows them
   *  in device frames instead of the drawn mock-up. */
  shots?: { desktop: string; mobile?: string };
  /** Finished scene image (laptop + phone with the real screenshots), used as
   *  the whole thumbnail when present. */
  cover?: string;
  theme: { from: string; to: string; accent: string; glow: string };
  client: { about: string; industry: string; location: string; url?: string };
  services: string[];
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
    shots: { desktop: "/portfolio/bwaraat-desktop.webp", mobile: "/portfolio/bwaraat-mobile.webp" },
    cover: "/portfolio/bwaraat-cover.webp",
    mock: "lms",
    theme: { from: "#1f2a12", to: "#4d5d2a", accent: "#e0b84f", glow: "#8a9a4a" },
    client: {
      about:
        "Bwaraat Academy trains people for UK healthcare and care roles, from new starters to clinical leaders. Learners, employers training their teams, and trainers and assessors all use the same platform.",
      industry: "Healthcare Education",
      location: "United Kingdom",
      url: "https://www.bwaraatacademy.co.uk",
    },
    services: ["LMS development", "Website", "Feature development", "Bug fixing & QA", "Deployment"],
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
    shots: { desktop: "/portfolio/vekat-desktop.webp", mobile: "/portfolio/vekat-mobile.webp" },
    cover: "/portfolio/vekat-cover.webp",
    mock: "corporate",
    theme: { from: "#0b2a1c", to: "#1d5a3a", accent: "#e3a93a", glow: "#2f7a50" },
    client: {
      about:
        "VEKAT Nig Ltd is a private company in Abuja, Nigeria, running a diversified group of businesses and acting as the umbrella company for the Home Bridge Cooperative.",
      industry: "Corporate / Conglomerate",
      location: "Abuja, Nigeria",
      url: "https://www.vekat.org",
    },
    services: ["Website design", "Web development", "Registration flow", "Launch & handover"],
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
    shots: { desktop: "/portfolio/homebridge-desktop.webp", mobile: "/portfolio/homebridge-mobile.webp" },
    cover: "/portfolio/homebridge-cover.webp",
    mock: "coop",
    theme: { from: "#2a2410", to: "#7a6a2e", accent: "#f3e3b0", glow: "#c9a94a" },
    client: {
      about:
        "Home Bridge is a development cooperative under VEKAT that connects Nigerians and Africans abroad with people in Nigeria, so members can pool savings and invest in building projects together, organised in cohorts such as Abuja FCT and Edo State.",
      industry: "Cooperative / Finance",
      location: "Nigeria & diaspora",
      url: "https://www.homebridgecooperative.org",
    },
    services: ["Product design", "Web platform", "Mobile-first UX", "Registration flow"],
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
    shots: { desktop: "/portfolio/jrapha-desktop.webp" },
    cover: "/portfolio/jrapha-cover.webp",
    mock: "pharmacy",
    theme: { from: "#0a3a2b", to: "#178a5f", accent: "#7fe3b5", glow: "#22b07a" },
    client: {
      about:
        "Jrapha Care (Jrapha Pharmacy Ltd) is an online pharmacy and private healthcare provider based in Raunds, Northamptonshire, serving patients across the UK.",
      industry: "Healthcare / Pharmacy",
      location: "Raunds, United Kingdom",
      url: "https://jraphapharmacy.co.uk",
    },
    services: ["Web platform", "Booking & payments", "Hosting migration", "Ongoing support"],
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
    slug: "courtside-booking",
    title: "Courtside",
    category: "MOBILE APP",
    tag: "Sports · Booking",
    tagline: "Book a padel or futsal court in under a minute.",
    summary:
      "A concept booking app for sports courts: live availability, instant booking and WhatsApp reminders, designed for busy city players who hate phone calls.",
    concept: true,
    cover: "/portfolio/courtside-cover.webp",
    mock: "booking",
    theme: { from: "#0b1120", to: "#1e293b", accent: "#a3e635", glow: "#84cc16" },
    client: {
      about:
        "An in-house concept exploring how court owners could fill empty slots and players could stop calling around to find a free court.",
      industry: "Sports & Recreation",
      location: "Concept",
    },
    services: ["Product design", "Mobile app", "Booking engine"],
    stack: ["React Native", "Node.js", "PostgreSQL", "WhatsApp API"],
    challenges: [
      { title: "Availability changes by the minute", body: "Slots must update live so two players can never book the same court." },
      { title: "Booking with one thumb", body: "The whole flow is designed to be finished on a phone in a few taps." },
      { title: "No-shows cost owners money", body: "Automatic reminders and simple cancellation keep courts full." },
    ],
    features: [
      { title: "Live slot grid", body: "See every free slot across nearby courts at once." },
      { title: "Instant confirmation", body: "Book, pay and get a confirmation without a call." },
      { title: "WhatsApp reminders", body: "Reminders where players already are." },
      { title: "Owner dashboard", body: "Court owners see bookings and empty slots for the week." },
    ],
    delivered: ["Product concept", "Mobile UI design", "Booking flow prototype"],
  },
  {
    slug: "ledgerly-finance",
    title: "Ledgerly",
    category: "WEB APP",
    tag: "Fintech · SaaS",
    tagline: "Cash flow for small businesses, finally easy to read.",
    summary:
      "A concept finance dashboard that turns invoices, expenses and bank feeds into one clear picture of where a small business's money is going.",
    concept: true,
    cover: "/portfolio/ledgerly-cover.webp",
    mock: "fintech",
    theme: { from: "#1e0b3d", to: "#6d28d9", accent: "#c4b5fd", glow: "#8b5cf6" },
    client: {
      about:
        "An in-house concept for owners who run their business from spreadsheets and want a calm, visual view of their finances.",
      industry: "Finance",
      location: "Concept",
    },
    services: ["UX research", "Dashboard design", "Web app"],
    stack: ["Next.js", "TypeScript", "Supabase", "Recharts"],
    challenges: [
      { title: "Numbers without the stress", body: "Owners want answers, not accounting terms, so every chart leads with a plain-language summary." },
      { title: "Many data sources", body: "Invoices, expenses and bank feeds are combined into one timeline." },
      { title: "Decisions, not reports", body: "The dashboard highlights what needs attention this week." },
    ],
    features: [
      { title: "Cash flow view", body: "Money in and out over time, at a glance." },
      { title: "Invoice tracking", body: "See what is paid, due and overdue." },
      { title: "Spending categories", body: "Automatic grouping of expenses." },
      { title: "Weekly digest", body: "A short email summary every Monday." },
    ],
    delivered: ["Product concept", "Dashboard UI design", "Interactive prototype"],
  },
  {
    slug: "saffron-table",
    title: "Saffron Table",
    category: "WEBSITE",
    tag: "Restaurant · Ordering",
    tagline: "A restaurant website that takes orders, not just compliments.",
    summary:
      "A concept website and ordering flow for a modern restaurant: an appetising menu, table reservations and direct online ordering without marketplace fees.",
    concept: true,
    mock: "restaurant",
    theme: { from: "#3f0d0d", to: "#b45309", accent: "#fcd34d", glow: "#f59e0b" },
    client: {
      about:
        "An in-house concept showing how a restaurant can win back direct orders from delivery apps with its own fast, beautiful website.",
      industry: "Food & Hospitality",
      location: "Concept",
    },
    services: ["Branding", "Website design", "Online ordering"],
    stack: ["Next.js", "Tailwind CSS", "Stripe"],
    challenges: [
      { title: "Food has to look good", body: "Menu pages are built around large photos and short descriptions." },
      { title: "Hungry people are impatient", body: "From landing to checkout in as few steps as possible." },
      { title: "Busy kitchens", body: "Orders arrive in a simple queue the kitchen can actually use." },
    ],
    features: [
      { title: "Visual menu", body: "Categories, dietary tags and photos for every dish." },
      { title: "Direct ordering", body: "Pickup and delivery orders with online payment." },
      { title: "Reservations", body: "Book a table for a date and party size." },
      { title: "Kitchen queue", body: "New orders appear in real time for staff." },
    ],
    delivered: ["Brand direction", "Website design", "Ordering flow prototype"],
  },
];

export const CATEGORIES = ["ALL", "WEB APP", "WEBSITE", "MOBILE APP"] as const;

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
