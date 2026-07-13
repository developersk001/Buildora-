import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  Monitor,
  Laptop,
  Tablet,
  Smartphone,
  Layers,
  Zap,
  Code,
  Search,
  Check,
  MousePointer,
  X,
  Plus,
  Lock,
  Unlock,
  RotateCcw,
  RotateCw,
  Eye,
  Download,
  Maximize2,
  TrendingUp,
  FileText,
  Map,
  Video,
  Layout,
  HelpCircle,
  Twitter,
  Linkedin,
  Youtube,
  Instagram
} from "lucide-react";
import { WebsiteData } from "../types";
import { getTemplateForCategory } from "../data";
import BuildoraLogo from "./BuildoraLogo";

interface HomeViewProps {
  onStartBuilding: () => void;
  onSelectTemplate: (template: WebsiteData) => void;
}

export default function HomeView({ onStartBuilding, onSelectTemplate }: HomeViewProps) {
  // Mockup device simulation state
  const [mockupWidth, setMockupWidth] = useState<"desktop" | "laptop" | "tablet" | "mobile">("desktop");
  const [imageWidth, setImageWidth] = useState<number>(100);
  const [activeTab, setActiveTab] = useState<"content" | "style" | "advanced">("content");
  
  // Custom elements log to make left panel interaction feel alive!
  const [addedElements, setAddedElements] = useState<string[]>([]);
  
  const handleAddElement = (elementName: string) => {
    setAddedElements((prev) => [...prev, elementName]);
    // Auto clear after 3 seconds
    setTimeout(() => {
      setAddedElements((prev) => prev.filter((el) => el !== elementName));
    }, 2500);
  };

  const getWidthClass = () => {
    switch (mockupWidth) {
      case "mobile":
        return "max-w-[370px]";
      case "tablet":
        return "max-w-[620px]";
      case "laptop":
        return "max-w-[850px]";
      default:
        return "max-w-full";
    }
  };

  const features = [
    {
      title: "AI-Powered",
      desc: "Generate layouts, content and images using AI.",
      icon: Sparkles,
      colorClass: "bg-indigo-50 text-indigo-500"
    },
    {
      title: "Drag & Drop",
      desc: "Intuitive builder to design everything visually.",
      icon: Layers,
      colorClass: "bg-blue-50 text-blue-500"
    },
    {
      title: "Fully Responsive",
      desc: "Perfect websites on all devices automatically.",
      icon: Smartphone,
      colorClass: "bg-purple-50 text-purple-500"
    },
    {
      title: "Custom Code",
      desc: "Add custom HTML, CSS and JS with ease.",
      icon: Code,
      colorClass: "bg-cyan-50 text-cyan-500"
    },
    {
      title: "SEO Ready",
      desc: "Built-in SEO tools to rank higher on Google.",
      icon: TrendingUp,
      colorClass: "bg-indigo-50 text-indigo-500"
    },
    {
      title: "Blazing Fast",
      desc: "Lightning fast websites with optimized performance.",
      icon: Zap,
      colorClass: "bg-emerald-50 text-emerald-500"
    }
  ];

  const templatesList = [
    {
      id: "business",
      title: "Business",
      category: "Fintech Nexus",
      desc: "Premium modular finance architecture.",
      img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "portfolio",
      title: "Portfolio",
      category: "Aria Thorne",
      desc: "High-contrast dynamic creative portfolios.",
      img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "agency",
      title: "Agency",
      category: "Helix Studio",
      desc: "Breathtaking bespoke services layouts.",
      img: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "store",
      title: "Store",
      category: "Aura Commerce",
      desc: "Sleek, luxury apparel digital storefronts.",
      img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="relative w-full bg-neutral-950 text-white overflow-hidden">
      {/* Background radial glowing effects */}
      <div className="absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-[350px] right-10 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 pt-12 pb-24 md:pt-24 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Copywriter / Buttons */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* AI-Powered Tag Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 px-3.5 py-1 text-xs font-semibold text-cyan-400 mb-6 uppercase tracking-wider">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
            AI-POWERED DRAG & DROP WEBSITE BUILDER
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight mb-6 leading-[1.1] text-white">
            Build Stunning <br />
            Websites. <br />
            No Code. Just{" "}
            <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Drag & Drop.
            </span>
          </h1>

          <p className="text-neutral-400 text-base md:text-[17px] max-w-md mb-8 leading-relaxed">
            Create professional websites in minutes with Buildora's intuitive drag-and-drop builder and powerful AI tools.
          </p>

          {/* Action Call buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
            <button
              onClick={onStartBuilding}
              className="group flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-500 px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-blue-600/20 transition-all duration-300"
              id="hero-cta-start-btn"
            >
              Start Building Free
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => {
                const tempSec = document.getElementById("templates-section");
                if (tempSec) tempSec.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center justify-center gap-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-3.5 text-base font-semibold transition-colors duration-300"
              id="hero-cta-templates-btn"
            >
              Explore Templates
            </button>
          </div>

          {/* Value Badges Checkmarks */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-xs text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                ✓
              </span>
              No Credit Card Required
            </span>
            <span className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                ✓
              </span>
              Free Forever Plan
            </span>
            <span className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                ✓
              </span>
              Export & Publish Anywhere
            </span>
          </div>
        </div>

        {/* Right Side: Ultimate Interactive Website Builder Preview Simulation */}
        <div className="lg:col-span-7 w-full">
          <div className="relative w-full rounded-2xl border border-white/10 bg-[#09090B] p-4 shadow-2xl shadow-indigo-500/5 backdrop-blur-xl transition-all duration-300">
            
            {/* Header Control Panel Bar */}
            <div className="flex items-center justify-between pb-3.5 border-b border-white/5 mb-4">
              {/* Window control dots */}
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>

              {/* Viewport device switcher & tools (Mocked with Interactive Behavior!) */}
              <div className="flex items-center gap-4">
                <div className="flex gap-1 rounded-lg bg-neutral-900 p-0.5">
                  <button
                    onClick={() => setMockupWidth("desktop")}
                    className={`p-1.5 rounded-md transition-colors ${
                      mockupWidth === "desktop" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-neutral-300"
                    }`}
                    title="Desktop View"
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setMockupWidth("laptop")}
                    className={`p-1.5 rounded-md transition-colors ${
                      mockupWidth === "laptop" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-neutral-300"
                    }`}
                    title="Laptop View"
                  >
                    <Laptop className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setMockupWidth("tablet")}
                    className={`p-1.5 rounded-md transition-colors ${
                      mockupWidth === "tablet" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-neutral-300"
                    }`}
                    title="Tablet View"
                  >
                    <Tablet className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setMockupWidth("mobile")}
                    className={`p-1.5 rounded-md transition-colors ${
                      mockupWidth === "mobile" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-neutral-300"
                    }`}
                    title="Mobile View"
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Undo / Redo / Options icons */}
                <div className="hidden sm:flex items-center gap-2 text-neutral-500">
                  <button className="hover:text-white transition-colors" title="Undo">
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <button className="hover:text-white transition-colors" title="Redo">
                    <RotateCw className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-px h-3 bg-white/10" />
                  <button className="hover:text-white transition-colors" title="Lock layout">
                    <Lock className="h-3.5 w-3.5" />
                  </button>
                  <button className="hover:text-white transition-colors" title="Toggle elements visibility">
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Publish button */}
              <button
                onClick={onStartBuilding}
                className="bg-[#6366F1] hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-md transition-colors shadow-md shadow-indigo-600/10"
              >
                Publish
              </button>
            </div>

            {/* Tri-Fold Workspace Mockup View */}
            <div className="relative rounded-xl bg-neutral-950 border border-white/5 overflow-hidden min-h-[380px] flex justify-between items-stretch">
              
              {/* Left Column Panel: "Add Elements" */}
              <div className="w-32 bg-[#09090B] border-r border-white/5 p-2.5 flex flex-col z-10 shrink-0">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-neutral-400 tracking-wide uppercase">Add Elements</span>
                  <X className="h-2.5 w-2.5 text-neutral-600 hover:text-neutral-400 cursor-pointer" />
                </div>
                
                {/* Element blocks list */}
                <div className="space-y-1.5 flex-1 overflow-y-auto pr-0.5 scrollbar-none text-[10px]">
                  {[
                    { name: "Text", sym: "T" },
                    { name: "Image", icon: Layout },
                    { name: "Button", sym: "▢" },
                    { name: "Section", sym: "▤" },
                    { name: "Icon", sym: "✦" },
                    { name: "Video", icon: Video },
                    { name: "Form", icon: FileText },
                    { name: "Map", icon: Map },
                    { name: "Divider", sym: "—" },
                    { name: "HTML", sym: "</>" }
                  ].map((el) => (
                    <div
                      key={el.name}
                      onClick={() => handleAddElement(el.name)}
                      className="flex items-center gap-1.5 rounded border border-white/[0.04] bg-neutral-900/60 p-1.5 text-neutral-300 hover:bg-neutral-800 hover:text-white transition-all cursor-pointer select-none active:scale-95"
                    >
                      <span className="w-4 h-4 rounded bg-neutral-950 flex items-center justify-center text-[9px] font-mono font-bold text-neutral-500">
                        {el.sym || "▣"}
                      </span>
                      <span className="font-medium text-[9px]">{el.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Center Stage: Builder Canvas area */}
              <div className="flex-1 p-4 flex flex-col justify-center items-center relative overflow-hidden transition-all duration-500">
                {/* Fake Grid Layout Background dots */}
                <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

                {/* Live Elements Add Notification Pop */}
                {addedElements.map((el, i) => (
                  <div
                    key={i}
                    className="absolute top-2 bg-blue-600 text-white text-[9.5px] font-bold px-2 py-1 rounded shadow-lg animate-bounce z-30"
                  >
                    + Dragged {el} into Canvas
                  </div>
                ))}

                {/* Rendered simulated client website design */}
                <div
                  className={`w-full rounded-lg border border-white/5 bg-[#020205] p-5 text-center relative transition-all duration-500 ${getWidthClass()}`}
                >
                  <span className="inline-block text-[8px] font-bold tracking-widest text-blue-400 uppercase mb-2">
                    YOUR BUSINESS
                  </span>
                  
                  <h3 className="text-lg md:text-xl font-bold tracking-tight text-white mb-2 leading-tight">
                    MODERN DESIGN STUDIO
                  </h3>
                  
                  <p className="text-[10px] text-neutral-400 mb-4 max-w-xs mx-auto leading-relaxed">
                    We craft digital experiences that inspire and drive results.
                  </p>
                  
                  <button className="bg-blue-600 hover:bg-blue-500 text-white text-[9px] font-bold px-3 py-1.5 rounded transition-all">
                    Explore More
                  </button>

                  {/* Active frame highlight marker box */}
                  <div className="absolute -inset-0.5 border border-dashed border-blue-500/40 rounded-lg pointer-events-none" />
                  <div className="absolute top-0 right-2 -translate-y-1/2 bg-blue-500 text-[7px] text-black font-bold px-1 rounded uppercase">
                    Container
                  </div>
                </div>

                {/* Floating Image simulator node being dragged! */}
                <div className="absolute bottom-6 left-12 select-none pointer-events-none flex items-center gap-1.5 rounded-lg bg-[#2563EB] border border-blue-400/40 px-3 py-2 text-[11px] font-semibold text-white shadow-xl z-20 animate-pulse">
                  <Layout className="h-3.5 w-3.5 text-cyan-200" />
                  <span>Image</span>
                </div>

                {/* Exact Floating Drag Pointer icon */}
                <div className="absolute bottom-4 left-24 pointer-events-none z-25 flex flex-col items-center">
                  <MousePointer className="h-5 w-5 text-white fill-black stroke-white drop-shadow-md transform -rotate-12 translate-x-1" />
                </div>
              </div>

              {/* Right Column Properties Panel: "Image" settings */}
              <div className="w-40 bg-[#09090B] border-l border-white/5 p-2.5 flex flex-col z-10 shrink-0 text-[10px]">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-neutral-400 uppercase tracking-wide">Image</span>
                  <div className="flex gap-1.5 items-center">
                    <Plus className="h-2.5 w-2.5 text-neutral-500 hover:text-white cursor-pointer" />
                    <X className="h-2.5 w-2.5 text-neutral-500 hover:text-white cursor-pointer" />
                  </div>
                </div>

                {/* Tabs controller (Content, Style, Advanced) */}
                <div className="grid grid-cols-3 gap-0.5 bg-neutral-900 rounded p-0.5 mb-3.5">
                  {(["content", "style", "advanced"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`py-1 text-[8px] font-medium rounded capitalize transition-colors ${
                        activeTab === tab ? "bg-[#18181B] text-white" : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Content rendering under tab */}
                <div className="space-y-3.5 flex-1 overflow-y-auto scrollbar-none">
                  {activeTab === "content" ? (
                    <>
                      {/* Image Preview Window */}
                      <div className="space-y-1.5">
                        <span className="text-[9px] text-neutral-500 block">Content</span>
                        <div className="aspect-[16/10] rounded-md overflow-hidden border border-white/5 bg-neutral-900 relative">
                          <img
                            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=150&q=80"
                            alt="Mock preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          onClick={onStartBuilding}
                          className="w-full text-center border border-white/10 hover:border-white/20 rounded py-1 text-[8.5px] font-medium text-neutral-300 hover:text-white transition-colors"
                        >
                          Change Image
                        </button>
                      </div>

                      {/* Alt text field */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-neutral-500 block">Alt Text</span>
                        <div className="flex items-center justify-between rounded bg-neutral-900 px-1.5 py-1 text-neutral-400">
                          <span>Modern building</span>
                          <span className="text-neutral-600 text-[8px]">&gt;</span>
                        </div>
                      </div>

                      {/* Slider controls (Updates simulated size!) */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[9px] text-neutral-500">
                          <span>Width</span>
                          <span className="text-neutral-300 font-mono">{imageWidth}%</span>
                        </div>
                        <input
                          type="range"
                          min="30"
                          max="100"
                          value={imageWidth}
                          onChange={(e) => setImageWidth(Number(e.target.value))}
                          className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="text-neutral-500 text-[9px] py-4 text-center">
                      {activeTab === "style" ? "Styling parameters loaded" : "Advanced configurations"}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Floating Control Panel Bar */}
            <div className="flex items-center justify-between mt-3 px-1 text-[10px] text-neutral-500">
              <div className="flex items-center gap-2">
                <button className="hover:text-neutral-300 transition-colors">
                  <Maximize2 className="h-3 w-3" />
                </button>
                <span>Resize canvas frame</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="hover:text-neutral-300 transition-colors" title="Download Code" onClick={onStartBuilding}>
                  <Download className="h-3 w-3" />
                </button>
                <button className="hover:text-neutral-300 transition-colors" title="Preview Mode" onClick={onStartBuilding}>
                  <Eye className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Badges Cards (Transition to Crisp white background section) */}
      <section id="features-section" className="w-full bg-white text-neutral-900 py-20 md:py-24 relative z-10 border-t border-neutral-100">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="group relative rounded-2xl border border-neutral-100 bg-white p-7 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03),0_4px_6px_-2px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-0.5"
                >
                  {/* Circle icons styled cleanly */}
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${feat.colorClass} p-1 mb-5`}>
                    <IconComp className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Templates section (Pristine light background) */}
      <section id="templates-section" className="w-full bg-white text-neutral-900 py-20 md:py-24 border-t border-neutral-100/80 relative z-10">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
            <div>
              <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block mb-2">
                TEMPLATES
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 mb-3">
                Beautiful Templates for Every Need
              </h2>
              <p className="text-neutral-500 text-sm md:text-base max-w-xl">
                Choose from 100+ professionally designed templates and customize to make it your own.
              </p>
            </div>
            
            <button
              onClick={onStartBuilding}
              className="flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#3f37c9] border border-[#4F46E5] rounded-xl px-5 py-2.5 hover:bg-neutral-50 transition-all duration-300 shadow-sm"
              id="browse-all-templates-btn"
            >
              Browse All Templates <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Cards showcasing template blueprints */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {templatesList.map((temp) => (
              <button
                key={temp.id}
                onClick={() => {
                  const data = getTemplateForCategory(temp.id);
                  onSelectTemplate(data);
                }}
                className="group rounded-2xl border border-neutral-100 bg-white overflow-hidden text-left shadow-[0_2px_10px_-3px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_25px_-5px_rgba(0,0,0,0.08)] transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-neutral-100 relative border-b border-neutral-50">
                  <img
                    src={temp.img}
                    alt={temp.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-neutral-950/5 group-hover:bg-neutral-950/0 transition-colors" />
                </div>
                
                <div className="p-5">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
                    {temp.category}
                  </span>
                  <h4 className="text-base font-bold text-neutral-900 mb-1 group-hover:text-[#4F46E5] transition-colors">
                    {temp.title}
                  </h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">{temp.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Selector dots under templates slider/list */}
          <div className="flex justify-center gap-1.5 mt-8">
            <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
            <span className="h-2 w-2 rounded-full bg-neutral-200" />
            <span className="h-2 w-2 rounded-full bg-neutral-200" />
          </div>
        </div>
      </section>

      {/* "3 Simple Steps" Section (Pristine light background) */}
      <section className="w-full bg-white text-neutral-900 py-16 md:py-24 border-t border-neutral-100/80 relative z-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-[#4F46E5] uppercase tracking-wider block mb-2">
              3 SIMPLE STEPS
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-900 mb-3">
              Build Your Website in Minutes
            </h2>
            <p className="text-neutral-500 text-sm md:text-base">
              It's as easy as 1, 2, 3.
            </p>
          </div>

          {/* Horizon grid cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0E7FF] text-[#4F46E5] font-bold text-base mb-5 shadow-sm">
                1
              </span>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Choose a Template</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Pick a template that fits your style and industry.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0E7FF] text-[#4F46E5] font-bold text-base mb-5 shadow-sm">
                2
              </span>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Drag & Customize</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Drag, drop and customize everything visually.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl relative">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E0E7FF] text-[#4F46E5] font-bold text-base mb-5 shadow-sm">
                3
              </span>
              <h3 className="text-lg font-bold text-neutral-900 mb-2">Publish & Go Live</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Publish your website and make it live in one click.
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Call to Action Footer Card Section (Dark theme blue/purple card) */}
      <section className="bg-white py-12 md:py-16 px-6 relative z-10 border-t border-neutral-100">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl bg-gradient-to-br from-[#0B1120] via-[#090D1A] to-[#0D091F] border border-white/5 p-8 md:p-14 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
            
            {/* Background vector decorations */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
            
            {/* Left Graphics layout mockup */}
            <div className="hidden lg:block w-72 shrink-0 relative">
              <div className="bg-[#030712] border border-white/5 rounded-xl p-3.5 shadow-2xl space-y-2.5">
                <div className="flex justify-between items-center pb-2 border-b border-white/5">
                  <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-500/80" />
                    <span className="h-2 w-2 rounded-full bg-yellow-500/80" />
                  </div>
                  <span className="text-[7.5px] font-mono text-neutral-500">Live Editor Preview</span>
                </div>
                <div className="h-2 w-12 bg-blue-500/20 rounded" />
                <div className="h-4 bg-neutral-900 rounded border border-white/[0.03]" />
                <div className="grid grid-cols-3 gap-1">
                  <div className="h-8 bg-neutral-900 rounded" />
                  <div className="h-8 bg-neutral-900 rounded" />
                  <div className="h-8 bg-[#2563EB]/40 border border-blue-400/30 rounded" />
                </div>
              </div>
            </div>

            {/* Right details content */}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-[38px] font-extrabold tracking-tight mb-3 text-white leading-tight">
                Ready to Create Your Dream Website?
              </h2>
              
              <p className="text-neutral-400 text-sm md:text-base max-w-lg mb-0">
                Buildora makes web design simple, fast and powerful.
              </p>
            </div>

            {/* Action buttons */}
            <div className="shrink-0">
              <button
                onClick={onStartBuilding}
                className="group inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-blue-500 px-6 py-3.5 text-base font-bold text-white shadow-xl shadow-blue-600/20 transition-all duration-300"
                id="cta-bottom-btn"
              >
                Start Building Free
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}
