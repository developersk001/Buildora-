import React, { useState } from "react";
import { RESOURCES_LIST } from "../data";
import { Download, CheckCircle, HelpCircle, FileDown, Layers, ArrowUpRight } from "lucide-react";

export default function ResourcesView() {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const handleDownload = (id: string, title: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      setSuccessId(id);
      
      // Trigger a client-side text file download for simulation of download
      const element = document.createElement("a");
      const file = new Blob([`Buildora Resource Asset: ${title}\nSecure Sandbox Client Resource Pack compiled 2026.`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${title.toLowerCase().replace(/\s+/g, "-")}-pack.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setTimeout(() => {
        setSuccessId(null);
      }, 4000);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 ring-1 ring-inset ring-cyan-500/20 mb-3">
          <Layers className="h-3.5 w-3.5" /> High-Fidelity UI Assets
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Designer Resources & Starter Kits
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-base">
          Accelerate your digital production speed. Download pristine mockups, Figma configurations, and fully responsive boilerplate routers.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {RESOURCES_LIST.map((res) => {
          const isDownloading = downloadingId === res.id;
          const isSuccess = successId === res.id;

          return (
            <div
              key={res.id}
              className="relative group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#09090B] p-6 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-indigo-500/10"
            >
              {/* Blur gradient behind card */}
              <div className="absolute -right-16 -top-16 h-32 w-32 rounded-full bg-indigo-500/5 blur-3xl transition-opacity group-hover:opacity-100" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-indigo-300 ring-1 ring-inset ring-white/10">
                    {res.type}
                  </span>
                  <span className="text-xs font-mono text-neutral-500">{res.size}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                  {res.title}
                  <ArrowUpRight className="h-4 w-4 text-neutral-600 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                  {res.description}
                </p>
              </div>

              <button
                onClick={() => handleDownload(res.id, res.title)}
                disabled={isDownloading || isSuccess}
                className={`w-full rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSuccess
                    ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/30"
                    : isDownloading
                    ? "bg-indigo-600/40 text-neutral-300 cursor-wait"
                    : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                }`}
              >
                {isSuccess ? (
                  <>
                    <CheckCircle className="h-4 w-4 text-emerald-400 animate-bounce" />
                    Asset Capture Complete
                  </>
                ) : isDownloading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Packaging Resource...
                  </>
                ) : (
                  <>
                    <FileDown className="h-4 w-4" />
                    Initiate Download
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Info FAQ Banner */}
      <div className="rounded-2xl border border-white/10 bg-neutral-900/40 p-6 md:p-8 backdrop-blur-md">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-cyan-400" /> Frequently Asked Resources Questions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <h4 className="font-semibold text-white mb-1">Are these licenses commercially safe?</h4>
            <p className="text-neutral-400 leading-relaxed">
              Yes. All templates, layouts, designs, and code structures exported by Buildora are licensed under the Apache 2.0 / MIT framework, which allows full commercial, personal, and enterprise deployment.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-1">How can I import custom assets?</h4>
            <p className="text-neutral-400 leading-relaxed">
              Inside our drag-and-drop workspace, you can paste direct image URLs, SVG paths, or standard embed blocks to display bespoke components on your responsive canvas instantly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
