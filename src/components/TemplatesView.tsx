import React, { useState } from "react";
import { getTemplateForCategory } from "../data";
import { WebsiteData } from "../types";
import { Sparkles, ArrowRight, LayoutGrid, Heart, Eye } from "lucide-react";

interface TemplatesViewProps {
  onSelectTemplate: (template: WebsiteData) => void;
}

export default function TemplatesView({ onSelectTemplate }: TemplatesViewProps) {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Layouts" },
    { id: "business", label: "Business" },
    { id: "portfolio", label: "Portfolio" },
    { id: "agency", label: "Agency" },
    { id: "startup", label: "Startup" },
    { id: "restaurant", label: "Restaurant" },
    { id: "ecommerce", label: "Ecommerce" },
    { id: "education", label: "Education" },
    { id: "medical", label: "Medical" },
    { id: "real_estate", label: "Real Estate" },
    { id: "personal_blog", label: "Personal Blog" },
    { id: "creative", label: "Creative" },
    { id: "photography", label: "Photography" }
  ];

  const templateCards = [
    { id: "business", title: "Fintech Nexus", type: "Business & Defi", desc: "SaaS layout with dark theme, high-impact gradient buttons, charts, and clear columns.", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80" },
    { id: "portfolio", title: "Aria Thorne", type: "Portfolio & Creative", desc: "Interactive dark designer showcase utilizing spacious typography and timeline trackers.", img: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80" },
    { id: "agency", title: "Helix Studio", type: "Design & Agency", desc: "Sleek agency platform detailing core workflow systems and high-end services arrays.", img: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80" },
    { id: "startup", title: "Zenith Flow", type: "SaaS Startup", desc: "Modern tech layout optimizing signups with high-contrast badge overlays and grids.", img: "https://images.unsplash.com/photo-1618005198143-e5283b519a7f?auto=format&fit=crop&w=600&q=80" },
    { id: "restaurant", title: "Le Parisien", type: "Food & Gastronomy", desc: "High drama editorial typography coupled with ambient menu listings and reviews.", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80" },
    { id: "ecommerce", title: "Aura Apparel", type: "Luxury E-Commerce", desc: "Clean, product-first apparel shop featuring elegant sizing options and purchase CTA modules.", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80" },
    { id: "education", title: "Apex Academy", type: "Ed-Tech & Guides", desc: "Structured learning panels, interactive courses grids, and direct subscription layouts.", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80" },
    { id: "medical", title: "Aegis Health", type: "Medical & Wellness", desc: "Clean patient portal, professional specialists grid, and diagnostic checklists.", img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80" },
    { id: "real_estate", title: "Vanguard Estates", type: "Luxury Real Estate", desc: "Elite penthouse galleries, interactive location maps, and private viewing forms.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" },
    { id: "personal_blog", title: "The Nomad Chronicle", type: "Personal Blog & Journal", desc: "Elegant reading grids, warm font spacing, newsletter triggers, and author columns.", img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80" },
    { id: "creative", title: "Prism Lab", type: "Creative Playground", desc: "Futuristic layout showcasing WebGL canvas layers, lottie animations, and sliders.", img: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=600&q=80" },
    { id: "photography", title: "Aether Visuals", type: "Elite Photography", desc: "Staggered image grids, dark high-contrast viewports, and custom bookings widgets.", img: "https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=600&q=80" }
  ];

  const filteredCards = activeCategory === "all"
    ? templateCards
    : templateCards.filter(card => card.id === activeCategory);

  const handleSelect = (categorySlug: string) => {
    const templateData = getTemplateForCategory(categorySlug);
    onSelectTemplate(templateData);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-3">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" /> Curated Blueprints
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Select Your Ready-To-Launch Template
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-base">
          Click any template category below to initialize a gorgeous interactive website model instantly on your canvas with clean layouts and custom copy.
        </p>
      </div>

      {/* Categories Scroller Horizontal */}
      <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-none justify-start md:justify-center mb-12 border-b border-white/5 mask-gradient">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`whitespace-nowrap px-4 py-2 text-xs font-semibold rounded-full transition-all duration-300 ring-1 shrink-0 ${
              activeCategory === cat.id
                ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white ring-transparent shadow-lg shadow-indigo-600/20"
                : "bg-white/5 text-neutral-400 hover:text-white ring-white/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCards.map((card) => (
          <div
            key={card.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#09090B] shadow-xl hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            {/* Visual Aspect Ratio Box */}
            <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/5">
              <img
                src={card.img}
                alt={card.title}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              {/* Float Category */}
              <span className="absolute left-4 top-4 rounded-md bg-black/60 px-2 py-1 text-[10px] font-mono tracking-wider uppercase text-cyan-400 border border-white/10 backdrop-blur-sm">
                {card.type}
              </span>

              {/* Action Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 backdrop-blur-xs transition-opacity duration-300">
                <button
                  onClick={() => handleSelect(card.id)}
                  className="rounded-xl bg-white text-black px-4 py-2 text-xs font-bold shadow-lg hover:bg-neutral-200 transition-colors flex items-center gap-1.5"
                >
                  <Eye className="h-3.5 w-3.5" /> Start Customizing
                </button>
              </div>
            </div>

            {/* Meta */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-2 flex items-center justify-between">
                  {card.title}
                  <span className="text-xs text-indigo-400 font-medium">99.9% Speed</span>
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-6">{card.desc}</p>
              </div>

              <button
                onClick={() => handleSelect(card.id)}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-white/5 hover:bg-indigo-600 text-white hover:text-white px-4 py-2.5 text-xs font-semibold ring-1 ring-white/10 hover:ring-transparent transition-all duration-300"
              >
                Launch Builder
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
