import React, { useState } from "react";
import { DOCS_SECTIONS } from "../data";
import { BookOpen, Search, Sparkles, Terminal, FileCode, CheckCircle } from "lucide-react";

export default function DocsView() {
  const [selectedSlug, setSelectedSlug] = useState("introduction");
  const [searchQuery, setSearchQuery] = useState("");

  const allItems = DOCS_SECTIONS.flatMap(section => section.items);
  const filteredSections = DOCS_SECTIONS.map(section => {
    const items = section.items.filter(item => 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return { ...section, items };
  }).filter(section => section.items.length > 0);

  const activeArticle = allItems.find(item => item.slug === selectedSlug) || allItems[0];

  const formatMarkdown = (text: string) => {
    // Simple markdown helper for bold and list structures in docs
    return text.split("\n").map((line, idx) => {
      let content = line;
      // Bold text formatting
      content = content.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>');
      // Bullet items formatting
      if (line.startsWith("- ")) {
        return (
          <li key={idx} className="ml-4 list-disc text-neutral-300 my-1.5" dangerouslySetInnerHTML={{ __html: content.substring(2) }} />
        );
      }
      return (
        <p key={idx} className="my-3 text-neutral-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: content }} />
      );
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Header */}
      <div className="mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-3">
          <BookOpen className="h-3.5 w-3.5" /> Documentation Center
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Buildora Knowledge Base</h1>
        <p className="text-neutral-400 max-w-2xl text-base">
          Learn how to leverage our AI website builder, master grid drag-and-drop systems, and export clean, production-ready code.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-4 bg-[#09090B] border border-white/10 rounded-2xl p-5 shadow-2xl">
          {/* Search bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-3 h-4 w-4 text-neutral-500" />
            <input
              type="text"
              placeholder="Search guides, variables..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl bg-neutral-950 border border-white/10 px-9 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div className="space-y-6">
            {filteredSections.map((section, sIdx) => (
              <div key={sIdx}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3 px-2">
                  {section.title}
                </h3>
                <ul className="space-y-1">
                  {section.items.map((item) => (
                    <li key={item.slug}>
                      <button
                        onClick={() => setSelectedSlug(item.slug)}
                        className={`w-full text-left px-3 py-2 text-sm rounded-xl transition-all duration-200 flex items-center justify-between ${
                          selectedSlug === item.slug
                            ? "bg-indigo-600/20 text-white border-l-4 border-indigo-500"
                            : "text-neutral-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span>{item.title}</span>
                        {item.slug.includes("ai") && (
                          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {filteredSections.length === 0 && (
              <p className="text-sm text-neutral-500 text-center py-4">No documentation matches your query.</p>
            )}
          </div>
        </div>

        {/* Article Reading View */}
        <div className="lg:col-span-8 bg-neutral-900/50 border border-white/10 rounded-2xl p-6 md:p-10 shadow-2xl backdrop-blur-md">
          {activeArticle ? (
            <article className="prose prose-invert max-w-none">
              <div className="flex items-center gap-2 mb-4 text-xs text-indigo-400 uppercase tracking-widest font-semibold">
                <span>Article</span>
                <span>•</span>
                <span>Self-hosted Privacy Sandbox</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-6 tracking-tight border-b border-white/10 pb-4 flex items-center gap-3">
                {activeArticle.title}
              </h2>
              
              <div className="text-neutral-300 space-y-4">
                {formatMarkdown(activeArticle.content)}
              </div>

              {/* Informative helper banner inside docs */}
              <div className="mt-8 rounded-xl bg-cyan-950/20 border border-cyan-500/20 p-5 flex gap-4">
                <Terminal className="h-6 w-6 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-white mb-1">Local Autosave Terminal Logs</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    All browser events, canvas adjustments, and text rewrites compile directly to local JSON formats in your browser's persistent key-value store. You can export layout states instantly to clear client caches.
                  </p>
                </div>
              </div>
            </article>
          ) : (
            <div className="text-center py-12">
              <p className="text-neutral-500 text-sm">Please select an article on the left pane.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
