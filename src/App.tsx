import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import BuilderView from "./components/BuilderView";
import TemplatesView from "./components/TemplatesView";
import PricingView from "./components/PricingView";
import ResourcesView from "./components/ResourcesView";
import DocsView from "./components/DocsView";
import { WebsiteData } from "./types";
import { Hammer, Sparkles, HelpCircle, Layers } from "lucide-react";

export default function App() {
  const [activePage, setActivePage] = useState<string>("home");
  const [selectedTemplate, setSelectedTemplate] = useState<WebsiteData | null>(null);

  const handleSelectTemplate = (template: WebsiteData) => {
    setSelectedTemplate(template);
    setActivePage("builder");
  };

  const handleLaunchBuilder = () => {
    setSelectedTemplate(null);
    setActivePage("builder");
  };

  const renderActivePage = () => {
    switch (activePage) {
      case "home":
        return (
          <HomeView
            onStartBuilding={handleLaunchBuilder}
            onSelectTemplate={handleSelectTemplate}
          />
        );
      case "builder":
        return (
          <BuilderView
            initialWebsiteData={selectedTemplate}
            onBackToHome={() => setActivePage("home")}
          />
        );
      case "templates":
        return <TemplatesView onSelectTemplate={handleSelectTemplate} />;
      case "pricing":
        return <PricingView />;
      case "resources":
        return <ResourcesView />;
      case "docs":
        return <DocsView />;
      default:
        // Elegant dark-themed 404 Page
        return (
          <div className="mx-auto max-w-xl px-6 py-24 text-center">
            <Layers className="h-12 w-12 text-indigo-500 mx-auto mb-6 animate-spin" />
            <h1 className="text-4xl font-extrabold text-white mb-4">404 - Grid Coordinates Lost</h1>
            <p className="text-neutral-400 mb-8 leading-relaxed">
              We searched across all Local Storage keys and generative clusters, but this layout doesn't exist on our canvas.
            </p>
            <button
              onClick={() => setActivePage("home")}
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg"
            >
              Return Home
            </button>
          </div>
        );
    }
  };

  const isBuilderActive = activePage === "builder";

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between">
      <div>
        {/* Hide default navigation header while inside Figma-like full-screen Builder Studio */}
        {!isBuilderActive && (
          <Navbar
            activePage={activePage}
            setActivePage={setActivePage}
            onLaunchBuilder={handleLaunchBuilder}
          />
        )}

        <main className="flex-1">
          {renderActivePage()}
        </main>
      </div>

      {/* Hide default footer while inside full-screen Builder Studio */}
      {!isBuilderActive && (
        <Footer setActivePage={setActivePage} />
      )}
    </div>
  );
}
