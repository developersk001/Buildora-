import React, { useState, useEffect, useRef } from "react";
import { WebsiteData, Section, WidgetElement, WidgetType, ViewportDevice, WebsiteTheme } from "../types";
import { getTemplateForCategory, COLOR_PRESETS, FONT_PRESETS } from "../data";
import {
  Sparkles, Monitor, Laptop, Tablet, Smartphone, Undo2, Redo2,
  Trash2, Copy, ArrowUp, ArrowDown, Layout, Plus, Type,
  Eye, EyeOff, Lock, Unlock, Download, ChevronRight, ChevronDown,
  Cpu, Image, Palette, LayoutGrid, CheckCircle, RotateCcw,
  Play, Settings, AlignLeft, AlignCenter, AlignRight, AlignJustify,
  Sliders, Grid, ArrowLeft, Loader2, FileCode, Check, Star, Globe, MapPin, ExternalLink
} from "lucide-react";

interface BuilderViewProps {
  initialWebsiteData: WebsiteData | null;
  onBackToHome: () => void;
}

export default function BuilderView({ initialWebsiteData, onBackToHome }: BuilderViewProps) {
  // Primary Website State
  const [website, setWebsite] = useState<WebsiteData>(() => {
    if (initialWebsiteData) return initialWebsiteData;
    // Check local storage first
    const saved = localStorage.getItem("buildora-active-canvas");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Fall back to Fintech Nexus as initial master layout
    return getTemplateForCategory("business");
  });

  // History states for Undo / Redo
  const [history, setHistory] = useState<WebsiteData[]>([website]);
  const [historyIndex, setHistoryIndex] = useState(0);

  // Viewport & Sidebar panels
  const [device, setDevice] = useState<ViewportDevice>("desktop");
  const [leftTab, setLeftTab] = useState<"widgets" | "ai-tools" | "themes">("widgets");
  
  // Selection references
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [selectedWidgetId, setSelectedWidgetId] = useState<string | null>(null);

  // AI Tool Modals & Input States
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  
  const [rewriteText, setRewriteText] = useState("");
  const [rewriteAction, setRewriteAction] = useState<"improve" | "shorten" | "expand" | "professional" | "friendly">("improve");
  const [rewriting, setRewriting] = useState(false);

  const [aiImagePrompt, setAiImagePrompt] = useState("");
  const [generatingImage, setGeneratingImage] = useState(false);

  const [aiColorPrompt, setAiColorPrompt] = useState("");
  const [generatingPalette, setGeneratingPalette] = useState(false);

  const [showAiAssistant, setShowAiAssistant] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportType, setExportType] = useState<"html" | "nextjs" | "backup">("html");
  const [exportCopied, setExportCopied] = useState(false);

  // Quick info alert states
  const [infoAlert, setInfoAlert] = useState<string | null>(null);

  // Track the active selected widget & section objects
  const activeSection = website.sections.find(s => s.id === selectedSectionId) || null;
  const activeWidget = activeSection?.widgets.find(w => w.id === selectedWidgetId) || null;

  // Save layout state to local storage and update history when updated
  const updateWebsiteState = (newWebsite: WebsiteData, addToHistory = true) => {
    setWebsite(newWebsite);
    localStorage.setItem("buildora-active-canvas", JSON.stringify(newWebsite));

    if (addToHistory) {
      const updatedHistory = history.slice(0, historyIndex + 1);
      updatedHistory.push(newWebsite);
      setHistory(updatedHistory);
      setHistoryIndex(updatedHistory.length - 1);
    }
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const idx = historyIndex - 1;
      setHistoryIndex(idx);
      setWebsite(history[idx]);
      localStorage.setItem("buildora-active-canvas", JSON.stringify(history[idx]));
      triggerAlert("Undo applied");
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const idx = historyIndex + 1;
      setHistoryIndex(idx);
      setWebsite(history[idx]);
      localStorage.setItem("buildora-active-canvas", JSON.stringify(history[idx]));
      triggerAlert("Redo applied");
    }
  };

  // Keyboard shortcut listener for Ctrl+Z (Undo) and Ctrl+Y / Ctrl+Shift+Z (Redo)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore key shortcuts when typing in inputs/textareas to allow native text undo
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          (activeEl as HTMLElement).isContentEditable)
      ) {
        return;
      }

      const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
      const hasModifier = isMac ? e.metaKey : e.ctrlKey;

      if (hasModifier) {
        if (e.key.toLowerCase() === "z") {
          e.preventDefault();
          if (e.shiftKey) {
            handleRedo();
          } else {
            handleUndo();
          }
        } else if (e.key.toLowerCase() === "y") {
          e.preventDefault();
          handleRedo();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [history, historyIndex, website]);

  const triggerAlert = (message: string) => {
    setInfoAlert(message);
    setTimeout(() => {
      setInfoAlert(null);
    }, 3500);
  };

  // --- Website Builder Operations ---

  // Append a brand new section to the website
  const handleAddSection = (type: Section["type"]) => {
    const id = `section-${Math.random().toString(36).substring(2, 9)}`;
    const templateData = getTemplateForCategory(type);
    
    // Extract standard layout widgets or create default widgets list
    const defaultWidgets: WidgetElement[] = templateData.sections[0]?.widgets || [
      {
        id: `widget-${Math.random().toString(36).substring(2, 9)}`,
        type: "heading",
        content: `New ${type.toUpperCase()} Section Block`,
        styling: { alignment: "center", fontSize: "text-3xl", fontWeight: "font-extrabold" }
      }
    ];

    const newSection: Section = {
      id,
      type,
      title: templateData.sections[0]?.title || `Premium ${type} Section`,
      subtitle: templateData.sections[0]?.subtitle || "Composed using premium flexible grid elements.",
      widgets: defaultWidgets,
      styling: {
        paddingY: "py-16",
        bgColor: "#09090B",
        borderBottom: true,
        borderColor: "border-white/5"
      }
    };

    const updated = {
      ...website,
      sections: [...website.sections, newSection]
    };
    updateWebsiteState(updated);
    setSelectedSectionId(id);
    setSelectedWidgetId(null);
    triggerAlert(`Added ${type} section`);
  };

  // Reorder sections
  const moveSection = (index: number, direction: "up" | "down") => {
    const sections = [...website.sections];
    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= sections.length) return;

    const temp = sections[index];
    sections[index] = sections[targetIdx];
    sections[targetIdx] = temp;

    updateWebsiteState({ ...website, sections });
    triggerAlert("Section rearranged");
  };

  // Duplicate Section
  const duplicateSection = (index: number) => {
    const sections = [...website.sections];
    const source = sections[index];
    const duplicated: Section = {
      ...source,
      id: `section-${Math.random().toString(36).substring(2, 9)}`,
      widgets: source.widgets.map(w => ({
        ...w,
        id: `widget-${Math.random().toString(36).substring(2, 9)}`
      }))
    };
    sections.splice(index + 1, 0, duplicated);
    updateWebsiteState({ ...website, sections });
    triggerAlert("Section duplicated");
  };

  // Delete Section
  const deleteSection = (index: number) => {
    const sections = [...website.sections];
    const id = sections[index].id;
    sections.splice(index, 1);
    
    if (selectedSectionId === id) {
      setSelectedSectionId(null);
      setSelectedWidgetId(null);
    }

    updateWebsiteState({ ...website, sections });
    triggerAlert("Section removed");
  };

  // Append widget to currently active/selected section
  const handleAddWidget = (type: WidgetType) => {
    if (!selectedSectionId) {
      // Append to the first section if none selected
      if (website.sections.length === 0) {
        triggerAlert("Please add a section first!");
        return;
      }
      setSelectedSectionId(website.sections[0].id);
    }

    const secId = selectedSectionId || website.sections[0].id;
    const targetSection = website.sections.find(s => s.id === secId);
    if (!targetSection) return;

    let defaultContent: any = "New block item";
    if (type === "button") defaultContent = { label: "Launch Action", target: "#" };
    else if (type === "image") defaultContent = { url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80", alt: "Illustration mock" };
    else if (type === "video") defaultContent = "https://www.youtube.com/embed/dQw4w9WgXcQ";
    else if (type === "form-input") defaultContent = { label: "Email Address", placeholder: "name@agency.com" };
    else if (type === "accordion") defaultContent = [{ title: "Adaptive Layout Routing", content: "Adapts pixel-by-pixel down to smaller touch device viewports." }];
    else if (type === "pricing-table") defaultContent = [{ name: "Standard Core", price: "$0", features: ["1 Generated Canvas", "Local persistent state"] }];
    else if (type === "timeline") defaultContent = [{ title: "Concept Born (2026)", description: "Secured responsive layout algorithms." }];
    else if (type === "map") defaultContent = "San Francisco, CA";

    const newWidget: WidgetElement = {
      id: `widget-${Math.random().toString(36).substring(2, 9)}`,
      type,
      content: defaultContent,
      styling: {
        paddingX: "px-4",
        paddingY: "py-3",
        fontSize: type === "heading" ? "text-2xl" : "text-sm",
        fontWeight: type === "heading" ? "font-bold" : "font-normal",
        alignment: "center",
        textColor: "text-white",
        bgColor: "bg-transparent",
        borderRadius: "rounded-xl"
      }
    };

    const sections = website.sections.map(s => {
      if (s.id === secId) {
        return { ...s, widgets: [...s.widgets, newWidget] };
      }
      return s;
    });

    updateWebsiteState({ ...website, sections });
    setSelectedWidgetId(newWidget.id);
    triggerAlert(`Added ${type} widget`);
  };

  // Update selected widget properties
  const updateWidgetStyling = (styles: Partial<WidgetElement["styling"]>) => {
    if (!selectedSectionId || !selectedWidgetId) return;

    const sections = website.sections.map(s => {
      if (s.id === selectedSectionId) {
        const widgets = s.widgets.map(w => {
          if (w.id === selectedWidgetId) {
            return { ...w, styling: { ...w.styling, ...styles } };
          }
          return w;
        });
        return { ...s, widgets };
      }
      return s;
    });

    updateWebsiteState({ ...website, sections });
  };

  const toggleWidgetVisibility = () => {
    if (!selectedSectionId || !selectedWidgetId) return;

    const sections = website.sections.map(s => {
      if (s.id === selectedSectionId) {
        const widgets = s.widgets.map(w => {
          if (w.id === selectedWidgetId) {
            return { ...w, hidden: !w.hidden };
          }
          return w;
        });
        return { ...s, widgets };
      }
      return s;
    });

    updateWebsiteState({ ...website, sections });
  };

  const updateWidgetContent = (newContent: any) => {
    if (!selectedSectionId || !selectedWidgetId) return;

    const sections = website.sections.map(s => {
      if (s.id === selectedSectionId) {
        const widgets = s.widgets.map(w => {
          if (w.id === selectedWidgetId) {
            return { ...w, content: newContent };
          }
          return w;
        });
        return { ...s, widgets };
      }
      return s;
    });

    updateWebsiteState({ ...website, sections });
  };

  // Delete active widget
  const deleteActiveWidget = () => {
    if (!selectedSectionId || !selectedWidgetId) return;

    const sections = website.sections.map(s => {
      if (s.id === selectedSectionId) {
        const widgets = s.widgets.filter(w => w.id !== selectedWidgetId);
        return { ...s, widgets };
      }
      return s;
    });

    updateWebsiteState({ ...website, sections });
    setSelectedWidgetId(null);
    triggerAlert("Widget removed");
  };

  // Duplicate active widget
  const duplicateActiveWidget = () => {
    if (!selectedSectionId || !selectedWidgetId) return;

    const targetSec = website.sections.find(s => s.id === selectedSectionId);
    const targetW = targetSec?.widgets.find(w => w.id === selectedWidgetId);
    if (!targetW) return;

    const duplicated: WidgetElement = {
      ...targetW,
      id: `widget-${Math.random().toString(36).substring(2, 9)}`
    };

    const sections = website.sections.map(s => {
      if (s.id === selectedSectionId) {
        const idx = s.widgets.findIndex(w => w.id === selectedWidgetId);
        const widgets = [...s.widgets];
        widgets.splice(idx + 1, 0, duplicated);
        return { ...s, widgets };
      }
      return s;
    });

    updateWebsiteState({ ...website, sections });
    setSelectedWidgetId(duplicated.id);
    triggerAlert("Widget duplicated");
  };

  // --- AI Model REST API Implementations ---

  // Trigger global layout generation
  const handleAIGenerateLayout = async () => {
    if (!aiPrompt) {
      setAiError("Please type a descriptive prompt first!");
      return;
    }

    setAiGenerating(true);
    setAiError(null);

    try {
      const response = await fetch("/api/ai/generate-website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiPrompt })
      });
      const data = await response.json();

      if (data && data.sections) {
        // Buildora generated successfully
        const generatedWebsite: WebsiteData = {
          id: `ai-gen-${Math.random().toString(36).substring(2, 9)}`,
          name: aiPrompt.substring(0, 20),
          metadata: data.metadata || {
            title: `${aiPrompt} | AI Generated Site`,
            description: "Generated by Buildora AI Engine",
            seoKeywords: ["ai", "builder"]
          },
          theme: data.theme || website.theme,
          sections: data.sections.map((sec: any) => ({
            id: sec.id || `section-${Math.random().toString(36).substring(2, 9)}`,
            type: sec.type || "custom",
            title: sec.title || "",
            subtitle: sec.subtitle || "",
            styling: {
              paddingY: "py-16",
              bgColor: "#09090B"
            },
            widgets: sec.elements?.map((el: any) => ({
              id: el.id || `widget-${Math.random().toString(36).substring(2, 9)}`,
              type: mapAITypeToWidgetType(el.type),
              content: el.content,
              styling: {
                alignment: el.styling?.alignment || "center",
                fontSize: el.type === "heading" ? "text-3xl" : "text-sm",
                fontWeight: el.type === "heading" ? "font-extrabold" : "font-normal",
                textColor: "text-white"
              }
            })) || []
          }))
        };

        updateWebsiteState(generatedWebsite);
        setSelectedSectionId(null);
        setSelectedWidgetId(null);
        setShowAiAssistant(false);
        setAiPrompt("");
        triggerAlert("AI layout compiled successfully!");
      } else {
        setAiError("Failed to interpret layout JSON. Please retry with a simpler description.");
      }
    } catch (e) {
      console.error(e);
      setAiError("Server gateway timeout. Please check your internet connection.");
    } finally {
      setAiGenerating(false);
    }
  };

  const mapAITypeToWidgetType = (aiType: string): WidgetType => {
    switch (aiType) {
      case "heading": return "heading";
      case "text": return "text";
      case "button": return "button";
      case "image": return "image";
      case "faq-item": return "faq";
      case "price-card": return "pricing-table";
      case "testimonial": return "testimonials";
      case "socials": return "social-icons";
      default: return "text";
    }
  };

  // Trigger active text rewriting
  const handleAIRewrite = async () => {
    if (!activeWidget || (activeWidget.type !== "text" && activeWidget.type !== "heading")) {
      triggerAlert("Please select a heading or text widget first!");
      return;
    }

    const currentText = typeof activeWidget.content === "string" ? activeWidget.content : "";
    if (!currentText) return;

    setRewriting(true);

    try {
      const res = await fetch("/api/ai/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: currentText, action: rewriteAction })
      });
      const data = await res.json();
      if (data && data.text) {
        updateWidgetContent(data.text);
        triggerAlert("Text rewritten by AI!");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setRewriting(false);
    }
  };

  // Trigger image generation
  const handleAIGenerateImage = async () => {
    if (!aiImagePrompt) return;
    setGeneratingImage(true);

    try {
      const res = await fetch("/api/ai/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: aiImagePrompt })
      });
      const data = await res.json();
      if (data && data.imageUrl) {
        updateWidgetContent({
          url: data.imageUrl,
          alt: aiImagePrompt
        });
        triggerAlert("AI Image rendered successfully!");
        setAiImagePrompt("");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingImage(false);
    }
  };

  // Trigger color palette generation
  const handleAIGeneratePalette = async () => {
    if (!aiColorPrompt) return;
    setGeneratingPalette(true);

    try {
      const res = await fetch("/api/ai/color-palette", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ themeDescription: aiColorPrompt })
      });
      const data = await res.json();
      if (data && data.length >= 3) {
        const themeUpdate: WebsiteTheme = {
          ...website.theme,
          primary: data[0]?.hex || website.theme.primary,
          accent: data[1]?.hex || website.theme.accent,
          secondaryAccent: data[2]?.hex || website.theme.secondaryAccent,
          surface: data[3]?.hex || website.theme.surface,
          background: data[4]?.hex || website.theme.background
        };
        updateWebsiteState({ ...website, theme: themeUpdate });
        triggerAlert("AI Color theme applied!");
        setAiColorPrompt("");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingPalette(false);
    }
  };

  // Trigger layout suggestions optimizer
  const handleAILayoutSuggestion = () => {
    // Improve canvas rounded corners, card glassmorphism, and shadow levels instantly
    const themeUpdate: WebsiteTheme = {
      ...website.theme,
      borderRadius: "24px",
      glassmorphism: true,
      shadowSize: "premium"
    };
    updateWebsiteState({ ...website, theme: themeUpdate });
    triggerAlert("Applied luxury layout suggestions!");
  };

  // --- Export Code Generatives ---

  const generateHTMLExport = (): string => {
    // Compile active website theme and sections into standard beautiful raw static index.html with Tailwind 4 CDN!
    let sectionsHtml = "";

    website.sections.forEach(sec => {
      let widgetsHtml = "";

      sec.widgets.forEach(w => {
        if (w.hidden) return;

        let contentHtml = "";
        const alignClass = w.styling.alignment === "center" ? "text-center flex justify-center flex-col items-center" : w.styling.alignment === "right" ? "text-right flex justify-end flex-col items-end" : "text-left";

        if (w.type === "heading") {
          contentHtml = `<h2 class="${w.styling.fontSize || 'text-3xl'} ${w.styling.fontWeight || 'font-extrabold'} text-white tracking-tight my-4">${w.content}</h2>`;
        } else if (w.type === "text") {
          contentHtml = `<p class="text-neutral-400 ${w.styling.fontSize || 'text-base'} leading-relaxed my-3 max-w-2xl">${w.content}</p>`;
        } else if (w.type === "button") {
          contentHtml = `<a href="${w.content.target || '#'}" class="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 hover:scale-105 transition-transform my-3">${w.content.label}</a>`;
        } else if (w.type === "image") {
          contentHtml = `<img src="${w.content.url}" alt="${w.content.alt}" class="rounded-2xl max-w-full h-auto my-6 border border-white/10" />`;
        } else if (w.type === "accordion") {
          const items = Array.isArray(w.content) ? w.content : [];
          contentHtml = `<div class="space-y-3 w-full max-w-xl my-6">` + items.map((it: any) => `
            <div class="rounded-xl border border-white/10 bg-neutral-900/60 p-4">
              <h4 class="font-bold text-white text-sm">${it.title}</h4>
              <p className="text-xs text-neutral-400 mt-2">${it.content}</p>
            </div>
          `).join("") + `</div>`;
        } else if (w.type === "pricing-table") {
          const cards = Array.isArray(w.content) ? w.content : [];
          contentHtml = `<div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full my-6">` + cards.map((it: any) => `
            <div class="rounded-2xl border ${it.popular ? 'border-indigo-500 bg-neutral-950' : 'border-white/10 bg-[#09090B]'} p-6">
              <h4 class="font-bold text-white text-base">${it.name}</h4>
              <p class="text-2xl font-extrabold text-white my-3">${it.price}</p>
              <ul class="space-y-2 mb-6">` + (it.features?.map((f: string) => `<li class="text-xs text-neutral-400">✓ ${f}</li>`).join("") || "") + `</ul>
              <button class="w-full rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 text-xs font-bold">Launch Tier</button>
            </div>
          `).join("") + `</div>`;
        } else if (w.type === "testimonials") {
          const list = Array.isArray(w.content) ? w.content : [];
          contentHtml = `<div class="grid grid-cols-1 md:grid-cols-3 gap-6 w-full my-6">` + list.map((it: any) => `
            <div class="rounded-xl border border-white/10 bg-neutral-900/40 p-5">
              <p class="text-xs text-neutral-300 italic mb-4">"${it.message}"</p>
              <h5 class="font-bold text-white text-xs">${it.name}</h5>
              <span class="text-[10px] text-neutral-500">${it.role}</span>
            </div>
          `).join("") + `</div>`;
        } else if (w.type === "timeline") {
          const list = Array.isArray(w.content) ? w.content : [];
          contentHtml = `<div class="space-y-4 w-full max-w-lg my-6">` + list.map((it: any) => `
            <div class="border-l-2 border-indigo-500 pl-4 py-1">
              <h4 class="font-bold text-white text-xs">${it.title}</h4>
              <p class="text-xs text-neutral-400 mt-1">${it.description}</p>
            </div>
          `).join("") + `</div>`;
        } else if (w.type === "divider") {
          contentHtml = `<div class="w-full border-t border-white/10 my-8"></div>`;
        } else {
          contentHtml = `<div class="text-neutral-400 my-4">${JSON.stringify(w.content)}</div>`;
        }

        widgetsHtml += `
          <div class="w-full ${alignClass}">
            ${contentHtml}
          </div>
        `;
      });

      sectionsHtml += `
        <section id="${sec.id}" class="${sec.styling.paddingY || 'py-20'} relative border-b border-white/5" style="background-color: ${sec.styling.bgColor || '#020205'}">
          <div class="mx-auto max-w-7xl px-6 flex flex-col items-center">
            ${widgetsHtml}
          </div>
        </section>
      `;
    });

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${website.metadata.title}</title>
  <meta name="description" content="${website.metadata.description}">
  <!-- Website Logo / Favicon Link -->
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='none'%3E%3Cpath d='M 22 12 H 54 C 70 12 80 20 80 31 C 80 42 70 50 54 50 H 12 V 22 C 12 16.5 16.5 12 22 12 Z' fill='%232563EB'/%3E%3Crect x='20' y='20' width='8' height='6' rx='1.5' fill='white'/%3E%3Crect x='31' y='20' width='8' height='6' rx='1.5' fill='white'/%3E%3Crect x='20' y='30' width='38' height='14' rx='2' fill='white'/%3E%3Crect x='20' y='35' width='32' height='9' rx='1' fill='%232563EB'/%3E%3Cpath d='M 12 50 H 54 C 70 50 80 58 80 69 C 80 80 70 88 54 88 H 22 C 16.5 88 12 83.5 12 78 V 50 Z' fill='%23059669'/%3E%3Crect x='18' y='47' width='22' height='23' fill='%230284C7'/%3E%3Crect x='40' y='47' width='2' height='23' fill='white'/%3E%3Cpath d='M 48 60 L 68 80 L 60 80 L 65 90 L 59 93 L 54 83 L 48 88 Z' fill='%2318181B' stroke='white' stroke-width='1.5' stroke-linejoin='round'/%3E%3C/svg%3E">
  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Outfit:wght@400;700&family=Playfair+Display:wght@400;700&family=Space+Grotesk:wght@400;700&family=JetBrains+Mono&display=swap" rel="stylesheet">
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['Inter', 'sans-serif'],
            outfit: ['Outfit', 'sans-serif'],
            space: ['Space Grotesk', 'sans-serif'],
            serif: ['Playfair Display', 'serif'],
            mono: ['JetBrains Mono', 'monospace'],
          }
        }
      }
    }
  </script>
  <style>
    body {
      background-color: ${website.theme.background};
      color: ${website.theme.text};
      font-family: '${website.theme.fontFamily}', sans-serif;
    }
  </style>
</head>
<body class="overflow-x-hidden">
  
  <!-- Global Sticky Navbar -->
  <header class="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
      <div class="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
        <svg class="h-8 w-8 select-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 22 12 H 54 C 70 12 80 20 80 31 C 80 42 70 50 54 50 H 12 V 22 C 12 16.5 16.5 12 22 12 Z" fill="#2563EB"/>
          <rect x="20" y="20" width="8" height="6" rx="1.5" fill="white"/>
          <rect x="31" y="20" width="8" height="6" rx="1.5" fill="white"/>
          <rect x="20" y="30" width="38" height="14" rx="2" fill="white"/>
          <rect x="20" y="35" width="32" height="9" rx="1" fill="#2563EB"/>
          <path d="M 12 50 H 54 C 70 50 80 58 80 69 C 80 80 70 88 54 88 H 22 C 16.5 88 12 83.5 12 78 V 50 Z" fill="#059669"/>
          <rect x="18" y="47" width="22" height="23" fill="#0284C7"/>
          <rect x="40" y="47" width="2" height="23" fill="white"/>
          <path d="M 48 60 L 68 80 L 60 80 L 65 90 L 59 93 L 54 83 L 48 88 Z" fill="#18181B" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
        </svg>
        <span>${website.name || 'Buildora'}</span>
      </div>
      <div class="flex gap-4 text-sm text-neutral-400">
        <a href="#hero" class="hover:text-white transition-colors">Home</a>
        <a href="#features" class="hover:text-white transition-colors">Features</a>
        <a href="#pricing" class="hover:text-white transition-colors">Pricing</a>
      </div>
    </div>
  </header>

  <!-- Compiled Sections -->
  ${sectionsHtml}

  <!-- Footer -->
  <footer class="border-t border-white/10 bg-[#09090B] py-12 text-center text-xs text-neutral-500">
    <div className="mx-auto max-w-7xl px-6">
      <p class="mb-2">Powered dynamically by Buildora Custom HTML bundles.</p>
      <p>© 2026 ${website.name || 'Buildora'}. All rights reserved.</p>
    </div>
  </footer>

</body>
</html>`;
  };

  const generateNextJSExport = (): string => {
    // Return pristine Next.js code component corresponding to canvas widgets
    return `import React from 'react';
import { Sparkles, Cpu, Layers, Shield, Zap, ArrowRight, Check } from 'lucide-react';

// Compiled theme tokens:
// Font: ${website.theme.fontFamily}
// Background: ${website.theme.background}

export default function AICompiledPage() {
  return (
    <div className="min-h-screen text-white bg-[${website.theme.background}] font-sans">
      
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <span className="text-xl font-bold tracking-tight">${website.name}</span>
          <button className="rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2 text-sm font-bold shadow-lg">
            Connect Client
          </button>
        </div>
      </nav>

      {/* Sections list compiled dynamically from Buildora */}
      ${website.sections.map(sec => `
      {/* Section: ${sec.id} (${sec.type}) */}
      <section id="${sec.id}" className="${sec.styling.paddingY || 'py-16'} relative border-b border-white/5 bg-[${sec.styling.bgColor || '#09090B'}]">
        <div className="mx-auto max-w-7xl px-6 flex flex-col items-center">
          ${sec.widgets.map(w => {
            if (w.hidden) return "";
            if (w.type === "heading") {
              return `<h2 className="${w.styling.fontSize || 'text-4xl'} ${w.styling.fontWeight || 'font-extrabold'} text-center tracking-tight mb-4">${w.content}</h2>`;
            }
            if (w.type === "text") {
              return `<p className="text-neutral-400 text-center max-w-2xl mb-8 leading-relaxed">${w.content}</p>`;
            }
            if (w.type === "button") {
              return `<button className="rounded-xl bg-indigo-600 hover:bg-indigo-500 px-5 py-3 text-sm font-bold shadow-lg shadow-indigo-600/20">${w.content.label}</button>`;
            }
            if (w.type === "image") {
              return `<img src="${w.content.url}" alt="${w.content.alt}" className="rounded-2xl max-w-full h-auto my-6 border border-white/10" />`;
            }
            return `{/* Widget element type ${w.type} supported in custom templates */}`;
          }).join("\n          ")}
        </div>
      </section>`).join("\n      ")}

      {/* Elite Footer */}
      <footer className="border-t border-white/10 bg-neutral-950 py-12 text-center text-xs text-neutral-500">
        <p>© 2026 ${website.name}. All rights reserved. Packaged securely by Buildora.</p>
      </footer>

    </div>
  );
}`;
  };

  const handleCopyCode = () => {
    const code = exportType === "html" ? generateHTMLExport() : exportType === "nextjs" ? generateNextJSExport() : JSON.stringify(website, null, 2);
    navigator.clipboard.writeText(code);
    setExportCopied(true);
    setTimeout(() => setExportCopied(false), 2500);
  };

  const handleDownloadFile = () => {
    let content = "";
    let filename = "";

    if (exportType === "html") {
      content = generateHTMLExport();
      filename = `${(website.name || "website").toLowerCase().replace(/\s+/g, "-")}-design.html`;
    } else if (exportType === "nextjs") {
      content = generateNextJSExport();
      filename = `${(website.name || "website").toLowerCase().replace(/\s+/g, "-")}-page.tsx`;
    } else {
      content = JSON.stringify(website, null, 2);
      filename = `${(website.name || "website").toLowerCase().replace(/\s+/g, "-")}-backup.json`;
    }

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    triggerAlert(`Downloaded ${filename} successfully!`);
  };

  const triggerPDFDownload = () => {
    // Instantly triggers printer window formatted beautifully for paper capturing
    window.print();
    triggerAlert("PDF screenshot stream initialized.");
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white overflow-hidden">
      {/* Buildora Info Alert banner popup */}
      {infoAlert && (
        <div className="absolute bottom-6 right-6 z-50 flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-neutral-900 px-4 py-3 text-sm text-indigo-300 shadow-2xl animate-fade-in-up">
          <CheckCircle className="h-4 w-4 text-cyan-400 animate-bounce" />
          <span>{infoAlert}</span>
        </div>
      )}

      {/* Top Controller Bar */}
      <div className="flex h-14 items-center justify-between border-b border-white/10 bg-[#09090B] px-6 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-1.5 rounded-lg bg-white/5 hover:bg-white/10 px-3 py-1.5 text-xs font-semibold text-neutral-300 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
          <span className="text-sm font-bold bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
            Buildora Studio
          </span>
          <span className="hidden md:inline-block rounded-md bg-white/5 px-2 py-0.5 text-[10px] font-mono text-neutral-400">
            Active: {website.name}
          </span>
        </div>

        {/* Responsive Viewport Toggles */}
        <div className="flex items-center gap-1 bg-neutral-950 rounded-lg p-0.5 border border-white/5">
          <button
            onClick={() => setDevice("desktop")}
            className={`p-1.5 rounded-md transition-colors ${device === "desktop" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-white"}`}
            title="Desktop Viewport (1280px)"
          >
            <Monitor className="h-4 w-4" />
          </button>
          <button
            onClick={() => setDevice("laptop")}
            className={`p-1.5 rounded-md transition-colors ${device === "laptop" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-white"}`}
            title="Laptop Viewport (1024px)"
          >
            <Laptop className="h-4 w-4" />
          </button>
          <button
            onClick={() => setDevice("tablet")}
            className={`p-1.5 rounded-md transition-colors ${device === "tablet" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-white"}`}
            title="Tablet Viewport (768px)"
          >
            <Tablet className="h-4 w-4" />
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`p-1.5 rounded-md transition-colors ${device === "mobile" ? "bg-white/10 text-white" : "text-neutral-500 hover:text-white"}`}
            title="Mobile Viewport (375px)"
          >
            <Smartphone className="h-4 w-4" />
          </button>
        </div>

        {/* Global Toolbar Actions */}
        <div className="flex items-center gap-2">
          {/* Undo / Redo */}
          <div className="flex items-center gap-0.5 border-r border-white/10 pr-2 mr-2">
            <button
              onClick={handleUndo}
              disabled={historyIndex === 0}
              className={`p-1.5 rounded-md ${historyIndex === 0 ? "text-neutral-600" : "text-neutral-400 hover:text-white hover:bg-white/5"}`}
              title="Undo modification"
            >
              <Undo2 className="h-4 w-4" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex === history.length - 1}
              className={`p-1.5 rounded-md ${historyIndex === history.length - 1 ? "text-neutral-600" : "text-neutral-400 hover:text-white hover:bg-white/5"}`}
              title="Redo modification"
            >
              <Redo2 className="h-4 w-4" />
            </button>
          </div>

          <button
            onClick={() => setShowAiAssistant(true)}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 hover:bg-indigo-600/30 px-3 py-1.5 text-xs font-bold text-indigo-300 transition-all shadow-md shadow-indigo-500/5 animate-pulse"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" /> AI Assistant
          </button>

          <button
            onClick={() => setShowExportModal(true)}
            className="flex items-center gap-1.5 rounded-xl bg-white text-black hover:bg-neutral-200 px-3 py-1.5 text-xs font-bold transition-all shadow"
          >
            <Download className="h-3.5 w-3.5" /> Export Website
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER WORKSPACE */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* LEFT SIDEBAR: WIDGETS, AI & THEMES */}
        <div className="w-80 border-r border-white/10 bg-[#09090B] flex flex-col overflow-hidden shrink-0">
          <div className="flex border-b border-white/10 bg-black/40">
            <button
              onClick={() => setLeftTab("widgets")}
              className={`flex-1 py-3 text-xs font-bold transition-colors ${leftTab === "widgets" ? "text-indigo-400 border-b-2 border-indigo-500 bg-neutral-900/50" : "text-neutral-500 hover:text-neutral-200"}`}
            >
              Widgets
            </button>
            <button
              onClick={() => setLeftTab("ai-tools")}
              className={`flex-1 py-3 text-xs font-bold transition-colors ${leftTab === "ai-tools" ? "text-indigo-400 border-b-2 border-indigo-500 bg-neutral-900/50" : "text-neutral-500 hover:text-neutral-200"}`}
            >
              AI Toolbox
            </button>
            <button
              onClick={() => setLeftTab("themes")}
              className={`flex-1 py-3 text-xs font-bold transition-colors ${leftTab === "themes" ? "text-indigo-400 border-b-2 border-indigo-500 bg-neutral-900/50" : "text-neutral-500 hover:text-neutral-200"}`}
            >
              Themes
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            
            {/* WIDGETS LIST TAB */}
            {leftTab === "widgets" && (
              <div className="space-y-4">
                {/* Sections generators */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">1. Layout Sections</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleAddSection("hero")}
                      className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-2.5 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Layout className="h-3.5 w-3.5 text-indigo-400" />
                      <span>Hero Layer</span>
                    </button>
                    <button
                      onClick={() => handleAddSection("features")}
                      className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-2.5 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Grid className="h-3.5 w-3.5 text-purple-400" />
                      <span>Features Grid</span>
                    </button>
                    <button
                      onClick={() => handleAddSection("pricing")}
                      className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-2.5 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Star className="h-3.5 w-3.5 text-yellow-400" />
                      <span>Pricing Cards</span>
                    </button>
                    <button
                      onClick={() => handleAddSection("gallery")}
                      className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-2.5 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Image className="h-3.5 w-3.5 text-pink-400" />
                      <span>Gallery Row</span>
                    </button>
                  </div>
                </div>

                {/* Elements generators */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">2. Text & Media Widgets</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleAddWidget("heading")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Type className="h-4 w-4 text-cyan-400" />
                      <span className="font-semibold">Heading</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("text")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Type className="h-4 w-4 text-neutral-500" />
                      <span className="font-semibold">Paragraph</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("button")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Play className="h-4 w-4 text-indigo-400" />
                      <span className="font-semibold">Action Button</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("image")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Image className="h-4 w-4 text-emerald-400" />
                      <span className="font-semibold">Image</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("divider")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Sliders className="h-4 w-4 text-neutral-400" />
                      <span className="font-semibold">Line Divider</span>
                    </button>
                  </div>
                </div>

                {/* SaaS speciality blocks */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">3. SaaS & Interactive Elements</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleAddWidget("accordion")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Sliders className="h-4 w-4 text-indigo-300" />
                      <span className="font-semibold">Accordion</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("pricing-table")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span className="font-semibold">Pricing Tier</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("testimonials")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Type className="h-4 w-4 text-rose-400" />
                      <span className="font-semibold">Reviews Card</span>
                    </button>
                    <button
                      onClick={() => handleAddWidget("timeline")}
                      className="flex flex-col gap-1 rounded-xl border border-white/5 bg-neutral-900/50 hover:bg-neutral-900 p-3 text-xs text-left text-neutral-300 transition-colors"
                    >
                      <Layout className="h-4 w-4 text-amber-500" />
                      <span className="font-semibold">Timeline Row</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* AI TOOLBOX TAB */}
            {leftTab === "ai-tools" && (
              <div className="space-y-6">
                {/* Layout Suggester button */}
                <div className="rounded-xl border border-indigo-500/10 bg-indigo-950/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-400 mb-2">
                    <Sparkles className="h-4 w-4" /> Optimized Layout Optimizer
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed mb-4">
                    Instantly polish border radii, activate dynamic glassmorphism and apply high-contrast shadows across the active canvas.
                  </p>
                  <button
                    onClick={handleAILayoutSuggestion}
                    className="w-full rounded-lg bg-indigo-600 hover:bg-indigo-500 py-2 text-xs font-bold text-white transition-colors"
                  >
                    Optimize layout tokens
                  </button>
                </div>

                {/* AI Copywriter */}
                <div className="rounded-xl border border-white/5 bg-neutral-900/50 p-4 space-y-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-cyan-400">
                    <Cpu className="h-4 w-4" /> AI Copywriter & Rewrite
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Select any heading or paragraph on the canvas, choose a rewriting action below, and click rewrite.
                  </p>
                  <div className="flex gap-2">
                    <select
                      value={rewriteAction}
                      onChange={(e: any) => setRewriteAction(e.target.value)}
                      className="flex-1 rounded-lg bg-neutral-950 border border-white/10 px-2 py-1.5 text-xs focus:outline-none focus:border-cyan-400"
                    >
                      <option value="improve">Improve</option>
                      <option value="shorten">Shorten</option>
                      <option value="expand">Expand</option>
                      <option value="professional">Professional</option>
                      <option value="friendly">Friendly</option>
                    </select>
                    <button
                      onClick={handleAIRewrite}
                      disabled={rewriting || !selectedWidgetId}
                      className="rounded-lg bg-white hover:bg-neutral-200 text-black px-4 py-1.5 text-xs font-bold disabled:opacity-50 flex items-center gap-1 shrink-0"
                    >
                      {rewriting ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                      ) : (
                        "Rewrite"
                      )}
                    </button>
                  </div>
                </div>

                {/* AI Image Generator */}
                <div className="rounded-xl border border-white/5 bg-neutral-900/50 p-4 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-pink-400">
                    <Image className="h-4 w-4" /> AI Image Generator
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Select an image widget, describe what you'd like to generate, and render base64-encoded files.
                  </p>
                  <input
                    type="text"
                    placeholder="e.g., A sleek dark futuristic vector grid logo"
                    value={aiImagePrompt}
                    onChange={(e) => setAiImagePrompt(e.target.value)}
                    className="w-full rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-pink-400"
                  />
                  <button
                    onClick={handleAIGenerateImage}
                    disabled={generatingImage || !aiImagePrompt || !selectedWidgetId}
                    className="w-full rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 text-xs font-bold flex items-center justify-center gap-1"
                  >
                    {generatingImage ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-pink-400" /> Generating...
                      </>
                    ) : (
                      "Generate Asset"
                    )}
                  </button>
                </div>

                {/* AI Color Themes */}
                <div className="rounded-xl border border-white/5 bg-neutral-900/50 p-4 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-yellow-400">
                    <Palette className="h-4 w-4" /> AI Color Generator
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Describe a palette vibe to dynamically re-calculate primary, secondary, and accent colors.
                  </p>
                  <input
                    type="text"
                    placeholder="e.g., cyberpunk neon blue, luxury golden sunset"
                    value={aiColorPrompt}
                    onChange={(e) => setAiColorPrompt(e.target.value)}
                    className="w-full rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-yellow-400"
                  />
                  <button
                    onClick={handleAIGeneratePalette}
                    disabled={generatingPalette || !aiColorPrompt}
                    className="w-full rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white py-2 text-xs font-bold flex items-center justify-center gap-1"
                  >
                    {generatingPalette ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-yellow-400" /> Generating Palette...
                      </>
                    ) : (
                      "Generate Color Set"
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* THEMES TAB PANEL */}
            {leftTab === "themes" && (
              <div className="space-y-6">
                {/* Core theme font selection */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Typography Pairings</h4>
                  <div className="space-y-2">
                    {FONT_PRESETS.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => {
                          updateWebsiteState({ ...website, theme: { ...website.theme, fontFamily: p.heading } });
                          triggerAlert(`Font: ${p.heading} activated`);
                        }}
                        className={`w-full text-left rounded-xl border p-3 transition-all ${website.theme.fontFamily === p.heading ? "border-indigo-500 bg-indigo-500/10" : "border-white/5 bg-neutral-900/50 hover:bg-neutral-900"}`}
                      >
                        <h5 className="text-xs font-bold text-white mb-0.5">{p.name}</h5>
                        <p className="text-[10px] text-neutral-400">{p.heading} + {p.body}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Built-in color palettes */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Color Palettes</h4>
                  <div className="space-y-2">
                    {COLOR_PRESETS.map((p) => (
                      <button
                        key={p.name}
                        onClick={() => {
                          updateWebsiteState({
                            ...website,
                            theme: {
                              ...website.theme,
                              primary: p.primary,
                              secondary: p.secondary,
                              accent: p.accent,
                              secondaryAccent: p.secondaryAccent,
                              background: p.background,
                              surface: p.surface,
                              text: p.text,
                              secondaryText: p.secondaryText
                            }
                          });
                          triggerAlert(`Palette: ${p.name} activated`);
                        }}
                        className={`w-full text-left rounded-xl border p-3 transition-all flex items-center justify-between ${website.theme.accent === p.accent ? "border-indigo-500 bg-indigo-500/10" : "border-white/5 bg-neutral-900/50 hover:bg-neutral-900"}`}
                      >
                        <div>
                          <h5 className="text-xs font-bold text-white mb-0.5">{p.name}</h5>
                          <span className="text-[9px] text-neutral-500">Dark High Contrast</span>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <span className="h-3 w-3 rounded-full border border-white/10" style={{ backgroundColor: p.accent }} />
                          <span className="h-3 w-3 rounded-full border border-white/10" style={{ backgroundColor: p.secondaryAccent }} />
                          <span className="h-3 w-3 rounded-full border border-white/10" style={{ backgroundColor: p.background }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

        {/* CENTER INTERACTIVE WEBSITE CANVAS */}
        <div className="flex-1 overflow-y-auto p-8 flex justify-center bg-[#020205] relative select-none">
          {/* Backplane simulated grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />

          {/* Device wrapper width modifiers based on selection */}
          <div
            className={`transition-all duration-300 h-fit rounded-2xl bg-[#030014] border border-white/10 shadow-2xl relative overflow-hidden ${
              device === "desktop" ? "max-w-7xl w-full" :
              device === "laptop" ? "max-w-5xl w-full" :
              device === "tablet" ? "max-w-3xl w-full" :
              "max-w-md w-full"
            }`}
          >
            {/* Fake responsive title bar */}
            <div className="h-10 bg-neutral-950/80 border-b border-white/5 px-4 flex items-center justify-between text-[11px] text-neutral-500 font-mono">
              <span>https://buildora.io/canvas/{website.name.toLowerCase().replace(/\s+/g, "-")}</span>
              <span className="text-[10px] text-cyan-400 font-semibold">{device.toUpperCase()} MODE</span>
            </div>

            {/* Compiled website blocks inside canvas frame */}
            <div className="w-full text-white min-h-[500px]" style={{ fontFamily: website.theme.fontFamily }}>
              
              {/* Fake navigation header inside frame */}
              <nav className="h-16 border-b border-white/5 bg-black/40 px-6 flex items-center justify-between text-sm">
                <span className="font-bold tracking-tight">{website.name}</span>
                <div className="flex items-center gap-4 text-xs text-neutral-400">
                  <span>Showcase</span>
                  <span>Vaults</span>
                  <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20">Secure</span>
                </div>
              </nav>

              {/* Loop and render actual layout sections */}
              {website.sections.map((sec, secIdx) => {
                const isSecSelected = selectedSectionId === sec.id;

                return (
                  <div
                    key={sec.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSectionId(sec.id);
                      setSelectedWidgetId(null);
                    }}
                    className={`relative group/sec transition-all duration-300 border-y ${
                      isSecSelected ? "border-indigo-500 bg-indigo-500/5 ring-1 ring-indigo-500/20" : "border-transparent hover:border-white/10"
                    }`}
                    style={{ backgroundColor: sec.styling.bgColor || "#09090B" }}
                  >
                    
                    {/* Floating section controller overlay badges */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover/sec:opacity-100 z-30 flex items-center gap-1.5 rounded-lg bg-neutral-900 border border-white/10 p-1 shadow-lg transition-opacity">
                      <button
                        onClick={(e) => { e.stopPropagation(); moveSection(secIdx, "up"); }}
                        disabled={secIdx === 0}
                        className="p-1 text-neutral-400 hover:text-white disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); moveSection(secIdx, "down"); }}
                        disabled={secIdx === website.sections.length - 1}
                        className="p-1 text-neutral-400 hover:text-white disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); duplicateSection(secIdx); }}
                        className="p-1 text-neutral-400 hover:text-white"
                        title="Duplicate Section"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteSection(secIdx); }}
                        className="p-1 text-red-400 hover:text-red-300"
                        title="Delete Section"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className={`mx-auto max-w-7xl px-6 ${sec.styling.paddingY || 'py-16'} flex flex-col items-center`}>
                      {/* Loop widgets in section */}
                      {sec.widgets.map((w) => {
                        const isWidgetSelected = selectedWidgetId === w.id;

                        return (
                          <div
                            key={w.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedSectionId(sec.id);
                              setSelectedWidgetId(w.id);
                            }}
                            className={`relative w-full max-w-3xl my-2 p-3 rounded-xl transition-all cursor-pointer ${
                              isWidgetSelected ? "ring-2 ring-cyan-400 bg-cyan-400/5" : "hover:bg-white/5"
                            } ${w.hidden ? "opacity-30 border border-dashed border-red-500/40" : ""}`}
                          >
                            
                            {/* Render widgets based on element types */}
                            <div className={`w-full ${w.styling.alignment === "center" ? "text-center flex flex-col items-center justify-center" : w.styling.alignment === "right" ? "text-right flex flex-col items-end justify-end" : "text-left"}`}>
                              
                              {w.type === "heading" && (
                                <h2 className={`${w.styling.fontSize || 'text-4xl'} ${w.styling.fontWeight || 'font-extrabold'} tracking-tight text-white leading-tight`}>
                                  {w.content}
                                </h2>
                              )}

                              {w.type === "text" && (
                                <p className={`text-neutral-400 leading-relaxed ${w.styling.fontSize || 'text-base'}`}>
                                  {w.content}
                                </p>
                              )}

                              {w.type === "button" && (
                                <button
                                  className={`rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/20`}
                                >
                                  {w.content.label || "Action Item"}
                                </button>
                              )}

                              {w.type === "image" && (
                                <img
                                  src={w.content.url}
                                  alt={w.content.alt || "Mockup graphic"}
                                  className="rounded-2xl max-h-80 object-cover border border-white/10 my-4 shadow-lg"
                                  referrerPolicy="no-referrer"
                                />
                              )}

                              {w.type === "accordion" && (
                                <div className="space-y-2.5 w-full max-w-lg my-2">
                                  {(Array.isArray(w.content) ? w.content : []).map((it: any, i: number) => (
                                    <div key={i} className="rounded-xl border border-white/5 bg-neutral-900/60 p-4 text-left">
                                      <h4 className="font-bold text-sm text-white flex items-center justify-between">
                                        <span>{it.title}</span>
                                        <ChevronDown className="h-4 w-4 text-neutral-500" />
                                      </h4>
                                      <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                                        {it.content}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {w.type === "pricing-table" && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full my-4">
                                  {(Array.isArray(w.content) ? w.content : []).map((it: any, i: number) => (
                                    <div key={i} className={`rounded-xl border ${it.popular ? 'border-indigo-500 bg-indigo-950/30' : 'border-white/5 bg-[#09090B]'} p-5 text-left flex flex-col justify-between`}>
                                      <div>
                                        <span className="text-[9px] font-mono tracking-wider text-indigo-400 uppercase">Tier</span>
                                        <h4 className="font-bold text-sm text-white mb-1">{it.name}</h4>
                                        <p className="text-xl font-black text-white mt-2 mb-4">{it.price}</p>
                                        <ul className="space-y-1.5 mb-6 text-[11px] text-neutral-400">
                                          {(it.features || []).map((f: string) => (
                                            <li key={f}>✓ {f}</li>
                                          ))}
                                        </ul>
                                      </div>
                                      <button className="w-full rounded-lg bg-white/5 border border-white/10 text-white py-2 text-[10px] font-bold">Acquire Tier</button>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {w.type === "testimonials" && (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full my-4">
                                  {(Array.isArray(w.content) ? w.content : []).map((it: any, i: number) => (
                                    <div key={i} className="rounded-xl border border-white/5 bg-neutral-900/40 p-4 text-left">
                                      <p className="text-xs text-neutral-300 italic mb-4">"{it.message}"</p>
                                      <h5 className="font-bold text-xs text-white">{it.name}</h5>
                                      <span className="text-[9px] text-neutral-500">{it.role}</span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {w.type === "timeline" && (
                                <div className="space-y-4 w-full max-w-md my-2 text-left">
                                  {(Array.isArray(w.content) ? w.content : []).map((it: any, i: number) => (
                                    <div key={i} className="border-l-2 border-indigo-500 pl-4 py-1">
                                      <h4 className="font-bold text-xs text-white">{it.title}</h4>
                                      <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                                        {it.description}
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {w.type === "divider" && (
                                <div className="w-full border-t border-white/10 my-4"></div>
                              )}

                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {website.sections.length === 0 && (
                <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-white/10 rounded-xl my-6">
                  <LayoutGrid className="h-10 w-10 text-neutral-600 mb-3 animate-pulse" />
                  <p className="text-sm text-neutral-400 mb-4">Your canvas is empty! Add a section or use the AI Assistant.</p>
                  <button
                    onClick={() => handleAddSection("hero")}
                    className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-500 transition-colors"
                  >
                    Add Default Hero Section
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>

        {/* RIGHT SIDEBAR: PROPERTIES SELECTOR & CONTROLS */}
        <div className="w-80 border-l border-white/10 bg-[#09090B] flex flex-col overflow-hidden shrink-0">
          <div className="h-12 border-b border-white/10 flex items-center px-4 bg-black/40">
            <span className="text-xs font-bold tracking-wider uppercase text-neutral-400 flex items-center gap-1.5">
              <Settings className="h-4 w-4 text-cyan-400" /> Properties Editor
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {activeWidget ? (
              <div className="space-y-6">
                
                {/* Active Widget indicator */}
                <div className="rounded-xl border border-white/5 bg-neutral-950 p-3">
                  <span className="text-[9px] font-mono text-cyan-400 tracking-widest uppercase">Selected Widget</span>
                  <h4 className="text-xs font-bold text-white capitalize mt-1 flex items-center justify-between">
                    <span>{activeWidget.type} Block</span>
                    <button
                      onClick={duplicateActiveWidget}
                      className="p-1 rounded bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white"
                      title="Duplicate Widget"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </h4>
                </div>

                {/* Content Editor inputs */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Content Parameters</h4>
                  
                  {typeof activeWidget.content === "string" && (
                    <textarea
                      value={activeWidget.content}
                      onChange={(e) => updateWidgetContent(e.target.value)}
                      className="w-full rounded-xl bg-neutral-950 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 h-24"
                    />
                  )}

                  {activeWidget.type === "button" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-[9px] font-mono text-neutral-500 block mb-1">Button Label</label>
                        <input
                          type="text"
                          value={activeWidget.content.label || ""}
                          onChange={(e) => updateWidgetContent({ ...activeWidget.content, label: e.target.value })}
                          className="w-full rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-mono text-neutral-500 block mb-1">Anchor Link target</label>
                        <input
                          type="text"
                          value={activeWidget.content.target || ""}
                          onChange={(e) => updateWidgetContent({ ...activeWidget.content, target: e.target.value })}
                          className="w-full rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                  )}

                  {activeWidget.type === "image" && (
                    <div className="space-y-3">
                      <div>
                        <label className="text-[9px] font-mono text-neutral-500 block mb-1">Image URL</label>
                        <input
                          type="text"
                          value={activeWidget.content.url || ""}
                          onChange={(e) => updateWidgetContent({ ...activeWidget.content, url: e.target.value })}
                          className="w-full rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-mono text-neutral-500 block mb-1">Alt description</label>
                        <input
                          type="text"
                          value={activeWidget.content.alt || ""}
                          onChange={(e) => updateWidgetContent({ ...activeWidget.content, alt: e.target.value })}
                          className="w-full rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Spacing and margins */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Alignment Parameters</h4>
                  <div className="flex gap-1.5 bg-neutral-950 rounded-lg p-0.5 border border-white/5">
                    {(["left", "center", "right", "justify"] as const).map((align) => (
                      <button
                        key={align}
                        onClick={() => updateWidgetStyling({ alignment: align })}
                        className={`flex-1 p-1.5 rounded-md text-xs font-semibold flex justify-center transition-colors ${activeWidget.styling.alignment === align ? "bg-white/10 text-white" : "text-neutral-500 hover:text-white"}`}
                      >
                        {align === "left" && <AlignLeft className="h-3.5 w-3.5" />}
                        {align === "center" && <AlignCenter className="h-3.5 w-3.5" />}
                        {align === "right" && <AlignRight className="h-3.5 w-3.5" />}
                        {align === "justify" && <AlignJustify className="h-3.5 w-3.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font sizes */}
                {activeWidget.type === "heading" && (
                  <div>
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Heading Scale</h4>
                    <select
                      value={activeWidget.styling.fontSize || "text-3xl"}
                      onChange={(e) => updateWidgetStyling({ fontSize: e.target.value })}
                      className="w-full rounded-lg bg-neutral-950 border border-white/10 px-2 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="text-lg">Small (text-lg)</option>
                      <option value="text-2xl">Medium (text-2xl)</option>
                      <option value="text-3xl">Large (text-3xl)</option>
                      <option value="text-4xl">H3 Title (text-4xl)</option>
                      <option value="text-5xl">H2 Display (text-5xl)</option>
                      <option value="text-6xl">H1 Giant (text-6xl)</option>
                    </select>
                  </div>
                )}

                {/* Operations */}
                <div className="border-t border-white/10 pt-4 space-y-2">
                  <button
                    onClick={toggleWidgetVisibility}
                    className="w-full flex items-center justify-between rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-2 text-xs text-neutral-300 transition-colors"
                  >
                    <span className="flex items-center gap-1.5">
                      {activeWidget.hidden ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5 text-red-400" /> Hidden Block
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5 text-cyan-400" /> Active Block
                        </>
                      )}
                    </span>
                    <span className="text-[9px] font-mono text-neutral-500">Toggle Visibility</span>
                  </button>

                  <button
                    onClick={deleteActiveWidget}
                    className="w-full flex items-center gap-1.5 justify-center rounded-xl bg-red-600/10 hover:bg-red-600/20 border border-red-500/20 text-red-400 px-3 py-2 text-xs font-bold transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove Widget
                  </button>
                </div>

              </div>
            ) : activeSection ? (
              <div className="space-y-6">
                {/* Active Section info */}
                <div className="rounded-xl border border-white/5 bg-neutral-950 p-3">
                  <span className="text-[9px] font-mono text-indigo-400 tracking-widest uppercase">Selected Section</span>
                  <h4 className="text-xs font-bold text-white capitalize mt-1">
                    {activeSection.type} Section Layer
                  </h4>
                </div>

                {/* Spacing padding controls */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Section Padding (Y-axis)</h4>
                  <select
                    value={activeSection.styling.paddingY || "py-16"}
                    onChange={(e) => {
                      const sections = website.sections.map(s => s.id === activeSection.id ? { ...s, styling: { ...s.styling, paddingY: e.target.value } } : s);
                      updateWebsiteState({ ...website, sections });
                    }}
                    className="w-full rounded-lg bg-neutral-950 border border-white/10 px-2 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-400"
                  >
                    <option value="py-8">Tight (py-8)</option>
                    <option value="py-12">Compact (py-12)</option>
                    <option value="py-16">Standard (py-16)</option>
                    <option value="py-20">Generous (py-20)</option>
                    <option value="py-24">Cinematic (py-24)</option>
                  </select>
                </div>

                {/* Background Solid Color picker */}
                <div>
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 mb-2">Background Color</h4>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={activeSection.styling.bgColor || "#09090B"}
                      onChange={(e) => {
                        const sections = website.sections.map(s => s.id === activeSection.id ? { ...s, styling: { ...s.styling, bgColor: e.target.value } } : s);
                        updateWebsiteState({ ...website, sections });
                      }}
                      className="h-8 w-12 rounded bg-transparent border border-white/10 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={activeSection.styling.bgColor || "#09090B"}
                      onChange={(e) => {
                        const sections = website.sections.map(s => s.id === activeSection.id ? { ...s, styling: { ...s.styling, bgColor: e.target.value } } : s);
                        updateWebsiteState({ ...website, sections });
                      }}
                      className="flex-1 rounded-lg bg-neutral-950 border border-white/10 px-3 py-1.5 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Section operations */}
                <div className="border-t border-white/10 pt-4">
                  <button
                    onClick={() => {
                      const idx = website.sections.findIndex(s => s.id === activeSection.id);
                      deleteSection(idx);
                    }}
                    className="w-full flex items-center gap-1.5 justify-center rounded-xl bg-red-600/10 hover:bg-red-600/20 border border-red-500/20 text-red-400 px-3 py-2 text-xs font-bold transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Remove Section
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <LayoutGrid className="h-8 w-8 text-neutral-700 mx-auto mb-2 animate-pulse" />
                <p className="text-xs text-neutral-500">Please select any section or widget item on the center canvas to customize parameters.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* MODAL: AI ASSISTANT LAYOUT GENERATOR */}
      {showAiAssistant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-2xl border border-indigo-500/30 bg-neutral-950 p-6 shadow-2xl relative overflow-hidden animate-fade-in-up">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-cyan-400" />

            <div className="flex items-center gap-2 mb-4 text-xs font-bold text-indigo-400 uppercase tracking-widest">
              <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" /> Deep Gemini AI Generation
            </div>

            <h3 className="text-xl font-extrabold text-white mb-2 tracking-tight">AI Website Layout Generator</h3>
            <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
              Describe your startup, creative vision, local bakery, or ecommerce platform. Buildora AI calculates colors, copywriting, grids, and pricing lists instantly.
            </p>

            {aiError && (
              <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400">
                ⚠️ {aiError}
              </div>
            )}

            <div className="space-y-4">
              <textarea
                placeholder="e.g., A minimalist futuristic luxury watch boutique styled in slate gold."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                disabled={aiGenerating}
                className="w-full rounded-xl bg-neutral-900 border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 h-28"
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowAiAssistant(false)}
                  disabled={aiGenerating}
                  className="rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 px-4 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAIGenerateLayout}
                  disabled={aiGenerating || !aiPrompt}
                  className="group flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 disabled:opacity-50"
                >
                  {aiGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-cyan-400" /> Computing Framework...
                    </>
                  ) : (
                    <>
                      Compile AI Website <ArrowUp className="h-3 w-3 rotate-90" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EXPORT WEBSITE BUNDLE */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-neutral-950 p-6 shadow-2xl relative animate-fade-in-up">
            <h3 className="text-xl font-bold text-white mb-2">Export Complete Website Package</h3>
            <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
              Acquire clean, production-ready frameworks tailored directly from your browser's persistent sandbox.
            </p>

            <div className="flex border-b border-white/10 mb-4 bg-neutral-900 p-0.5 rounded-lg">
              <button
                onClick={() => { setExportType("html"); setExportCopied(false); }}
                className={`flex-1 py-2 text-xs font-bold rounded-md ${exportType === "html" ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"}`}
              >
                Single index.html
              </button>
              <button
                onClick={() => { setExportType("nextjs"); setExportCopied(false); }}
                className={`flex-1 py-2 text-xs font-bold rounded-md ${exportType === "nextjs" ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"}`}
              >
                Next.js Component
              </button>
              <button
                onClick={() => { setExportType("backup"); setExportCopied(false); }}
                className={`flex-1 py-2 text-xs font-bold rounded-md ${exportType === "backup" ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"}`}
              >
                JSON Backup
              </button>
            </div>

            {/* Code container display */}
            <div className="relative mb-6">
              <pre className="w-full rounded-xl bg-neutral-900 p-4 text-xs font-mono text-neutral-300 h-64 overflow-y-auto border border-white/5 whitespace-pre-wrap select-all">
                {exportType === "html" ? generateHTMLExport() : exportType === "nextjs" ? generateNextJSExport() : JSON.stringify(website, null, 2)}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={triggerPDFDownload}
                className="text-xs text-indigo-400 font-semibold hover:text-indigo-300 transition-colors flex items-center gap-1"
              >
                <FileCode className="h-4 w-4" /> Download PDF Screenshot (Vector Print)
              </button>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={() => setShowExportModal(false)}
                  className="rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 px-4 py-2 text-xs font-semibold"
                >
                  Close
                </button>
                <button
                  onClick={handleCopyCode}
                  className="rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-white/10 text-neutral-200 px-5 py-2 text-xs font-semibold flex items-center gap-1"
                >
                  {exportCopied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" /> Copied Code!
                    </>
                  ) : (
                    "Copy Source"
                  )}
                </button>
                <button
                  onClick={handleDownloadFile}
                  className="rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-600/20"
                >
                  <Download className="h-4 w-4" /> Download File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
