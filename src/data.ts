import { ColorPreset, FontPreset, WebsiteData, Section, WidgetElement } from "./types";

export const COLOR_PRESETS: ColorPreset[] = [
  {
    name: "Cosmic Slate (Default)",
    primary: "#000000",
    secondary: "#09090B",
    surface: "#111827",
    accent: "#4F46E5",
    secondaryAccent: "#06B6D4",
    success: "#10B981",
    background: "#020205",
    text: "#FFFFFF",
    secondaryText: "#A1A1AA"
  },
  {
    name: "Neon Cyber",
    primary: "#05050A",
    secondary: "#0D0D18",
    surface: "#16162C",
    accent: "#EC4899",
    secondaryAccent: "#06B6D4",
    success: "#10B981",
    background: "#02000B",
    text: "#FFFFFF",
    secondaryText: "#94A3B8"
  },
  {
    name: "Amber Warmth",
    primary: "#0C0A09",
    secondary: "#1C1917",
    surface: "#292524",
    accent: "#F59E0B",
    secondaryAccent: "#D97706",
    success: "#10B981",
    background: "#080706",
    text: "#FAFAF9",
    secondaryText: "#D6D3D1"
  },
  {
    name: "Emerald Deep",
    primary: "#022C22",
    secondary: "#064E3B",
    surface: "#065F46",
    accent: "#10B981",
    secondaryAccent: "#34D399",
    success: "#059669",
    background: "#011611",
    text: "#ECFDF5",
    secondaryText: "#A7F3D0"
  },
  {
    name: "Sunset Luxury",
    primary: "#000000",
    secondary: "#1A1A1A",
    surface: "#262626",
    accent: "#FBBF24",
    secondaryAccent: "#F59E0B",
    success: "#10B981",
    background: "#080808",
    text: "#FAFAFA",
    secondaryText: "#D4D4D4"
  },
  {
    name: "Ethereal Mint",
    primary: "#0B1513",
    secondary: "#122520",
    surface: "#1B3931",
    accent: "#5EEAD4",
    secondaryAccent: "#2DD4BF",
    success: "#10B981",
    background: "#040908",
    text: "#F0FDFA",
    secondaryText: "#99F6E4"
  }
];

export const FONT_PRESETS: FontPreset[] = [
  {
    name: "Tech Modern",
    heading: "Space Grotesk",
    body: "Inter",
    category: "Geometric Sans"
  },
  {
    name: "Editorial Elegance",
    heading: "Playfair Display",
    body: "Plus Jakarta Sans",
    category: "Serif + Sans-Serif"
  },
  {
    name: "Futuristic Soft",
    heading: "Outfit",
    body: "Inter",
    category: "Modern Sans"
  },
  {
    name: "Brutalist Developer",
    heading: "JetBrains Mono",
    body: "Inter",
    category: "Monospace + Sans"
  }
];

// Helper to generate IDs
const genId = () => Math.random().toString(36).substring(2, 9);

export const TEMPLATES: Record<string, WebsiteData> = {
  business: {
    id: "template-business",
    name: "Fintech Nexus",
    metadata: {
      title: "Nexus Finance - The Intelligent Yield Layer",
      description: "Scale your investments on the world's most robust digital asset infrastructure.",
      seoKeywords: ["fintech", "investing", "nexus", "yield", "digital-asset"]
    },
    theme: {
      primary: "#000000",
      secondary: "#09090B",
      surface: "#111827",
      accent: "#4F46E5",
      secondaryAccent: "#06B6D4",
      success: "#10B981",
      background: "#020205",
      text: "#FFFFFF",
      secondaryText: "#A1A1AA",
      borderRadius: "20px",
      fontFamily: "Space Grotesk",
      shadowSize: "premium",
      glassmorphism: true
    },
    sections: [
      {
        id: "nexus-hero",
        type: "hero",
        title: "The Intelligent Yield Layer For Digital Assets.",
        subtitle: "Maximize rewards, secure custody, and optimize asset allocations automatically using industry-standard yield routers.",
        styling: { paddingY: "py-24", bgColor: "#020205" },
        widgets: [
          {
            id: genId(),
            type: "heading",
            content: "✦ THE NEXT GEN FINTECH ENGINE",
            styling: { alignment: "center", fontSize: "text-sm", fontWeight: "font-semibold", textColor: "text-accent" }
          },
          {
            id: genId(),
            type: "heading",
            content: "Intelligent Yield. Zero Friction.",
            styling: { alignment: "center", fontSize: "text-5xl", fontWeight: "font-bold", textColor: "text-white" }
          },
          {
            id: genId(),
            type: "text",
            content: "Welcome to Nexus. The secure sandbox where leading financial creators scale investment models with sub-millisecond execution.",
            styling: { alignment: "center", fontSize: "text-lg", textColor: "text-secondaryText", marginY: "my-4" }
          },
          {
            id: genId(),
            type: "button",
            content: { label: "Initialize Core Portfolio", target: "#pricing" },
            styling: { alignment: "center", bgColor: "bg-accent", textColor: "text-white", borderRadius: "rounded-xl" }
          }
        ]
      },
      {
        id: "nexus-features",
        type: "features",
        title: "Engineered For Peak Performance",
        subtitle: "Discover high-frequency yield algorithms wrapped in a fully auditable compliance shield.",
        styling: { paddingY: "py-16", bgColor: "#09090B" },
        widgets: [
          {
            id: genId(),
            type: "accordion",
            content: [
              { title: "Quantum Routing Protocol", content: "Splits capital dynamically across validated smart vaults to ensure optimal gains and minimal impairment loss." },
              { title: "Institutional Custody Shield", content: "Secured with multi-signature key configurations and bank-grade HSM modules for maximum asset containment." },
              { title: "Real-time Auditable Logs", content: "Every transaction, return routing, and allocation adjustment is recorded permanently in a cryptographic ledger." }
            ],
            styling: { marginY: "my-4" }
          }
        ]
      },
      {
        id: "nexus-pricing",
        type: "pricing",
        title: "Select Your Growth Tier",
        subtitle: "Simple, transparent, volume-based options for active managers and individual creators.",
        styling: { paddingY: "py-16", bgColor: "#020205" },
        widgets: [
          {
            id: genId(),
            type: "pricing-table",
            content: [
              { name: "Starter Core", price: "$0", period: "free forever", features: ["1 Actively Monitored Portfolio", "Daily Reward Compounders", "Basic Auditable Ledger", "Standard Local Exports"] },
              { name: "Sovereign Pro", price: "$49", period: "per month", features: ["Unlimited Custom Portfolios", "Sub-second Yield Routers", "Multi-sig Guard Security", "24/7 Fast Help Support"], popular: true },
              { name: "Enterprise Prime", price: "$199", period: "per month", features: ["Dedicated Private Server", "Custom Ingress Endpoints", "Custom Regulatory Reporting", "SLA Speed Guarantee"] }
            ],
            styling: { marginY: "my-6" }
          }
        ]
      }
    ]
  },
  portfolio: {
    id: "template-portfolio",
    name: "Aria Thorne",
    metadata: {
      title: "Aria Thorne | Digital Experience Architect",
      description: "Interactive designer crafting high-contrast visual portfolios for elite technology products.",
      seoKeywords: ["designer", "aria-thorne", "portfolio", "creative", "threejs", "webgl"]
    },
    theme: {
      primary: "#000000",
      secondary: "#0D0A16",
      surface: "#1A152A",
      accent: "#8B5CF6",
      secondaryAccent: "#EC4899",
      success: "#10B981",
      background: "#03010A",
      text: "#F5F3FF",
      secondaryText: "#C4B5FD",
      borderRadius: "32px",
      fontFamily: "Outfit",
      shadowSize: "premium",
      glassmorphism: true
    },
    sections: [
      {
        id: "aria-hero",
        type: "hero",
        title: "Crafting High-Contrast Digital Architecture.",
        subtitle: "Hi, I'm Aria. I fuse dark space aesthetics with fluid motion to build digital experiences that stick.",
        styling: { paddingY: "py-24", bgColor: "#03010A" },
        widgets: [
          {
            id: genId(),
            type: "heading",
            content: "✦ INTERACTIVE DESIGN PARTNER",
            styling: { alignment: "center", fontSize: "text-sm", textColor: "text-secondaryAccent" }
          },
          {
            id: genId(),
            type: "heading",
            content: "Aria Thorne",
            styling: { alignment: "center", fontSize: "text-6xl", fontWeight: "font-bold", textColor: "text-white" }
          },
          {
            id: genId(),
            type: "text",
            content: "Bridging the gap between creative visual chaos and flawless performance code.",
            styling: { alignment: "center", fontSize: "text-lg", textColor: "text-secondaryText", marginY: "my-4" }
          },
          {
            id: genId(),
            type: "button",
            content: { label: "Discuss Your Project", target: "#contact" },
            styling: { alignment: "center", bgColor: "bg-accent", textColor: "text-white", borderRadius: "rounded-xl" }
          }
        ]
      },
      {
        id: "aria-gallery",
        type: "gallery",
        title: "Selected Showcases",
        subtitle: "A direct look into recent projects launched for software leaders.",
        styling: { paddingY: "py-16", bgColor: "#0D0A16" },
        widgets: [
          {
            id: genId(),
            type: "timeline",
            content: [
              { title: "Project Chronos (2026)", description: "Brand design, WebGL motion interactions, and visual layout systems for a smart scheduling software startup." },
              { title: "Spectra Workspace (2025)", description: "Designed the absolute user interface and widget dashboards for a collaborative enterprise hub." },
              { title: "Aura Commerce (2024)", description: "Complete creative overhaul of a high-end streetwear ecommerce platform resulting in 82% higher interaction retention." }
            ],
            styling: { marginY: "my-4" }
          }
        ]
      }
    ]
  },
  agency: {
    id: "template-agency",
    name: "Helix Studio",
    metadata: {
      title: "Helix Studio - Elite Creative Collective",
      description: "We design and build breathtaking digital platforms that command attention.",
      seoKeywords: ["agency", "design", "development", "helix", "interactive"]
    },
    theme: {
      primary: "#000000",
      secondary: "#0A0A0A",
      surface: "#1A1A1A",
      accent: "#3B82F6",
      secondaryAccent: "#10B981",
      success: "#10B981",
      background: "#020202",
      text: "#F3F4F6",
      secondaryText: "#9CA3AF",
      borderRadius: "16px",
      fontFamily: "Space Grotesk",
      shadowSize: "md",
      glassmorphism: true
    },
    sections: [
      {
        id: "helix-hero",
        type: "hero",
        title: "We Shape The Future Of Interactive Brands.",
        subtitle: "We collaborate with ambitious innovators to craft design systems and platforms that resonate globally.",
        styling: { paddingY: "py-24", bgColor: "#020202" },
        widgets: [
          {
            id: genId(),
            type: "heading",
            content: "HELIX INTERACTIVE",
            styling: { alignment: "left", fontSize: "text-xs", fontWeight: "font-semibold", textColor: "text-accent" }
          },
          {
            id: genId(),
            type: "heading",
            content: "Breathtaking Digital Products.",
            styling: { alignment: "left", fontSize: "text-5xl", fontWeight: "font-bold", textColor: "text-white" }
          },
          {
            id: genId(),
            type: "text",
            content: "We translate complex software systems into intuitive, high-speed, and deeply interactive web products.",
            styling: { alignment: "left", fontSize: "text-lg", textColor: "text-secondaryText", marginY: "my-4" }
          }
        ]
      }
    ]
  }
};

// Add fallback/empty default structures for other templates so clicking them generates layouts dynamically
const CATEGORIES_LIST = [
  "business", "portfolio", "agency", "startup", "restaurant",
  "ecommerce", "education", "medical", "real_estate", "personal_blog",
  "creative", "photography"
];

// Let's create a beautiful generic template generator based on category names
export function getTemplateForCategory(category: string): WebsiteData {
  const norm = category.toLowerCase().replace(/\s+/g, "_");
  if (TEMPLATES[norm]) {
    return TEMPLATES[norm];
  }

  // Create highly tailored category layouts dynamically!
  const isDark = true;
  const accentColor = norm === "restaurant" ? "#F59E0B" : norm === "medical" ? "#06B6D4" : norm === "photography" ? "#EC4899" : "#4F46E5";
  const titleMap: Record<string, string> = {
    startup: "SaaS Launchpad for Fast Creators.",
    restaurant: "Gourmet Flavors, Framed Elegantly.",
    ecommerce: "Luxury Apparel, Instantly Shoppable.",
    education: "Smarter Learning for Dynamic Thinkers.",
    medical: "Patient-First Modern Clinical Care.",
    real_estate: "Curated Luxury Estates & Penthouses.",
    personal_blog: "Thoughts on Digital Sovereignty.",
    creative: "Original Assets. Infinite Canvas.",
    photography: "Aetherial Visuals & Light Mastery."
  };

  const defaultTitle = titleMap[norm] || `${category} Creative Launch.`;

  return {
    id: `template-${norm}`,
    name: `${category.charAt(0).toUpperCase() + category.slice(1)} Canvas`,
    metadata: {
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} | Premium Showcase`,
      description: `A fully modular ${category} website created with Buildora.`,
      seoKeywords: [norm, "buildora", "launch", "responsive"]
    },
    theme: {
      primary: "#000000",
      secondary: "#09090B",
      surface: "#111827",
      accent: accentColor,
      secondaryAccent: "#06B6D4",
      success: "#10B981",
      background: "#03000A",
      text: "#FFFFFF",
      secondaryText: "#A1A1AA",
      borderRadius: "20px",
      fontFamily: norm === "restaurant" ? "Playfair Display" : "Outfit",
      shadowSize: "premium",
      glassmorphism: true
    },
    sections: [
      {
        id: "gen-hero",
        type: "hero",
        title: defaultTitle,
        subtitle: `Launch your dedicated ${category} hub with beautiful responsive widgets, fast page loads, and highly intuitive layouts.`,
        styling: { paddingY: "py-20", bgColor: "#03000A" },
        widgets: [
          {
            id: genId(),
            type: "heading",
            content: `✦ ${category.toUpperCase()} WORKSPACE`,
            styling: { alignment: "center", fontSize: "text-xs", textColor: "text-accent" }
          },
          {
            id: genId(),
            type: "heading",
            content: defaultTitle,
            styling: { alignment: "center", fontSize: "text-4xl", fontWeight: "font-bold", textColor: "text-white" }
          },
          {
            id: genId(),
            type: "text",
            content: "Fully responsive, customizable blocks built with absolute fidelity.",
            styling: { alignment: "center", fontSize: "text-base", textColor: "text-secondaryText", marginY: "my-4" }
          },
          {
            id: genId(),
            type: "button",
            content: { label: "Get Started Instantly", target: "#features" },
            styling: { alignment: "center", bgColor: "bg-accent", textColor: "text-white", borderRadius: "rounded-xl" }
          }
        ]
      }
    ]
  };
}

export const DOCS_SECTIONS = [
  {
    title: "Getting Started",
    items: [
      { slug: "introduction", title: "Introduction", content: "Welcome to **Buildora**, the high-performance SaaS-quality website builder. Buildora runs entirely in your browser with zero signups or setup overhead, automatically saving all designs to your client-side Local Storage. Our generator runs on top-tier Google Gemini Models, crafting flawless code frameworks in seconds." },
      { slug: "workspace-layout", title: "Workspace Layout", content: "The Buildora interface features a tri-fold structural layout:\n- **Left Sidebar**: Drag-and-drop widget panel (headings, accordions, pricing cards, maps, timelines, form inputs).\n- **Center Stage**: Live responsive canvas supporting pixel-perfect alignment and multi-device preview switching (Desktop, Laptop, Tablet, Mobile).\n- **Right Sidebar**: Instant properties editing panel (typography sizing, precise margins, padding configurations, gradient fills, and shadow levels)." }
    ]
  },
  {
    title: "AI Assisted Editing",
    items: [
      { slug: "ai-website", title: "AI Website Generator", content: "To generate a custom website model, click the **AI Assistant** button inside the top control bar. Input a short natural prompt like *'A vintage bakery in Paris'* or *'Cyberpunk software startup'*. The AI model will dynamically calculate beautiful brand colors, pairing typography, structured copy, feature grids, and pricing tiers instantly on your canvas." },
      { slug: "ai-rewrite", title: "AI Copywriter & Rewrite", content: "Select any textual widget inside the editor canvas. In the properties panel, activate **AI Copywriter**. You can choose to:\n- **Improve**: Punch up the vocabulary and impact.\n- **Shorten**: Trim the paragraph down to the core message.\n- **Expand**: Add friendly context or persuasive bullet points.\n- **Tone Adjust**: Alternate between highly professional or warm, energetic tones." }
    ]
  },
  {
    title: "Export & Production Build",
    items: [
      { slug: "download-code", title: "Downloading Complete Code", content: "Buildora outputs clean, optimized production-ready blocks. Click **Export Website** to choose:\n- **Full HTML/CSS/JS Package**: A single self-contained document styled with high-performance Tailwind CSS, instantly hostable on Netlify, Vercel, or GitHub Pages.\n- **Next.js React Bundle**: Ready-to-paste App Router component code matching the exact state of your canvas, including all Framer Motion trigger states and Lucide Icons.\n- **Backup Configuration**: Saves the complete JSON layout so you can import it on other systems." },
      { slug: "screenshots", title: "PDF & Image Captures", content: "You can download immediate high-contrast screenshot assets directly from the editor:\n- **PNG Screenshot**: Triggers client-side rasterization of the canvas.\n- **PDF Screenshot**: Generates a beautiful vector PDF file suitable for design pitches, offline mockups, or print-ready client presentations." }
    ]
  }
];

export const RESOURCES_LIST = [
  {
    id: "res-1",
    title: "Elite UI Glassmorphism Kit",
    type: "Design Asset",
    description: "A comprehensive Figma-inspired set of transparent cards, glowing borders, and floating blur settings optimized for dark luxury websites.",
    size: "14.2 MB",
    downloadable: true
  },
  {
    id: "res-2",
    title: "Next.js Tailwind Template Router",
    type: "Code Boilerplate",
    description: "A pre-configured next.js project skeleton configured with Tailwind CSS v4, Framer Motion transitions, and Lucide icons corresponding with Buildora exports.",
    size: "1.8 MB",
    downloadable: true
  },
  {
    id: "res-3",
    title: "SEO Optimization Master Checklist",
    type: "Guide PDF",
    description: "Learn how to structure section tags, headings hierarchy, meta descriptions, and image alt tags to score a perfect 100 on Google Lighthouse.",
    size: "4.5 MB",
    downloadable: true
  }
];
