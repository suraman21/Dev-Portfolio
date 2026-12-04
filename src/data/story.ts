export interface BuildStep {
  number: string;
  label: string;
  title: string;
  highlight: string;
  description: string;
  accent: "teal" | "orange" | "cobalt";
  points: string[];
  statValue: string;
  statLabel: string;
  visualType: "strategy" | "engineering" | "craft";
}

export const buildSteps: BuildStep[] = [
  {
    number: "01",
    label: "01 · Business & Brand Websites",
    title: "Websites that make your business",
    highlight: "impossible to ignore.",
    description:
      "Brand flagships, company sites and landing pages that tell your story and win trust. I design fast, mobile-first websites — in Amharic or English — that look premium on every screen and turn visitors into customers.",
    accent: "teal",
    points: [
      "Brand-driven design tuned to your identity — like MISESO, Antenna PLC & REFENTI",
      "Bilingual አማርኛ / English experiences for local and global audiences",
      "SEO-ready structure, fast loads, and clean mobile-to-desktop layouts",
    ],
    statValue: "100%",
    statLabel: "Custom-designed — never a cookie-cutter template",
    visualType: "strategy",
  },
  {
    number: "02",
    label: "02 · Stores, Booking & Ordering",
    title: "Web apps that take orders and",
    highlight: "bookings, effortlessly.",
    description:
      "Storefronts, product catalogs, reservation systems, digital menus and interactive configurators — with the order, payment and booking flows that make buying from you simple, on any phone.",
    accent: "orange",
    points: [
      "Catalogs & WhatsApp/Telegram ordering — like Wee Sport Wears & Pedal Bikes",
      "Room & table reservations and digital menus — like Sirano Hotel & NOR Hotel",
      "Local payment UX (Telebirr, CBE Birr, cash) and interactive build configurators",
    ],
    statValue: "9",
    statLabel: "Store, booking & menu flows shipped",
    visualType: "engineering",
  },
  {
    number: "03",
    label: "03 · Custom Web Apps & Admin Panels",
    title: "Editable systems you can",
    highlight: "run yourself.",
    description:
      "Admin panels, content systems and custom tools — deployed on Vercel or cPanel with persistent storage and backups, plus ongoing care so your site stays fast, secure and easy to update without a developer.",
    accent: "cobalt",
    points: [
      "Admin-editable content & image uploads — like this portfolio's own CMS",
      "Deployed on Vercel & cPanel with durable storage and clean backups",
      "Ongoing maintenance, performance upgrades and content updates",
    ],
    statValue: "24/7",
    statLabel: "Deployed, backed up & cared for",
    visualType: "craft",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  result: string;
}

/**
 * Client testimonials are intentionally empty by default — add real, verified
 * client quotes from the Admin Panel (Testimonials tab) after deployment.
 * The home section hides itself automatically while this list is empty.
 */
export const testimonials: Testimonial[] = [];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: "2024 — Present",
    role: "Independent Web Designer & Full-Stack Developer",
    company: "Freelance · Sura Aman",
    location: "Addis Ababa, Ethiopia · Remote Worldwide",
    summary:
      "Designing and building custom websites and web apps for Ethiopian businesses across retail, manufacturing, hospitality, real estate and education — from brand-driven marketing sites to booking flows, digital menus and interactive catalogs.",
    highlights: [
      "Shipped 14 live client projects including Endrias Film College, Wee Sport Wears, MISESO Interior Design, Antenna PLC and Sirano Hotel.",
      "Built bilingual (አማርኛ / English) experiences for education, hospitality and community organizations.",
      "Delivered e-commerce catalogs, reservation systems, a digital hotel menu and an interactive bike configurator.",
      "Deployed production sites on Vercel and cPanel with editable admin panels for non-technical owners.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Frontend & User Experience",
    accent: "teal" as const,
    skills: [
      "Next.js & React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Mobile to 4K",
      "Accessibility (WCAG 2.2)",
      "Bilingual UI (አማርኛ / English)",
    ],
  },
  {
    title: "Backend & Web Apps",
    accent: "teal" as const,
    skills: [
      "Node.js & REST APIs",
      "PHP & MySQL",
      "Booking & Order Flows",
      "CMS & Admin Panels",
      "Vercel & cPanel Deployment",
      "Performance & Caching",
    ],
  },
  {
    title: "Design & Motion",
    accent: "orange" as const,
    skills: [
      "Brand-Driven UI Design",
      "GSAP Scroll Choreography",
      "Framer Motion Springs",
      "Lenis Smooth Scroll",
      "Three.js & React Three Fiber",
      "Micro-Interactions",
    ],
  },
];
