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
    label: "Step 01 · Product Clarity",
    title: "Every great website starts with",
    highlight: "clarity.",
    description:
      "Before writing a single line of code, I turn a business's goals into clear user journeys. Visitors should understand what you offer and trust it within the first three seconds — in Amharic or English, on any phone.",
    accent: "teal",
    points: [
      "Clear information hierarchy rooted in real UX psychology",
      "Simple, scannable flows that convert visitors into customers",
      "Designed thoughtfully for phones, laptops, desktops, and large displays",
    ],
    statValue: "3 sec",
    statLabel: "First-impression clarity target",
    visualType: "strategy",
  },
  {
    number: "02",
    label: "Step 02 · Full-Stack Engineering",
    title: "Built for real speed and",
    highlight: "reliability.",
    description:
      "A beautiful site disappears the moment it lags or breaks. I engineer clean, dependable architectures — fast pages, resilient forms and booking flows, strict TypeScript, and sensible hosting — so your product stays solid as you grow.",
    accent: "orange",
    points: [
      "Sub-second page loads and instant button feedback",
      "Clean codebases, working forms, and admin-editable content",
      "Accessible WCAG 2.2 contrast and keyboard support built in from day one",
    ],
    statValue: "< 1s",
    statLabel: "Page-load performance target",
    visualType: "engineering",
  },
  {
    number: "03",
    label: "Step 03 · Motion & Brand Polish",
    title: "Crafted with movement that feels",
    highlight: "alive.",
    description:
      "The difference between a good website and an unforgettable one lives in the details — crisp pacing, subtle tactile animation, warm lighting, and purposeful interactive moments that elevate your brand without getting in the way.",
    accent: "cobalt",
    points: [
      "Crisp 24fps real-speed transitions and spring micro-interactions",
      "Restrained, high-taste visual design that makes your brand unmistakable",
      "Purposeful interactive 3D moments that tell a story without slowing the page",
    ],
    statValue: "24 fps",
    statLabel: "Natural filmic motion speed",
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
