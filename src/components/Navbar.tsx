import React from "react";
import { Hammer, Sparkles, Layers, ArrowRight } from "lucide-react";
import BuildoraLogo from "./BuildoraLogo";

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  onLaunchBuilder: () => void;
}

export default function Navbar({ activePage, setActivePage, onLaunchBuilder }: NavbarProps) {
  const menuItems = [
    { id: "home", label: "Features" },
    { id: "templates", label: "Templates" },
    { id: "pricing", label: "Pricing" },
    { id: "resources", label: "Resources" },
    { id: "docs", label: "Docs" }
  ];

  const handleNavClick = (id: string) => {
    setActivePage(id);
    if (id === "home") {
      // Scroll to features section if on homepage
      setTimeout(() => {
        const featSec = document.getElementById("features-section");
        if (featSec) {
          featSec.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <button
          onClick={() => setActivePage("home")}
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-white focus:outline-none"
          id="nav-logo-btn"
        >
          <BuildoraLogo size="sm" showText={true} />
          <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20">
            <Sparkles className="h-3 w-3 text-cyan-400 animate-pulse" /> AI Engine v2.5
          </span>
        </button>

        {/* Navigation Menu Links */}
        <nav className="hidden md:flex items-center gap-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors hover:text-white rounded-lg ${
                activePage === item.id ? "text-white bg-white/5" : "text-neutral-400"
              }`}
            >
              {item.label}
              {activePage === item.id && (
                <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActivePage("builder")}
            className="hidden sm:inline-flex text-sm font-medium text-neutral-300 hover:text-white transition-colors"
          >
            Direct Workspace
          </button>
          <button
            onClick={onLaunchBuilder}
            className="group flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:from-indigo-500 hover:to-cyan-400 transition-all duration-300"
            id="nav-cta-btn"
          >
            Start Building Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </header>
  );
}
