export type WidgetType =
  | "heading"
  | "text"
  | "button"
  | "image"
  | "video"
  | "divider"
  | "spacer"
  | "form-input"
  | "form-textarea"
  | "form-checkbox"
  | "form-dropdown"
  | "accordion"
  | "tabs"
  | "pricing-table"
  | "testimonials"
  | "faq"
  | "countdown"
  | "progress-bar"
  | "chart"
  | "timeline"
  | "map"
  | "social-icons"
  | "html-embed"
  | "canvas-area";

export interface WidgetElement {
  id: string;
  type: WidgetType;
  content: any; // Context-dependent data (e.g. text, url, dropdown list)
  styling: {
    paddingX?: string; // e.g., "px-4"
    paddingY?: string; // e.g., "py-2"
    marginX?: string;
    marginY?: string;
    fontSize?: string; // e.g., "text-lg"
    fontWeight?: string; // e.g., "font-semibold"
    textColor?: string;
    bgColor?: string;
    borderColor?: string;
    borderRadius?: string; // e.g., "rounded-xl"
    borderWidth?: string;
    shadow?: string; // e.g., "shadow-lg"
    alignment?: "left" | "center" | "right" | "justify";
    opacity?: number;
    gradient?: string;
    animation?: string; // e.g., "fade-in"
    width?: string; // e.g., "w-full"
    height?: string;
  };
  locked?: boolean;
  hidden?: boolean;
}

export interface Section {
  id: string;
  type: "hero" | "features" | "pricing" | "testimonials" | "faq" | "gallery" | "services" | "contact" | "footer" | "stats" | "timeline" | "blog" | "cta" | "newsletter" | "custom";
  title: string;
  subtitle: string;
  widgets: WidgetElement[];
  styling: {
    paddingY?: string;
    bgColor?: string;
    bgGradient?: string;
    borderTop?: boolean;
    borderBottom?: boolean;
    borderColor?: string;
  };
}

export interface WebsiteTheme {
  primary: string;
  secondary: string;
  surface: string;
  accent: string;
  secondaryAccent: string;
  success: string;
  background: string;
  text: string;
  secondaryText: string;
  borderRadius: string; // "0px" | "8px" | "12px" | "20px" | "32px"
  fontFamily: string; // "Inter" | "Space Grotesk" | "Outfit" | "Playfair Display" | "JetBrains Mono"
  shadowSize: string; // "none" | "sm" | "md" | "lg" | "premium"
  glassmorphism: boolean;
}

export interface WebsiteData {
  id: string;
  name: string;
  metadata: {
    title: string;
    description: string;
    seoKeywords: string[];
  };
  theme: WebsiteTheme;
  sections: Section[];
}

export type ViewportDevice = "desktop" | "laptop" | "tablet" | "mobile";

export interface ColorPreset {
  name: string;
  primary: string;
  secondary: string;
  surface: string;
  accent: string;
  secondaryAccent: string;
  success?: string;
  background: string;
  text: string;
  secondaryText: string;
}

export interface FontPreset {
  name: string;
  heading: string;
  body: string;
  category: string;
}
