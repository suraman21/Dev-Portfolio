import type { Project, ProjectCategory } from "@/types/cms";

export type { Project, ProjectCategory };

/**
 * Real Client Projects — grounded in the live, deployed websites.
 *
 * Every entry below maps to an actual shipped project (see `liveUrl`). Cover
 * imagery is a clean, edge-cropped capture of the live site. Metrics reflect
 * the real numbers each business publishes on its own site. All of this content
 * is editable from the Admin Panel (/admin) after deployment.
 */
export const projects: Project[] = [
  {
    slug: "endrias-film-college",
    number: "01",
    title: "Endrias Film College",
    client: "Endrias Film College PLC · Addis Ababa",
    year: "2026",
    role: "Web Design & Full-Stack Development",
    timeline: "Concept → Launch",
    category: "Education & Community",
    featured: true,
    published: true,
    liveUrl: "https://endrias-film-collage.vercel.app/",
    media: {
      coverImage: "/images/projects/endrias-film-college.webp",
      alt: "Endrias Film College bilingual homepage with Amharic headline, program intake banner and conservatory seal",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Bilingual admissions homepage for the 2019 E.C. intake",
    },
    theme: {
      preset: "custom",
      accentColor: "#0E63B0",
      secondaryAccent: "#F2A93B",
      surfaceColor: "#E8F1FA",
      cardTone: "tinted",
      accentInk: "#0A4A85",
    },
    tagline:
      "A bilingual admissions platform for Addis Ababa's accredited TVET film conservatory — from imagination to the cinema screen.",
    keyResult: "6 program tiers · 250+ annual graduates · 2019 E.C. intake live",
    overview:
      "Endrias Film College needed a digital prospectus that presents its government-accredited TVET Level I–IV diplomas, six flexible program tiers and cinema-grade studio training to prospective students in both Amharic and English — and turns visits into intake applications.",
    stack: ["Bilingual UI (አማርኛ / English)", "Program Architecture", "Admissions Funnel", "Mobile-First", "SEO Structure"],
    metrics: [
      { label: "Program Tiers", value: "6", note: "1-month VIP up to 2-year Level IV" },
      { label: "Annual Graduates", value: "250+", note: "Diploma & certificate tracks" },
      { label: "Accreditation", value: "I–IV", note: "TVET + direct COC degree path" },
      { label: "Placement Fee", value: "0%", note: "Zero-commission career support" },
    ],
    challenge: {
      heading: "Six pathways, one story that had to be told clearly",
      description:
        "Prospective students were piecing together program lengths, accreditation, study shifts and fees from scattered posts. The college needed one authoritative prospectus that explains every tier and drives intake registrations.",
      points: [
        "Six program tiers with different durations, entry paths and outcomes were hard to compare.",
        "Accreditation (TVET I–IV and COC degree progression) needed to be explained clearly to build trust.",
        "Amharic-first audiences and English-speaking applicants both had to be served well.",
      ],
    },
    solution: {
      heading: "A cinematic, bilingual prospectus built around the intake journey",
      description:
        "I designed a film-language interface — REC badges, 24 FPS motifs and the conservatory seal — that walks visitors from program comparison to shift selection to pre-registration.",
      decisions: [
        {
          title: "Structured program comparison",
          detail:
            "Six tiers (Level IV diploma, 1-year, 9-month audio-visual, 3-month dual, 2-month digital/youth, 1-month VIP) each with syllabus links and direct enroll calls-to-action.",
        },
        {
          title: "Trust signals up front",
          detail:
            "Accreditation registry numbers, Blackmagic 6K Pro and Aputure studio gear, MA/MFA faculty credentials and the Endi Award / Guma Award quota surfaced on the homepage.",
        },
        {
          title: "Intake-ready admissions flow",
          detail:
            "A 2019 E.C. intake banner, four weekday shifts plus a weekend track, and online pre-registration wired to the college's phone and Telegram channels.",
        },
      ],
    },
    outcome: {
      heading: "A single authoritative home for the 2019 E.C. intake",
      description:
        "The site now presents the full conservatory offer — programs, faculty, premiere culture, campus visits and admissions — in one bilingual experience the college can point every applicant to.",
      takeaways: [
        "Clear program architecture turns a complex offer into a simple decision.",
        "Bilingual, mobile-first design meets Ethiopian applicants where they are.",
      ],
    },
  },
  {
    slug: "wee-sport-wears",
    number: "02",
    title: "Wee Sport Wears",
    client: "Wee Sport Wears · Addis Ababa",
    year: "2026",
    role: "Web Design & E-Commerce Development",
    timeline: "Concept → Launch",
    category: "Retail & E-Commerce",
    featured: true,
    published: true,
    liveUrl: "https://wee-iota.vercel.app/",
    media: {
      coverImage: "/images/projects/wee-sportswear.webp",
      alt: "Wee Sport Wears homepage — Wear the Game, Built in Addis — with footballer hero and orange call-to-action",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Stadium-lit storefront for a creator-led Ethiopian sportswear brand",
    },
    theme: {
      preset: "custom",
      accentColor: "#FF6A00",
      secondaryAccent: "#FF9A3D",
      surfaceColor: "#FFF0E3",
      cardTone: "tinted",
      accentInk: "#B34700",
    },
    tagline:
      "A creator-led sportswear storefront — premium jerseys, gym wear and custom team kits, engineered for Ethiopian athletes and priced for everyone.",
    keyResult: "4,700+ views on one drop video · 24h Addis delivery",
    overview:
      "Wee Sport Wears grew from a TikTok page into a real sportswear brand. I built a fast, mobile-first storefront that showcases jerseys, gym wear, custom team kits and lifestyle pieces, explains the simple order flow, and routes every order to WhatsApp with local payment options.",
    stack: ["Mobile-First Storefront", "Product Catalog", "WhatsApp Ordering", "Local Payments UX", "Brand Storytelling"],
    metrics: [
      { label: "Video Reach", value: "4,700+", note: "Views on a single drop video" },
      { label: "Engagement", value: "12%", note: "Average community engagement" },
      { label: "Addis Delivery", value: "24h", note: "Order-to-doorstep window" },
      { label: "Team Kits", value: "Min 10", note: "Custom club & corporate sets" },
    ],
    challenge: {
      heading: "A TikTok-born brand needed a real home for orders",
      description:
        "Wee's audience discovered the brand on social video, but ordering meant scattered DMs. The brand needed a storefront that matches its creator energy, presents the full range, and makes ordering feel effortless on a phone.",
      points: [
        "Products, sizes and prices lived in captions and DMs instead of one catalog.",
        "Custom team-kit requests (clubs, schools, corporates) had no structured intake.",
        "Shoppers needed confidence in local payment and fast Addis delivery.",
      ],
    },
    solution: {
      heading: "A stadium-lit storefront with a four-step order journey",
      description:
        "I translated Wee's orange-and-navy creator identity into a bold storefront: four core collections, best-seller cards with size chips and ETB pricing, and a Browse → Confirm → Pay → Receive flow built for mobile.",
      decisions: [
        {
          title: "Collection-first catalog",
          detail:
            "Jerseys, gym wear, custom team kits and training/lifestyle lines each get a dedicated entry point, with best-seller cards showing sizes and transparent ETB pricing.",
        },
        {
          title: "Custom team-kit funnel",
          detail:
            "A dedicated custom page captures club, school and corporate orders with bulk pricing, free design mock-ups and name/number printing.",
        },
        {
          title: "Local trust & payments",
          detail:
            "Telebirr, CBE Birr, bank transfer and cash-on-delivery are explained alongside a 24-hour Addis delivery promise and real customer reviews.",
        },
      ],
    },
    outcome: {
      heading: "From social drops to a dependable ordering channel",
      description:
        "The storefront gives Wee a permanent, shareable home that converts social attention into structured orders — one jersey or fifty team sets — without losing the brand's creator voice.",
      takeaways: [
        "Meeting social-commerce buyers on mobile with a clear order flow removes friction.",
        "Transparent local pricing and payment options build trust faster than polish alone.",
      ],
    },
  },
  {
    slug: "miseso-interiors",
    number: "03",
    title: "MISESO Interior Design",
    client: "MISESO (ምሰሶ) · Addis Ababa",
    year: "2026",
    role: "Web Design & Editorial Development",
    timeline: "Concept → Launch",
    category: "Real Estate & Design",
    featured: true,
    published: true,
    liveUrl: "https://mseso-interier-esign.vercel.app/",
    media: {
      coverImage: "/images/projects/miseso-interiors.webp",
      alt: "MISESO Interior Design homepage — The Pillar of Quiet Ethiopian Luxury Interiors — with founder card and project stats",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Quiet-luxury editorial site for a turnkey interior design & build studio",
    },
    theme: {
      preset: "custom",
      accentColor: "#0F6B4F",
      secondaryAccent: "#C9A24B",
      surfaceColor: "#E9F2EC",
      cardTone: "tinted",
      accentInk: "#0B4F3A",
    },
    tagline:
      "A quiet-luxury digital flagship for a turnkey interior design & build studio — from private villas to banking headquarters.",
    keyResult: "100+ completed projects · 220K+ design community",
    overview:
      "MISESO, founded by Betelhem Engida, delivers complete turnkey architecture, custom millwork and luxury interiors. I built an editorial, chapter-driven website that tells the founder's story, showcases verified projects, and lets visitors feel the studio's signature material and lighting palettes before they book a consultation.",
    stack: ["Editorial Storytelling", "Interactive Gallery", "Before/After Slider", "Material Atelier", "Consultation Funnel"],
    metrics: [
      { label: "Completed Projects", value: "100+", note: "Residences, hotels, banks & HQs" },
      { label: "Studio Team", value: "100+", note: "Architecture, engineering & finishing" },
      { label: "Addis Studios", value: "2", note: "Hayahulet Signal & Tafo" },
      { label: "Design Community", value: "220K+", note: "TikTok, Instagram, YouTube, LinkedIn" },
    ],
    challenge: {
      heading: "Quiet luxury is hard to convey on a screen",
      description:
        "MISESO's value is the feeling of a fully resolved space — architecture, joinery, lighting and styling working together. A generic portfolio grid could not communicate that discipline or the scale of a 100+ professional studio.",
      points: [
        "The founder's philosophy and the studio's structure needed a narrative, not just photos.",
        "Turnkey transformations (raw demolition to handover) had to be shown credibly.",
        "High-net-worth clients expect a calm, premium browsing experience.",
      ],
    },
    solution: {
      heading: "A chapter-based editorial with interactive material storytelling",
      description:
        "I structured the site as numbered chapters — founder & philosophy, selected works, turnkey transformation, an interactive color & lighting atelier, and eight design-build disciplines — in a restrained emerald-and-brass palette.",
      decisions: [
        {
          title: "Verified project showcase",
          detail:
            "Twelve real projects (Desalegn Hotel Lobby, Tracon Residence, Gadaa Bank, CAC International Bank, Shaggar City Mayor Office and more) presented with location, sector and scope.",
        },
        {
          title: "Before / after transformation slider",
          detail:
            "An interactive drag slider reveals raw demolition versus turnkey handover, proving the studio's site-to-sanctuary standard.",
        },
        {
          title: "Interactive color & lighting atelier",
          detail:
            "Visitors switch between signature atmospheres — Emerald & Brass, Warm Earth, Travertine & Bronze, Executive Walnut — to feel the studio's material dialogue.",
        },
      ],
    },
    outcome: {
      heading: "A flagship that matches the studio's craft",
      description:
        "The website now communicates MISESO's discipline, scale and taste in one calm experience, routing qualified visitors to private consultations at either Addis studio.",
      takeaways: [
        "Editorial structure and restraint communicate luxury better than effects.",
        "Interactive material tools help clients imagine their own space before calling.",
      ],
    },
  },
  {
    slug: "antenna-plc",
    number: "04",
    title: "Antenna PLC",
    client: "Antenna Manufacturing & Consultancy · Addis Ababa",
    year: "2026",
    role: "Web Design & B2B Development",
    timeline: "Concept → Launch",
    category: "Manufacturing & B2B",
    featured: true,
    published: true,
    liveUrl: "https://antenaplc.vercel.app/",
    media: {
      coverImage: "/images/projects/antenna-plc.webp",
      alt: "Antenna PLC homepage — Building the machines that build Ethiopia's industries — over a factory floor hero",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Industrial B2B site for an Ethiopian machinery manufacturer",
    },
    theme: {
      preset: "custom",
      accentColor: "#F5A200",
      secondaryAccent: "#123A5C",
      surfaceColor: "#FFF4DC",
      cardTone: "tinted",
      accentInk: "#8A5B00",
    },
    tagline:
      "A B2B engineering site for the company building the machines that build Ethiopia's industries.",
    keyResult: "200+ machines delivered · 8 industries served",
    overview:
      "Antenna PLC designs, fabricates and installs production equipment for Ethiopian food, cosmetics, pharmaceutical, chemical and packaging manufacturers. I built a clear, credibility-first website that explains its three service lines — industrial machines, turnkey production lines and engineering consultancy — and drives qualified quote requests.",
    stack: ["B2B Information Architecture", "Service-Line Pages", "Quote Funnel", "Trust & Affiliations", "Responsive UI"],
    metrics: [
      { label: "Machines Delivered", value: "200+", note: "Across Ethiopia" },
      { label: "Industries Served", value: "8", note: "End-to-end production" },
      { label: "Engineering", value: "11+ yrs", note: "Founded 2013, Saris Addis Ababa" },
      { label: "Local Build", value: "100%", note: "Locally engineered & supported" },
    ],
    challenge: {
      heading: "Complex industrial offerings needed a simple, credible story",
      description:
        "Factory owners evaluating a machinery partner need to understand capability, lifecycle support and total cost quickly. Antenna's depth — feasibility to commissioning to maintenance — risked being lost in a generic company page.",
      points: [
        "Three distinct service lines (machines, turnkey lines, consultancy) needed clear separation.",
        "The local-vs-imported cost and maintenance advantage had to be made tangible.",
        "B2B buyers need trust signals: affiliations, process and direct contact.",
      ],
    },
    solution: {
      heading: "A feasibility-first B2B experience with clear service lines",
      description:
        "I organized the site around the buyer's journey: what Antenna builds, why local engineering wins on cost and uptime, and how to start a project — backed by real affiliations and a direct quote line.",
      decisions: [
        {
          title: "Three service-line pathways",
          detail:
            "Industrial Machines, Turnkey Production Lines and Engineering & Consultancy each get a dedicated page tailored to that buyer's intent.",
        },
        {
          title: "The local advantage, quantified",
          detail:
            "Lower total cost, hours-not-months maintenance, custom engineering and included operator training are presented as concrete reasons to build locally.",
        },
        {
          title: "Credibility & direct contact",
          detail:
            "Professional affiliations (Fortech, HLA, MultiLink), a feasibility-first proposal promise, and a prominent call/quote line reduce B2B friction.",
        },
      ],
    },
    outcome: {
      heading: "A digital front door for Ethiopian factory projects",
      description:
        "The site positions Antenna as an engineering company that happens to manufacture machines — giving manufacturers a clear path from first inquiry to a running production line.",
      takeaways: [
        "B2B clarity and trust signals matter more than visual flourish.",
        "Structuring by buyer intent shortens the path to a qualified quote.",
      ],
    },
  },
  {
    slug: "sirano-hotel",
    number: "05",
    title: "Sirano Hotel",
    client: "Sirano Hotel · Welkite, Ethiopia",
    year: "2026",
    role: "Web Design & Booking Experience",
    timeline: "Concept → Launch",
    category: "Hospitality & Events",
    featured: true,
    published: true,
    liveUrl: "https://sirano-chi.vercel.app/",
    media: {
      coverImage: "/images/projects/sirano-hotel.webp",
      alt: "Sirano Hotel homepage with bilingual welcome, hotel exterior hero and Explore Rooms / Virtual Tour actions",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Bilingual hospitality site with room tiers and reservation flow",
    },
    theme: {
      preset: "custom",
      accentColor: "#F28C1E",
      secondaryAccent: "#FFB25E",
      surfaceColor: "#FFF1E0",
      cardTone: "tinted",
      accentInk: "#9A5400",
    },
    tagline:
      "A bilingual hospitality experience for a Welkite hotel — rooms, dining, gallery and a complete reservation flow.",
    keyResult: "45+ luxury rooms · 10K+ happy guests",
    overview:
      "Sirano Hotel blends modern luxury with traditional Ethiopian hospitality in Welkite. I built a warm, bilingual website that presents four room tiers with transparent ETB pricing, the restaurant and amenities, a filterable photo gallery, and a full booking form — so guests can explore and reserve in one place.",
    stack: ["Bilingual UI (አማርኛ / English)", "Room & Rate Cards", "Reservation Form", "Filterable Gallery", "WhatsApp Concierge"],
    metrics: [
      { label: "Luxury Rooms", value: "45+", note: "Standard to VIP suite" },
      { label: "Happy Guests", value: "10K+", note: "Since 2020" },
      { label: "Room Tiers", value: "4", note: "2,500 – 8,000 ETB / night" },
      { label: "Guest Rating", value: "4.5★", note: "Hospitality & service" },
    ],
    challenge: {
      heading: "Guests needed to see, compare and book without calling",
      description:
        "A hotel's website must do the work of a front desk: show the rooms, set rate expectations, answer amenity questions and capture a reservation — in both Amharic and English, on any device.",
      points: [
        "Room types, sizes, occupancy and nightly rates needed clear comparison.",
        "Dining, amenities and location had to be discoverable before booking.",
        "Reservations needed a structured form plus instant WhatsApp/call fallbacks.",
      ],
    },
    solution: {
      heading: "A complete stay journey from welcome to reservation",
      description:
        "I built a bilingual experience with a cinematic welcome, room cards with rates and amenities, a services grid, a restaurant menu with opening hours, a category-filtered gallery, and a reservation form with date, guest and room selection.",
      decisions: [
        {
          title: "Transparent room tiers",
          detail:
            "Standard, Deluxe, Executive Suite and VIP Suite each show size, occupancy, amenities and nightly ETB rate with a direct book action.",
        },
        {
          title: "Dining & amenities storytelling",
          detail:
            "Ethiopian and international menu highlights, coffee ceremony, and eight guest services (WiFi, parking, conference, transfer, security) are presented clearly.",
        },
        {
          title: "Reservation + concierge",
          detail:
            "A full booking form (dates, guests, room, requests) with 24-hour confirmation, plus call, email and WhatsApp concierge shortcuts.",
        },
      ],
    },
    outcome: {
      heading: "A front desk that never sleeps",
      description:
        "The site lets guests explore rooms, dining and the gallery, then reserve or message directly — extending Sirano's hospitality to every visitor before they arrive in Welkite.",
      takeaways: [
        "Transparent rates and amenities reduce pre-booking questions.",
        "Bilingual, mobile-friendly booking meets guests how they travel.",
      ],
    },
  },
  {
    slug: "king-fitness",
    number: "06",
    title: "King Fitness",
    client: "King Fitness · Adama, Ethiopia",
    year: "2026",
    role: "Web Design & Product Showcase",
    timeline: "Concept → Launch",
    category: "Manufacturing & B2B",
    featured: true,
    published: true,
    liveUrl: "https://king-fitness-rho.vercel.app/",
    media: {
      coverImage: "/images/projects/king-fitness.webp",
      alt: "King Fitness homepage — Built here, Built to outlast — with commercial strength machine hero",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Commercial gym-equipment showcase for an Ethiopian manufacturer",
    },
    theme: {
      preset: "custom",
      accentColor: "#E23B2E",
      secondaryAccent: "#FF7A45",
      surfaceColor: "#1A1114",
      cardTone: "dark",
      accentInk: "#FF6B5E",
    },
    tagline:
      "A commercial gym-equipment showcase for machines made in Adama — built here, built to outlast.",
    keyResult: "3 mm Ethiopian steel · 450 kg rated load",
    overview:
      "King Fitness manufactures commercial strength equipment in Adama for Ethiopian gym owners who refuse to compromise. I built a bold, spec-driven product site that presents the equipment range, explains the local-manufacturing advantage, and packages gym floors into clear starting-price tiers with a custom-quote flow.",
    stack: ["Product Spec Cards", "Package Pricing Tiers", "Quote Request Flow", "Owner Stories", "FAQ Section"],
    metrics: [
      { label: "Frame Steel", value: "3 mm", note: "Ethiopian commercial steel" },
      { label: "Rated Load", value: "450 kg", note: "KX Power Rack" },
      { label: "Gym Packages", value: "3", note: "Foundation · Performance · Flagship" },
      { label: "Frame Warranty", value: "12 mo", note: "On Foundation packages" },
    ],
    challenge: {
      heading: "Local equipment had to feel world-class and be easy to buy",
      description:
        "Gym owners compare against imported brands on finish, durability and support. King Fitness needed a site that proves commercial quality with real specs and makes planning a gym floor straightforward.",
      points: [
        "Equipment quality needed to be demonstrated with concrete engineering specs.",
        "Buyers needed planning-level pricing for a single machine or a full floor.",
        "The local support and downtime advantage had to be explicit.",
      ],
    },
    solution: {
      heading: "Spec-driven product cards and clear gym-floor packages",
      description:
        "I built a confident red-and-black experience: equipment cards with real specs (steel gauge, height positions, rated load), three gym packages with starting ETB prices, owner stories, and a custom-quote form.",
      decisions: [
        {
          title: "Engineering-first product cards",
          detail:
            "KX Power Rack, LP45 Leg Press and A7 Adjustable Bench each present material, adjustability and load rating — with a direct inquiry action.",
        },
        {
          title: "Packages at every scale",
          detail:
            "Foundation (from 225,000 ETB), Performance (from 485,000 ETB) and custom Flagship floors help owners plan by budget and space.",
        },
        {
          title: "Local advantage & trust",
          detail:
            "Less downtime, direct-to-maker support and floor-planning help are paired with real owner stories and a practical FAQ.",
        },
      ],
    },
    outcome: {
      heading: "A showroom that turns gym plans into quotes",
      description:
        "The site gives King Fitness a premium digital showroom where owners can compare machines, choose a package and request a tailored quote for their space.",
      takeaways: [
        "Concrete specs build more trust than adjectives for commercial equipment.",
        "Starting-price packages make a big purchase feel plannable.",
      ],
    },
  },
  {
    slug: "pedal-bikes",
    number: "07",
    title: "Pedal Bikes",
    client: "Pedal Bikes · Bole, Addis Ababa",
    year: "2026",
    role: "Web Design & Interactive Catalog",
    timeline: "Concept → Launch",
    category: "Retail & E-Commerce",
    featured: false,
    published: true,
    liveUrl: "https://pedalbikes.vercel.app/",
    media: {
      coverImage: "/images/projects/pedal-bikes.webp",
      alt: "Pedal Bikes homepage — Ride Beyond Limits — with mountain biker on a cliff above a snow-capped peak",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Adventure-driven catalog for a premium bicycle & e-mobility retailer",
    },
    theme: {
      preset: "custom",
      accentColor: "#8DC63F",
      secondaryAccent: "#B4E05F",
      surfaceColor: "#F2F8E8",
      cardTone: "tinted",
      accentInk: "#4F7A12",
    },
    tagline:
      "An adventure-driven catalog for premium mountain bikes, electric scooters and authentic Shimano gear — with an interactive build laboratory.",
    keyResult: "100% Shimano authentic · 2 Bole showrooms",
    overview:
      "Pedal Bikes ('Lovers Choice') sells European-standard mountain bikes, electric transit and genuine Shimano components across Addis Ababa and the regions. I built a catalog that highlights featured rides with real specs, explains the authenticity and service promise, and includes an interactive bike configurator that sends a custom build straight to the Telegram sales desk.",
    stack: ["Interactive Configurator", "Spec-Driven Catalog", "Telegram Sales Desk", "Showroom Locator", "Service Pages"],
    metrics: [
      { label: "Shimano", value: "100%", note: "Authentic components only" },
      { label: "Showrooms", value: "2", note: "Bora Kids Mall & Lingo Tower, Bole" },
      { label: "Regions Served", value: "10+", note: "Nationwide crated delivery" },
      { label: "E-Bike Range", value: "65 km", note: "GT Electric per charge" },
    ],
    challenge: {
      heading: "Premium bikes need proof of authenticity and a way to customize",
      description:
        "Cyclists paying for European-standard bikes worry about counterfeit components and fit. Pedal needed to prove authenticity, present real specs, and let riders configure a dream build before contacting sales.",
      points: [
        "Component authenticity (Shimano) and build quality needed to be front and center.",
        "Featured bikes required clear, comparable specifications.",
        "Enthusiasts wanted to experiment with a custom build and send it to sales.",
      ],
    },
    solution: {
      heading: "A spec-rich catalog plus an interactive spec laboratory",
      description:
        "I built category browsing (mountain, electric, kids, gear), featured-ride cards with frame/drivetrain/brake specs, and a configurator for frame color, wheels, handlebar and seat — routed to the Telegram sales desk.",
      decisions: [
        {
          title: "Featured rides with real specs",
          detail:
            "Tomax Vortex Pro, GT Electric City Cruise and Mars Kingdom Conquest each list frame material, gears, brakes and battery range.",
        },
        {
          title: "Interactive build laboratory",
          detail:
            "Riders configure wheels, frame accent, handlebar profile and seat height on the IF-Mode blueprint and send the exact build to sales via Telegram.",
        },
        {
          title: "Service & showroom trust",
          detail:
            "Expert assembly, maintenance, in-store pickup and custom import bookings are explained alongside both Bole showroom locations.",
        },
      ],
    },
    outcome: {
      heading: "A catalog that rides as well as it sells",
      description:
        "The site communicates authentic engineering, helps riders compare and configure, and connects every inquiry to a real showroom or the Telegram desk.",
      takeaways: [
        "Interactive configuration turns browsing into a qualified sales conversation.",
        "Authenticity and service details justify premium pricing.",
      ],
    },
  },
  {
    slug: "the-exclusive",
    number: "08",
    title: "The Exclusive — Dine & Wine",
    client: "The Exclusive · Bole, Addis Ababa",
    year: "2026",
    role: "Web Design & Reservation Experience",
    timeline: "Concept → Launch",
    category: "Hospitality & Events",
    featured: false,
    published: true,
    liveUrl: "https://theexclusive-liard.vercel.app/",
    media: {
      coverImage: "/images/projects/the-exclusive.webp",
      alt: "The Exclusive homepage — Leave the ordinary at the door — with sliced signature ribeye steak hero",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Fine-dining concept site with live grill, wine and reservation journey",
    },
    theme: {
      preset: "custom",
      accentColor: "#D9A441",
      secondaryAccent: "#F0C36B",
      surfaceColor: "#171310",
      cardTone: "dark",
      accentInk: "#E8B95A",
    },
    tagline:
      "A fine-dining concept experience — signature live grill, fine wine and a polished room, with a refined reservation journey.",
    keyResult: "Service nights Tue · Thu · Sat · Sun, 6–10 PM",
    overview:
      "The Exclusive is a fine-dining concept in Bole built around a signature live-station grill, a considered drinks list and Friday live saxophone. I designed a moody, editorial website that sells the evening — experience, curated menu, occasions and private dining — and guides guests to request a reservation. (Private concept; details require owner approval.)",
    stack: ["Editorial Dining Story", "Menu Showcase", "Occasion Pathways", "Reservation CTA", "Atmosphere Design"],
    metrics: [
      { label: "Service Nights", value: "4 / wk", note: "Tue · Thu · Sat · Sun" },
      { label: "Dining Hours", value: "6–10 PM", note: "Evening service" },
      { label: "Signature", value: "Live Grill", note: "Live-station fire & flavour" },
      { label: "Friday", value: "Live Sax", note: "Saxophone & fine dining" },
    ],
    challenge: {
      heading: "Selling an evening, not just a menu",
      description:
        "Fine dining is about the whole evening — food, room, service and occasion. The site had to evoke atmosphere and move guests from inspiration to a reservation request without feeling like a generic restaurant template.",
      points: [
        "The live-grill, wine and saxophone experience needed a cohesive narrative.",
        "Different occasions (date night, business lunch, private dining) needed distinct paths.",
        "A premium, moody tone had to be balanced with clear reservation actions.",
      ],
    },
    solution: {
      heading: "A moody editorial that moves from atmosphere to reservation",
      description:
        "I built a dark, gold-accented experience: the three-part Exclusive experience, curated menu selections, occasion pathways (business lunch, private & VIP, celebrations), and a clear reserve-your-table journey.",
      decisions: [
        {
          title: "Experience-led storytelling",
          detail:
            "Signature live grill, fine wine & cocktails and Friday live saxophone are presented as the pillars of the evening.",
        },
        {
          title: "Occasion pathways",
          detail:
            "Business lunch, private & VIP dining, date night and celebrations each get a tailored entry point and call-to-action.",
        },
        {
          title: "Atmosphere with intent",
          detail:
            "Dark photography, gold typography and restrained motion create a premium tone while keeping reservation CTAs unmistakable.",
        },
      ],
    },
    outcome: {
      heading: "A digital dining room that sets the tone",
      description:
        "The concept site communicates The Exclusive's elevated evening and gives guests a clear path to request a table, plan a private occasion or explore the menu.",
      takeaways: [
        "Atmosphere and clear actions can coexist in a premium dining experience.",
        "Occasion-based pathways match how guests actually decide to dine out.",
      ],
    },
  },
  {
    slug: "ava-luxury-surprise",
    number: "09",
    title: "Ava Luxury Surprise Planner",
    client: "Ava Luxury · Ethiopia",
    year: "2026",
    role: "Web Design & Booking Experience",
    timeline: "Concept → Launch",
    category: "Hospitality & Events",
    featured: false,
    published: true,
    liveUrl: "https://av-asurpriseplanner.vercel.app/",
    media: {
      coverImage: "/images/projects/ava-surprise-planner.webp",
      alt: "Ava Luxury Surprise Planner homepage — Your Surprise Perfectly Crafted — with roses, champagne and gold confetti",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Luxury surprise-planning site with packages and a four-step booking journey",
    },
    theme: {
      preset: "custom",
      accentColor: "#D9A441",
      secondaryAccent: "#F0C36B",
      surfaceColor: "#17120E",
      cardTone: "dark",
      accentInk: "#E8B95A",
    },
    tagline:
      "Ethiopia's first luxury surprise planner — bespoke proposals, birthdays and celebrations, perfectly crafted.",
    keyResult: "100+ surprises crafted · packages from 15,000 Br",
    overview:
      "Ava Luxury designs and executes high-end surprises — proposals, birthdays, anniversaries, baby showers, welcome-homes and corporate moments. I built an elegant, emotion-led website that showcases signature services, real moments, tiered packages and a four-step planning journey that ends in a booking.",
    stack: ["Emotion-Led Storytelling", "Package Tiers", "Occasion Grid", "Booking Funnel", "Social Proof"],
    metrics: [
      { label: "Surprises Crafted", value: "100+", note: "Across Ethiopia" },
      { label: "Experience", value: "5+ yrs", note: "Luxury event planning" },
      { label: "Packages", value: "4", note: "Bespoke · Silver · Gold · Platinum" },
      { label: "Occasions", value: "6", note: "Proposals to corporate farewells" },
    ],
    challenge: {
      heading: "Luxury surprises are bought on emotion and trust",
      description:
        "Clients handing over a once-in-a-lifetime moment need to feel the elegance, see proof of past surprises, understand packages, and know exactly how the planning works before they book.",
      points: [
        "The brand had to feel genuinely luxurious, not like a generic event page.",
        "Services, packages and occasions needed clear, comparable structure.",
        "Visitors needed a simple, reassuring path from idea to booking.",
      ],
    },
    solution: {
      heading: "An elegant, gold-accented journey from inspiration to booking",
      description:
        "I crafted a romantic dark-and-gold experience: three signature services, a 'Moments We Made' gallery, four packages (Bespoke, Silver from 15,000 Br, Gold from 25,000 Br, Platinum from 35,000 Br), six occasion types and a four-step how-it-works flow.",
      decisions: [
        {
          title: "Signature services & real moments",
          detail:
            "Event & surprise planning, decor & styling, and photography & film are showcased alongside real proposal, birthday and baby-shower moments.",
        },
        {
          title: "Transparent package tiers",
          detail:
            "Bespoke, Silver, Gold and Platinum packages give clients a clear starting point, with a seasonal free-floral offer to prompt booking.",
        },
        {
          title: "Four-step planning journey",
          detail:
            "Consultation → Design & Plan → Setup & Coordinate → Surprise & Celebrate, ending in a booking form and verified client words.",
        },
      ],
    },
    outcome: {
      heading: "A luxury funnel for unforgettable moments",
      description:
        "The site positions Ava as Ethiopia's first luxury surprise planner and converts inspiration into structured bookings across every celebration type.",
      takeaways: [
        "Emotion-led design with clear packages builds confidence for high-stakes moments.",
        "A visible step-by-step process reduces the anxiety of handing over a surprise.",
      ],
    },
  },
  {
    slug: "ethio-battle-boxing",
    number: "10",
    title: "Ethio Battle Boxing (EBB)",
    client: "EBB · Adama, Ethiopia",
    year: "2026",
    role: "Web Design & Product Engineering Story",
    timeline: "Concept → Launch",
    category: "Manufacturing & B2B",
    featured: false,
    published: true,
    liveUrl: "https://ethio-boxing-battle-4o4r.vercel.app/",
    media: {
      coverImage: "/images/projects/ethio-battle-boxing.webp",
      alt: "Ethio Battle Boxing homepage — Fight With Purpose — with a gold-and-black leather heavy bag hero",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Fight-gear brand site built around Ethiopian leather craftsmanship",
    },
    theme: {
      preset: "custom",
      accentColor: "#F2C230",
      secondaryAccent: "#FFE08A",
      surfaceColor: "#14110A",
      cardTone: "dark",
      accentInk: "#F5CE4F",
    },
    tagline:
      "A premium fight-gear brand site — Ethiopian full-grain leather heavy bags engineered for champions, built to endure.",
    keyResult: "2.2mm full-grain hide · 550 PSI tear strength",
    overview:
      "Ethio Battle Boxing handcrafts premium boxing and martial-arts equipment in Adama from full-grain Ethiopian leather. I built a dramatic, spec-heavy brand site that tells the craftsmanship story — material, rigging, seams and shock core — compares EBB against commercial standards, and routes wholesale and custom-gear inquiries to the factory sales team.",
    stack: ["Next.js", "React", "Spec Comparison Table", "Craftsmanship Story", "B2B Inquiry Form"],
    metrics: [
      { label: "Leather", value: "2.2 mm", note: "Full-grain Ethiopian hide" },
      { label: "Tear Strength", value: "550 PSI", note: "High-density fiber matrix" },
      { label: "Rigging Load", value: "400 lbs", note: "360° steel swivel assembly" },
      { label: "Shock Absorption", value: "98%", note: "Multi-density EVA core" },
    ],
    challenge: {
      heading: "Proving Ethiopian leather craft against global brands",
      description:
        "Fight gyms and pro fighters judge bags on durability, hardware and feel. EBB needed to demonstrate engineering-grade quality — not just claim it — and capture wholesale and custom-branding orders.",
      points: [
        "Material and construction quality needed concrete, comparable specs.",
        "The Ethiopian craftsmanship story had to feel premium and credible.",
        "Gym fitouts and custom-branded gear needed a structured inquiry path.",
      ],
    },
    solution: {
      heading: "An anatomy-of-unbreakable-gear narrative with hard specs",
      description:
        "I built a gold-on-black experience: product lines (heavy bags, sand bags, custom gear), a four-part Pro Series architecture (surface, hardware, seams, shock core), a spec comparison versus commercial bags, champion testimonials and a factory inquiry form.",
      decisions: [
        {
          title: "Engineering specification breakdown",
          detail:
            "2.2mm full-grain hide, 360° steel rigging, quad-stitched seams and a multi-density impact core are presented with measurable ratings.",
        },
        {
          title: "EBB vs commercial standard",
          detail:
            "A side-by-side comparison table makes the durability and material advantage instantly scannable for gym buyers.",
        },
        {
          title: "Factory-direct inquiry funnel",
          detail:
            "Wholesale/gym fitout, custom gear, specs/warranty and general inquiries route to the Adama factory with a 24-hour response promise.",
        },
      ],
    },
    outcome: {
      heading: "A brand site that hits as hard as the product",
      description:
        "The site positions EBB as a world-class Ethiopian fight-gear maker, giving gyms and fighters the specs and confidence to order wholesale or custom equipment.",
      takeaways: [
        "Hard specs and comparison tables persuade technical B2B buyers.",
        "A strong craft narrative elevates a local manufacturer to global stature.",
      ],
    },
  },
  {
    slug: "refenti-apartments",
    number: "11",
    title: "REFENTI Apartments",
    client: "REFENTI · Bole Bulbula, Addis Ababa",
    year: "2026",
    role: "Web Design & Real-Estate Showcase",
    timeline: "Concept → Launch",
    category: "Real Estate & Design",
    featured: false,
    published: true,
    liveUrl: "https://refenti.vercel.app/",
    media: {
      coverImage: "/images/projects/refenti-apartments.webp",
      alt: "REFENTI Apartments homepage with twilight architectural rendering and Explore Apartments / Contact actions",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Luxury residential development showcase in Bole Bulbula",
    },
    theme: {
      preset: "custom",
      accentColor: "#E8B923",
      secondaryAccent: "#F5D05A",
      surfaceColor: "#FBF5E3",
      cardTone: "tinted",
      accentInk: "#8A6D00",
    },
    tagline:
      "A luxury residential showcase for REFENTI Apartments — spirited living in Bole Bulbula, in partnership with Somerset Residencies.",
    keyResult: "92 apartments · 13,000 m² living space",
    overview:
      "REFENTI is a luxury apartment development in Bole Bulbula, partnered with Somerset Residencies (The Ascott Limited). I built an elegant real-estate showcase that presents the development's scale, world-class amenities, commercial space and prime location, and captures buy/rent/commercial inquiries and tour requests.",
    stack: ["Development Showcase", "Amenities Grid", "Location & Directions", "Inquiry & Tour Form", "Newsletter Capture"],
    metrics: [
      { label: "Apartments", value: "92", note: "Phase one residences" },
      { label: "Living Space", value: "13,000 m²", note: "Residential area" },
      { label: "Commercial", value: "10,000 m²", note: "Retail & dining space" },
      { label: "Parking", value: "200+", note: "Secure basement cars" },
    ],
    challenge: {
      heading: "Selling a lifestyle and a development before it is fully built",
      description:
        "Prospective residents and commercial tenants need to grasp the scale, amenities, partnership credibility and location of a development — and take a concrete next step (buy, rent, lease or tour).",
      points: [
        "The development's size, phases and Somerset partnership needed clear presentation.",
        "Amenities and commercial space had to sell the lifestyle, not just floor plans.",
        "Different intents (buying, renting, commercial, touring) needed one clean inquiry path.",
      ],
    },
    solution: {
      heading: "An elegant development story with a multi-intent inquiry funnel",
      description:
        "I built a refined gold-and-white showcase: the Somerset partnership and development scale, a world-class amenities grid, commercial and location sections, a gallery, and an inquiry form covering buying, renting, commercial space and scheduling a tour.",
      decisions: [
        {
          title: "Scale & partnership credibility",
          detail:
            "92 apartments, 13,000 m² living and 10,000 m² commercial are presented alongside the Somerset / Ascott partnership (700+ properties, 30+ countries).",
        },
        {
          title: "Amenities that sell the lifestyle",
          detail:
            "Wellness center, co-working, hypermarket, rooftop pool, members club, concierge and 200+ car parking are showcased as daily-life benefits.",
        },
        {
          title: "Location & multi-intent inquiries",
          detail:
            "Bole Bulbula's airport proximity and neighborhood context are paired with a single form for buying, renting, commercial space and tours.",
        },
      ],
    },
    outcome: {
      heading: "A digital sales gallery for a rising neighborhood",
      description:
        "The site communicates REFENTI's scale, lifestyle and credibility, turning interest into structured inquiries and scheduled tours.",
      takeaways: [
        "Lifestyle and partnership credibility de-risk a pre-completion purchase.",
        "One multi-intent form captures every kind of prospect cleanly.",
      ],
    },
  },
  {
    slug: "nor-international-hotel",
    number: "12",
    title: "NOR International Hotel",
    client: "NOR International Hotel · Ethiopia",
    year: "2026",
    role: "Web App Design & Development",
    timeline: "Concept → Launch",
    category: "Hospitality & Events",
    featured: false,
    published: true,
    liveUrl: "https://norhotel.arkeonethiopia.com/",
    media: {
      coverImage: "/images/projects/nor-hotel.svg",
      alt: "NOR International Hotel digital menu experience — branded cover placeholder",
      fit: "cover",
      focalPoint: "center",
      frameStyle: "browser",
      surfaceTone: "warm",
      caption: "Digital dining-menu web app (cover placeholder — upload a live screenshot from the Admin Panel)",
    },
    theme: {
      preset: "custom",
      accentColor: "#C46A2B",
      secondaryAccent: "#E89B5C",
      surfaceColor: "#F8EEE4",
      cardTone: "tinted",
      accentInk: "#8A4515",
    },
    tagline:
      "A digital dining-menu web app for NOR International Hotel — browse, search and save favorites across the full kitchen.",
    keyResult: "90+ menu items · 13 categories · live ETB pricing",
    overview:
      "NOR International Hotel needed a modern digital menu guests can browse on their phones. I built a fast menu web app with category filtering, search, live ETB pricing and a personal favorites list — covering everything from traditional derek tibs and kitfo to pizza, burgers, juices and hot drinks.",
    stack: ["Menu Web App", "Category Filtering", "Live Search", "Favorites / Saved Items", "Mobile-First UX"],
    metrics: [
      { label: "Menu Items", value: "90+", note: "Across the full kitchen" },
      { label: "Categories", value: "13", note: "Traditional to hot drinks" },
      { label: "Pricing", value: "ETB", note: "Live, item-level prices" },
      { label: "Favorites", value: "Saved", note: "Personal guest favorites" },
    ],
    challenge: {
      heading: "A paper menu could not keep up with the kitchen",
      description:
        "Guests wanted to browse the full offering quickly on their phones, find dishes by category, see current prices and remember what they loved — without waiting for a printed menu.",
      points: [
        "A large, diverse menu needed fast category navigation and search.",
        "Prices needed to stay current and visible per item.",
        "Guests wanted a way to save favorites for their next visit.",
      ],
    },
    solution: {
      heading: "A fast, searchable digital menu with personal favorites",
      description:
        "I built a mobile-first menu app with 13 categories (breakfast, traditional foods, beef/chicken/fish, pasta/rice, pizza, burgers, juices, shakes, cakes, hot drinks and more), instant search, clear ETB pricing and a 'Your Favorites' saved-items experience.",
      decisions: [
        {
          title: "Category-first browsing",
          detail:
            "Thirteen filterable categories let guests jump straight to traditional dishes, grill, pizza, juices or hot drinks.",
        },
        {
          title: "Search & live pricing",
          detail:
            "Instant search across 90+ items with item-level ETB prices keeps the menu accurate and scannable.",
        },
        {
          title: "Personal favorites",
          detail:
            "Guests save dishes to 'Your Favorites' for quick reordering on their next visit.",
        },
      ],
    },
    outcome: {
      heading: "The whole kitchen in every guest's pocket",
      description:
        "The digital menu speeds up ordering, keeps pricing current and gives guests a personal, reusable dining experience.",
      takeaways: [
        "Category + search + favorites is the right pattern for large menus.",
        "Mobile-first digital menus reduce friction for both guests and staff.",
      ],
    },
  },
  {
    slug: "spring-of-saints",
    number: "13",
    title: "Spring of Saints Sunday School",
    client: "Felege Kidusan · Ethiopian Orthodox Tewahdo Church",
    year: "2026",
    role: "Web Design & Community Platform",
    timeline: "Concept → Launch",
    category: "Education & Community",
    featured: false,
    published: true,
    liveUrl: "https://felegekidusan.com/",
    media: {
      coverImage: "/images/projects/spring-of-saints.webp",
      alt: "Spring of Saints Sunday School homepage with Amharic headline, mission section and program highlights",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "dark",
      caption: "Bilingual Sunday-school site with programs, schedule and child registration",
    },
    theme: {
      preset: "custom",
      accentColor: "#8E1B1B",
      secondaryAccent: "#E8B923",
      surfaceColor: "#F7E9E4",
      cardTone: "tinted",
      accentInk: "#6E1414",
    },
    tagline:
      "A bilingual community platform for an Ethiopian Orthodox Sunday school — nurturing young souls in faith, language and heritage.",
    keyResult: "3 age programs · Ge'ez & Amharic · weekly schedule",
    overview:
      "Spring of Saints (Felege Kidusan) Sunday School nurtures children in the teachings of the Ethiopian Orthodox Tewahdo Church. I built a warm, bilingual website that presents the mission, three age-group programs, the weekly schedule, teachers and gallery — and lets parents register their children online.",
    stack: ["Bilingual UI (አማርኛ / English)", "Program & Schedule Pages", "Registration Form", "Community Gallery", "Accessible Design"],
    metrics: [
      { label: "Age Programs", value: "3", note: "Little Lambs · Young Disciples · Teens" },
      { label: "Languages", value: "2", note: "Ge'ez & Amharic scripture study" },
      { label: "Weekly Sessions", value: "3", note: "Sunday · Wednesday · Saturday" },
      { label: "Ages Served", value: "4–18", note: "Children & youth ministry" },
    ],
    challenge: {
      heading: "A faith community needed a clear, welcoming digital home",
      description:
        "Parents needed to understand the school's mission, age-appropriate programs, weekly schedule and teachers — and register their children — in a respectful, accessible experience that honors the church's heritage.",
      points: [
        "Programs for different ages (4–6, 7–12, 13–18) needed clear separation.",
        "The weekly schedule and teacher team had to be easy to find.",
        "Registration needed to be simple for parents, in Amharic and English.",
      ],
    },
    solution: {
      heading: "A warm, heritage-respecting site with a parent registration flow",
      description:
        "I built a maroon-and-gold bilingual experience: mission and pillars (biblical education, cultural heritage, community), three age programs with curricula, a detailed weekly schedule, teacher profiles, a gallery and a child-registration form.",
      decisions: [
        {
          title: "Age-group program structure",
          detail:
            "Little Lambs (4–6), Young Disciples (7–12) and Teen Ministry (13–18) each list their curriculum and formation focus.",
        },
        {
          title: "Schedule & teachers",
          detail:
            "Sunday, Wednesday and Saturday sessions are detailed hour-by-hour, alongside the teacher team and their roles.",
        },
        {
          title: "Parent registration",
          detail:
            "A simple registration form (guardian, child, age, phone) with contact details and office hours makes enrollment approachable.",
        },
      ],
    },
    outcome: {
      heading: "A digital home for a growing faith community",
      description:
        "The site gives families a clear, welcoming path to learn about the school and register their children, while honoring the church's language and heritage.",
      takeaways: [
        "Respectful, accessible design serves faith communities of all ages.",
        "Clear programs and a simple registration form grow enrollment.",
      ],
    },
  },
  {
    slug: "grace-diamond",
    number: "14",
    title: "Grace Diamond",
    client: "Grace Diamond · Fine Jewelry",
    year: "2026",
    role: "Web Design & Luxury E-Commerce",
    timeline: "Concept → Launch",
    category: "Retail & E-Commerce",
    featured: false,
    published: true,
    media: {
      coverImage: "/images/projects/grace-diamond.webp",
      alt: "Grace Diamond homepage — Discover Your Brilliance — with diamond ring hero and engagement, couple and earring collections",
      fit: "cover",
      focalPoint: "top",
      frameStyle: "browser",
      surfaceTone: "midnight",
      caption: "Luxury diamond & jewelry concept storefront (illustrative products)",
    },
    theme: {
      preset: "custom",
      accentColor: "#1E3A5F",
      secondaryAccent: "#7FA8C9",
      surfaceColor: "#E9EFF5",
      cardTone: "tinted",
      accentInk: "#16304F",
    },
    tagline:
      "A luxury diamond storefront where internationally graded natural and lab-grown diamonds become symbols of unforgettable moments.",
    keyResult: "3 signature collections · natural & lab-grown diamonds",
    overview:
      "Grace Diamond is a fine-jewelry concept built around internationally graded natural and lab-grown diamonds. I designed a refined, navy-and-silver storefront that presents signature collections — engagement rings, couple rings and diamond earrings — alongside customization, diamond education and a private consultation journey. (Private concept; illustrative products.)",
    stack: ["Luxury Storefront UI", "Collection Cards", "Customization Journey", "Diamond Education", "Consultation Booking"],
    metrics: [
      { label: "Collections", value: "3", note: "Engagement · Couple · Earrings" },
      { label: "Diamond Types", value: "2", note: "Natural & lab-grown" },
      { label: "Grading", value: "Int'l", note: "Internationally graded stones" },
      { label: "Consultation", value: "Private", note: "Book-a-visit journey" },
    ],
    challenge: {
      heading: "Diamonds are bought on trust, education and emotion",
      description:
        "A jewelry buyer needs to trust grading, understand natural vs lab-grown, browse collections easily and feel guided toward a personal consultation — all within a genuinely luxurious interface.",
      points: [
        "Natural and lab-grown diamonds needed clear, trustworthy education.",
        "Signature collections had to be browsable and aspirational.",
        "High-value purchases need a personal consultation path, not just a cart.",
      ],
    },
    solution: {
      heading: "A refined navy-and-silver storefront with a consultation journey",
      description:
        "I built an elegant experience: a 'Discover Your Brilliance' hero, three collection cards (engagement rings, couple rings, diamond earrings), customization and diamonds sections, and a 'My Consultation' / book-a-visit flow.",
      decisions: [
        {
          title: "Collection-first browsing",
          detail:
            "Engagement rings, couple rings and diamond earrings are presented as distinct, aspirational collection entry points.",
        },
        {
          title: "Diamond education & trust",
          detail:
            "Natural vs lab-grown and international grading are explained to build confidence before a high-value purchase.",
        },
        {
          title: "Private consultation funnel",
          detail:
            "A 'My Consultation' and book-a-visit journey guides serious buyers toward a personal appointment.",
        },
      ],
    },
    outcome: {
      heading: "A luxury concept ready for a jewelry brand",
      description:
        "The concept demonstrates how a diamond brand can combine education, aspirational collections and a personal consultation path in one refined storefront.",
      takeaways: [
        "Education and trust are the foundation of high-value jewelry e-commerce.",
        "A consultation-first funnel suits purchases that deserve a personal touch.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
