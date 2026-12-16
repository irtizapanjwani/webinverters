/** Portfolio projects. Client work with a live site first, then projects
 *  marked `concept: true`, which have no live site to link to. Every project
 *  is shown the same way on the site. Covers are posters rendered from
 *  design/portfolio-covers; ProjectThumb draws a fallback when there is none. */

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
  /** Drawn fallback thumbnail, used only when there is no `cover`. */
  mock?: MockKind;
  /** Real screenshots in /public/portfolio. When set, the thumbnail shows them
   *  in device frames instead of the drawn mock-up. */
  shots?: { desktop: string; mobile?: string };
  /** Finished scene image (laptop + phone with the real screenshots), used as
   *  the whole thumbnail when present. */
  cover?: string;
  /** Describes what the cover image shows, for screen readers. */
  coverAlt?: string;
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
    coverAlt: "Bwaraat Academy poster: the healthcare training site rebuilt as a class photo, a career ladder panel and three learner journey cards, with the mobile homepage on a phone, on a cream background",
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
    coverAlt: "VEKAT Group poster: the corporate site rebuilt as a \"What we do\" panel and registration stats, with the mobile homepage on a phone, on a gold background",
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
    coverAlt: "Home Bridge poster: the cooperative site rebuilt as a three-step joining card with fees, with the mobile homepage on a phone, on a deep green background",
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
    coverAlt: "Jrapha Care poster: the pharmacy site rebuilt as a booking card and pharmacist photo, with the mobile homepage on a phone, on a pharmacy-green background",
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
    slug: "smarty-parrot",
    title: "Smarty Parrot",
    category: "WEBSITE",
    tag: "E-commerce · Toys",
    tagline: "A toy shop that helps parents find the right toy for their child's age.",
    summary:
      "An online toy store for families in Lebanon, with shopping by age, educational boxes, bundles and an \"Ask Smarty\" quiz that suggests toys.",
    shots: { desktop: "/portfolio/smartyparrot-desktop.webp" },
    theme: { from: "#0b5f5a", to: "#0f8c83", accent: "#f6784f", glow: "#14b0a4" },
    client: {
      about:
        "Smarty Parrot is an online toy shop that sells smart and educational toys for curious kids, with delivery across Lebanon.",
      industry: "Retail / Toys",
      location: "Lebanon",
      url: "https://smartyparrot.com/",
    },
    services: ["Website design", "Online store", "Product catalogue", "Launch"],
    stack: ["WordPress", "WooCommerce"],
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
    shots: { desktop: "/portfolio/amplify-desktop.webp" },
    theme: { from: "#14161c", to: "#2b2f38", accent: "#f7941d", glow: "#5a4a3a" },
    client: {
      about:
        "Amplify Total Experience builds agentic AI and contact-center solutions for businesses on AWS and Zoom.",
      industry: "Technology / Customer Experience",
      location: "United States",
      url: "https://amplifyte.com/",
    },
    services: ["Website design", "Web development", "Content layout", "Launch"],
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
    shots: { desktop: "/portfolio/raga-desktop.webp" },
    theme: { from: "#2b1a12", to: "#5a3626", accent: "#e9c9a8", glow: "#8a5a3c" },
    client: {
      about:
        "RAGA is a fashion brand on Venice Blvd in Los Angeles, \"Born in India. Raised in Venice Beach.\", with a story going back to 1976.",
      industry: "Retail / Fashion",
      location: "Los Angeles, USA",
      url: "https://shopraga.com/",
    },
    services: ["Store design", "Online store", "Collections and navigation", "Launch"],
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
    shots: { desktop: "/portfolio/leleo-desktop.webp" },
    theme: { from: "#0b2a5b", to: "#1a3f7a", accent: "#c2502a", glow: "#3a5f9c" },
    client: {
      about:
        "Le Léo is a collection of luxury rental residences in Journal Square, Jersey City, managed by Ironstate.",
      industry: "Real Estate / Residential Leasing",
      location: "Jersey City, NJ, USA",
      url: "https://www.leleo.com/",
    },
    services: ["Website design", "Web development", "Leasing enquiries", "Launch"],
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
    slug: "maren-fashion-store",
    title: "Maren",
    category: "WEBSITE",
    tag: "Fashion · E-Commerce",
    tagline: "An online store that sells the collection, not just shows it.",
    summary:
      "An online store for a small clothing label: editorial collection pages, fast filtering by size and colour, and a product page and checkout built for the phone, where most fashion orders are placed.",
    concept: true,
    cover: "/portfolio/maren-cover.webp",
    coverAlt: "Maren poster: a fashion store collection page in a browser and a coat product page on a phone, on a bone-white background",
    theme: { from: "#141311", to: "#3a352d", accent: "#e8e3da", glow: "#b88a5e" },
    client: {
      about:
        "An independent clothing label that had outgrown selling through Instagram DMs and needed a store with the feel of its lookbook.",
      industry: "Fashion & Retail",
      location: "United States",
    },
    services: ["Brand direction", "E-commerce design", "Store development"],
    stack: ["Next.js", "Shopify Storefront API", "Tailwind CSS", "Stripe"],
    challenges: [
      { title: "Clothes sell on feel", body: "Product pages are built around large photography, fabric details and honest fit notes." },
      { title: "Sizes run out", body: "Sold-out sizes stay visible but crossed out, so shoppers know to check back instead of leaving." },
      { title: "Most orders start on a phone", body: "Filtering, the size picker and checkout are designed for one thumb first." },
    ],
    features: [
      { title: "Editorial collections", body: "Seasonal edits that mix product grids with lookbook stories." },
      { title: "Size and colour filters", body: "Narrow a collection to what is actually in stock in your size." },
      { title: "Product page", body: "Fabric, fit and care details next to the size picker and add-to-bag." },
      { title: "Fast checkout", body: "Guest checkout with cards and wallets, in as few steps as possible." },
    ],
    delivered: ["Brand direction", "Store design", "Checkout & payments"],
  },
  {
    slug: "waybill-logistics",
    title: "Waybill",
    category: "WEB APP",
    tag: "Logistics · SaaS",
    tagline: "Every van, every parcel, one live map.",
    summary:
      "An operations dashboard for a regional delivery company: a live map of the fleet, shipment progress stop by stop, and late deliveries flagged before the customer calls to ask.",
    concept: true,
    cover: "/portfolio/waybill-cover.webp",
    coverAlt: "Waybill poster: a logistics dashboard with a shipment list and a live route map in a browser, on a dark asphalt background with an orange hazard stripe",
    theme: { from: "#16181b", to: "#2a2d31", accent: "#ff8a47", glow: "#ff6a1a" },
    client: {
      about:
        "A regional delivery operator that tracked its fleet across group texts, phone calls and a spreadsheet, and wanted one screen that shows what is happening right now.",
      industry: "Logistics & Delivery",
      location: "United States",
    },
    services: ["Product design", "Web app development", "Map integration"],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Mapbox"],
    challenges: [
      { title: "The picture changes every minute", body: "Vehicle positions and stop progress update live, without anyone refreshing the page." },
      { title: "Problems hide in long lists", body: "Late shipments rise to the top and are marked in red, so dispatchers act on them first." },
      { title: "Drivers are not office staff", body: "The driver side is a simple phone view: next stop, address, and a button to mark it done." },
    ],
    features: [
      { title: "Live fleet map", body: "Every vehicle and its route on one map, with the next stop and ETA." },
      { title: "Shipment tracking", body: "Progress for each shipment, stop by stop, from depot to door." },
      { title: "Exception alerts", body: "Late or failed deliveries are flagged the moment they slip." },
      { title: "Daily totals", body: "In transit, delivered and running late, at a glance." },
    ],
    delivered: ["Product strategy", "Dashboard UI design", "Front-end build"],
  },
  {
    slug: "tempo-fitness-app",
    title: "Tempo",
    category: "MOBILE APP",
    tag: "Fitness · Booking",
    tagline: "Book the class, follow the session, see the progress.",
    summary:
      "A gym app that does three jobs well: booking a spot in a class, guiding members through the workout live, and showing their week of training without a wall of charts.",
    concept: true,
    cover: "/portfolio/tempo-cover.webp",
    coverAlt: "Tempo poster: two phone screens showing today's gym classes and a live squat set timer, on a red background",
    theme: { from: "#140b0a", to: "#5a1510", accent: "#ff7a6b", glow: "#e1382b" },
    client: {
      about:
        "A boutique gym whose classes fill up through a messy mix of phone calls and group chats, and whose members want to see their progress.",
      industry: "Health & Fitness",
      location: "United States",
    },
    services: ["Product design", "iOS & Android app", "Booking system"],
    stack: ["React Native", "Node.js", "PostgreSQL", "Stripe"],
    challenges: [
      { title: "Popular classes fill in minutes", body: "Live spot counts and a waitlist mean members never turn up to a full class." },
      { title: "Phones in sweaty hands", body: "The live workout screen uses huge type and big targets, readable from a squat rack." },
      { title: "Progress, not pressure", body: "The weekly view celebrates what was done instead of shaming what was missed." },
    ],
    features: [
      { title: "Class timetable", body: "The week's classes with coach, room and spots left." },
      { title: "One-tap booking", body: "Book or join the waitlist, with reminders before the class." },
      { title: "Live session", body: "The current exercise, set and rest timer, with what comes next." },
      { title: "Weekly summary", body: "Sessions, hours and personal bests, in one glance." },
    ],
    delivered: ["Product strategy", "Mobile UI design", "Booking & payments flow"],
  },
  {
    slug: "courtside-booking",
    title: "Courtside",
    category: "MOBILE APP",
    tag: "Sports · Booking",
    tagline: "Book a pickleball or padel court in under a minute.",
    summary:
      "A booking app for sports courts: live availability, instant booking and text reminders, designed for busy city players who hate phone calls.",
    concept: true,
    cover: "/portfolio/courtside-cover.webp",
    coverAlt: "Courtside poster: two phone screens showing a court time picker and a pickleball club page, on a court-green background",
    mock: "booking",
    theme: { from: "#0f1512", to: "#1f5e47", accent: "#d8f24a", glow: "#1f5e47" },
    client: {
      about:
        "A court club that wanted to fill empty slots and let players stop calling around to find a free court.",
      industry: "Sports & Recreation",
      location: "United States",
    },
    services: ["Product design", "Mobile app", "Booking engine"],
    stack: ["React Native", "Node.js", "PostgreSQL", "Twilio SMS"],
    challenges: [
      { title: "Availability changes by the minute", body: "Slots must update live so two players can never book the same court." },
      { title: "Booking with one thumb", body: "The whole flow is designed to be finished on a phone in a few taps." },
      { title: "No-shows cost owners money", body: "Automatic reminders and simple cancellation keep courts full." },
    ],
    features: [
      { title: "Live slot grid", body: "See every free slot across nearby courts at once." },
      { title: "Instant confirmation", body: "Book, pay and get a confirmation without a call." },
      { title: "Text reminders", body: "An SMS before every game, so nobody forgets." },
      { title: "Owner dashboard", body: "Court owners see bookings and empty slots for the week." },
    ],
    delivered: ["Product strategy", "Mobile UI design", "Booking & payments flow"],
  },
  {
    slug: "ledgerly-finance",
    title: "Ledgerly",
    category: "WEB APP",
    tag: "Fintech · SaaS",
    tagline: "Cash flow for small businesses, finally easy to read.",
    summary:
      "A finance dashboard that turns invoices, expenses and bank feeds into one clear picture of where a small business's money is going.",
    concept: true,
    cover: "/portfolio/ledgerly-cover.webp",
    coverAlt: "Ledgerly poster: a finance dashboard with cash flow chart and invoice list in a browser, on a cream ledger-paper background",
    mock: "fintech",
    theme: { from: "#17140f", to: "#3a2f24", accent: "#ff8a6e", glow: "#d9442a" },
    client: {
      about:
        "A small-business finance tool for owners who run their business from spreadsheets and want a calm, visual view of their finances.",
      industry: "Finance",
      location: "United States",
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
    delivered: ["Product strategy", "Dashboard UI design", "Front-end build"],
  },
  {
    slug: "saffron-table",
    title: "Saffron Table",
    category: "WEBSITE",
    tag: "Restaurant · Ordering",
    tagline: "A restaurant website that takes orders, not just compliments.",
    summary:
      "A website and ordering flow for a modern restaurant: an appetising menu, table reservations and direct online ordering without marketplace fees.",
    concept: true,
    cover: "/portfolio/saffron-cover.webp",
    coverAlt: "Saffron Table poster: a restaurant menu and a grilled ribeye plate with a pickup order card, on a saffron-yellow background",
    mock: "restaurant",
    theme: { from: "#3a0d09", to: "#7a2a12", accent: "#f2b755", glow: "#eaa43a" },
    client: {
      about:
        "A modern restaurant that wanted to win back direct orders from delivery apps with its own fast, beautiful website.",
      industry: "Food & Hospitality",
      location: "United States",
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
    delivered: ["Brand direction", "Website design", "Online ordering"],
  },
];

export const CATEGORIES = ["ALL", "WEB APP", "WEBSITE", "MOBILE APP"] as const;

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
