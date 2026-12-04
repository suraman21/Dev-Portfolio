import type { CmsData, ContactMessage } from "@/types/cms";
import { siteConfig } from "./site";
import { projects } from "./projects";
import { buildSteps, experiences, skillGroups, testimonials } from "./story";

export const DEFAULT_FAVICON_URL = "/images/favicons/code-brackets.svg";

export const FAVICON_PRESETS = [
  {
    id: "code-brackets",
    label: "Code Brackets </>",
    description: "Signature neon-teal chevrons & orange slash",
    url: "/images/favicons/code-brackets.svg",
  },
  {
    id: "terminal-prompt",
    label: "Terminal >_",
    description: "Engineering CLI window with neon cursor",
    url: "/images/favicons/terminal-prompt.svg",
  },
  {
    id: "circuit-node",
    label: "Systems Graph",
    description: "Distributed architecture & API core nodes",
    url: "/images/favicons/circuit-node.svg",
  },
  {
    id: "braces-core",
    label: "Braces {·}",
    description: "Minimal curly braces with orange core",
    url: "/images/favicons/braces-core.svg",
  },
] as const;

export const defaultCmsData: CmsData = {
  site: {
    name: siteConfig.name,
    monogram: siteConfig.monogram,
    role: siteConfig.role,
    location: siteConfig.location,
    availability: siteConfig.availability,
    headerCtaLabel: "Let's Talk",
    faviconUrl: DEFAULT_FAVICON_URL,
    email: siteConfig.email,
    github: siteConfig.github,
    showGithub: true,
    linkedin: siteConfig.linkedin,
    showLinkedin: true,
    whatsapp: "+251900000000",
    showWhatsapp: true,
    telegram: "@suraaman",
    showTelegram: true,
    upwork: "",
    showUpwork: true,
    showFloatingContact: true,

    // Developer Portrait & Home Profile Spotlight
    profileImage: "/images/developer-profile.png",
    profileImageAlt: `${siteConfig.name} — ${siteConfig.role}`,
    profileImagePosition: "top",
    profileEyebrow: "Meet the Developer",
    profileHeadline: "Custom websites with",
    profileHighlight: "taste & clarity.",
    profileBio:
      "I partner directly with business owners and teams to take websites and web apps from concept to a crisp, production-ready reality — brand-driven design, clean engineering, and content you can edit yourself.",
    profileHighlights: [
      "14 live client projects across 5 industries in Ethiopia & beyond",
      "Direct owner-to-developer collaboration — zero agency layers",
      "Obsessed with speed, clean architecture, and premium UI craft",
    ],
    profilePrimaryCta: "Full Bio & Experience",
    profileSecondaryCta: "Start a Conversation",
    showHomeProfile: true,

    // Home Hero
    heroTitle: "I design & build fast, custom",
    heroHighlight: "websites & web apps.",
    heroDescription:
      "I help businesses turn their brand into fast, reliable websites and memorable web experiences — from storefronts and booking flows to digital menus and interactive catalogs — that feel effortless on every screen.",
    heroPrimaryCta: "View Selected Work",
    heroSecondaryCta: "Start a Conversation",
    heroScrollCue: "Scroll to see what I build",
    heroStats: [...siteConfig.heroStats],

    // Home Selected Work Reel
    workReelEyebrow: "Selected Work",
    workReelHeadline: "Featured",
    workReelHighlight: "Projects",
    workReelEndEyebrow: "All Projects",
    workReelEndHeadline: "Want to see the full",
    workReelEndHighlight: "portfolio?",
    workReelEndDescription:
      "Browse every shipped website and web app — retail, manufacturing, hospitality, real estate and education — each with real project imagery and an engineering breakdown.",
    workReelEndCta: "Browse All Work",

    // Home Testimonials & Closing CTA
    testimonialsEyebrow: "Client Feedback",
    testimonialsHeadline: "What clients say after",
    testimonialsHighlight: "launching together.",
    ctaHeadline: "Have a website or project in mind?",
    ctaHighlight: "Let's build it right.",
    ctaDescription:
      "Whether you're launching a new business website, a booking flow or a full web app, I'd love to hear what you're working on.",
    ctaButtonLabel: "Start a Conversation",

    // Work Page Header
    workPageEyebrow: "Selected Work",
    workPageHeadline: "Websites & web apps built for",
    workPageHighlight: "real businesses.",
    workPageDescription:
      "A curated collection of live client projects — storefronts, brand sites, booking experiences and web apps — each presented with real project visuals, an adaptive palette, and the story behind the build.",

    // Footer
    footerHeadline: "Building websites with",
    footerHighlight: "clarity & speed.",
    footerBio:
      "Designing and engineering fast, reliable websites and web apps for ambitious businesses in Ethiopia and worldwide.",
    footerCtaLabel: "Start a Project",
    footerCopyrightNote: "Crafted with care.",

    // Contact Page
    contactHeadline: "Let's work",
    contactHighlight: "together.",
    contactDescription:
      "Share a quick overview of your business, website needs, or timeline. I reply personally to every message within 24 hours.",
    contactReplyNote: "Usually replies within 24 hours",
    contactSubmitLabel: "Send Message",
    contactBudgetOptions: [
      "Not sure yet / Let's discuss",
      "Under 50,000 ETB",
      "50,000 – 150,000 ETB",
      "150,000 – 400,000 ETB",
      "400,000+ ETB",
      "Ongoing / Retainer",
    ],
  },
  about: {
    eyebrow: "About Me",
    headline: "Engineering rigor with an eye for",
    highlight: "premium craft.",
    bio: "I'm Sura Aman, a web designer and full-stack developer based in Addis Ababa. I build custom websites and web apps for real businesses — combining brand-driven design, dependable engineering, and content owners can edit themselves. My work spans retail, manufacturing, hospitality, real estate and education.",
    secondaryBio:
      "Every project pairs pragmatic architecture with clean editorial polish and measurable performance — whether it's a bilingual admissions platform, a sportswear storefront, a hotel booking experience or an interactive product catalog.",
    primaryCtaLabel: "See Selected Work",
    secondaryCtaLabel: "Get in Touch",

    showProfileImage: true,
    profileCardLabel: "Developer Portrait",
    profileCaption: "Working with business owners and teams in Addis Ababa and worldwide.",
    quickOverviewTitle: "Quick Overview",

    showServices: true,
    servicesEyebrow: "Services",
    servicesHeadline: "How we can",
    servicesHighlight: "work together.",
    servicesLinkLabel: "Request a service →",

    showExperience: true,
    experienceEyebrow: "Experience",
    experienceHeadline: "Where I've",
    experienceHighlight: "shipped work.",

    showSkills: true,
    skillsEyebrow: "Core Capabilities",
    skillsHeadline: "Tools &",
    skillsHighlight: "Expertise",
  },
  services: [
    {
      id: "svc-business-website",
      name: "Business & Brand Website",
      shortDescription:
        "Custom marketing websites that tell your story, build trust, and turn visitors into customers — mobile-first and bilingual-ready.",
      timeline: "2–5 Weeks",
      startingPrice: "Custom Scope",
      accent: "teal",
      active: true,
    },
    {
      id: "svc-ecommerce",
      name: "E-Commerce & Product Catalog",
      shortDescription:
        "Storefronts, product catalogs, WhatsApp/Telegram ordering, and local payment flows built for Ethiopian retail.",
      timeline: "3–6 Weeks",
      startingPrice: "Custom Scope",
      accent: "orange",
      active: true,
    },
    {
      id: "svc-webapp",
      name: "Web App & Booking System",
      shortDescription:
        "Reservation flows, digital menus, interactive configurators, and admin-editable web apps tailored to your operation.",
      timeline: "4–8 Weeks",
      startingPrice: "Custom Scope",
      accent: "teal",
      active: true,
    },
    {
      id: "svc-redesign",
      name: "Redesign & Performance Upgrade",
      shortDescription:
        "Modernize an existing site, fix slow loads, improve mobile experience, and sharpen your brand's digital presence.",
      timeline: "1–3 Weeks",
      startingPrice: "Fixed Sprint",
      accent: "orange",
      active: true,
    },
    {
      id: "svc-care",
      name: "Hosting, Care & Content Updates",
      shortDescription:
        "Vercel/cPanel deployment, an editable admin panel, ongoing content updates, and reliable maintenance.",
      timeline: "Ongoing",
      startingPrice: "Retainer",
      accent: "teal",
      active: true,
    },
  ],
  projects: projects.map((p, idx) => ({
    ...p,
    id: p.id || `proj-${idx + 1}`,
    media: {
      ...p.media,
      // Ensure every case study shows the full, uncropped live-site capture in
      // its Visual Showcase (the card cover uses a tighter 16:10 crop).
      gallery:
        p.media.gallery && p.media.gallery.length > 0
          ? p.media.gallery
          : [
              {
                id: `${p.slug}-full`,
                url: p.media.coverImage,
                alt: p.media.alt,
                caption: `${p.title} — live website capture`,
                size: "full" as const,
                aspect: "auto" as const,
                fit: "cover" as const,
                focalPoint: "top" as const,
              },
            ],
    },
  })),
  buildSteps: buildSteps.map((s, idx) => ({
    ...s,
    id: `step-${idx + 1}`,
  })),
  testimonials: testimonials.map((t, idx) => ({
    ...t,
    id: `test-${idx + 1}`,
  })),
  experiences: experiences.map((e, idx) => ({
    ...e,
    id: `exp-${idx + 1}`,
  })),
  skillGroups: skillGroups.map((g, idx) => ({
    ...g,
    id: `skill-${idx + 1}`,
  })),
  mediaLibrary: [
    {
      id: "media-profile",
      filename: "developer-profile.png",
      url: "/images/developer-profile.png",
      alt: `${siteConfig.name} developer studio portrait`,
      mimeType: "image/png",
      createdAt: "2026-11-25T10:00:00.000Z",
    },
    ...projects.map((p, idx) => ({
      id: `media-proj-${idx + 1}`,
      filename: `${p.slug}.webp`,
      url: p.media.coverImage,
      alt: p.media.alt,
      mimeType: p.media.coverImage.endsWith(".svg") ? "image/svg+xml" : "image/webp",
      createdAt: "2026-11-28T10:00:00.000Z",
    })),
  ],
};

/** No seeded demo messages — the inbox starts clean and fills from real submissions. */
export const defaultContactMessages: ContactMessage[] = [];
