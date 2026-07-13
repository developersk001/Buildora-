import React, { useState } from "react";
import { Layers, Send, Twitter, Github, Linkedin, ShieldCheck, Heart } from "lucide-react";
import BuildoraLogo from "./BuildoraLogo";

interface FooterProps {
  setActivePage: (page: string) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#09090B] text-neutral-400">
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Brand Col */}
          <div className="lg:col-span-4">
            <button
              onClick={() => setActivePage("home")}
              className="flex items-center gap-2 text-xl font-bold tracking-tight text-white focus:outline-none mb-4"
              id="footer-logo-btn"
            >
              <BuildoraLogo size="sm" showText={true} />
            </button>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mb-6">
              Create premium, fully responsive, dark styled websites instantly using the next-generation Gemini AI engine. No credit cards, no logins, absolute local privacy.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Buildora Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Buildora GitHub">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Buildora LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links Cols */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Features</h3>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => setActivePage("builder")} className="hover:text-white transition-colors">AI Generator</button></li>
                <li><button onClick={() => setActivePage("builder")} className="hover:text-white transition-colors">Drag & Drop</button></li>
                <li><button onClick={() => setActivePage("builder")} className="hover:text-white transition-colors">Responsive Preview</button></li>
                <li><button onClick={() => setActivePage("builder")} className="hover:text-white transition-colors">Clean Exporter</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Templates</h3>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => setActivePage("templates")} className="hover:text-white transition-colors">Fintech Portals</button></li>
                <li><button onClick={() => setActivePage("templates")} className="hover:text-white transition-colors">UX Portfolios</button></li>
                <li><button onClick={() => setActivePage("templates")} className="hover:text-white transition-colors">Creative Studios</button></li>
                <li><button onClick={() => setActivePage("templates")} className="hover:text-white transition-colors">SaaS Builders</button></li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Resources</h3>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => setActivePage("docs")} className="hover:text-white transition-colors">Guides & Docs</button></li>
                <li><button onClick={() => setActivePage("resources")} className="hover:text-white transition-colors">UI Glassmorphism</button></li>
                <li><button onClick={() => setActivePage("pricing")} className="hover:text-white transition-colors">SaaS Pricing</button></li>
                <li><button onClick={() => setActivePage("docs")} className="hover:text-white transition-colors">API References</button></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Col */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">Subscribe to Quantum Pulse</h3>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              Get the latest design trends, premium templates, and secret CSS variables straight to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="name@agency.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-neutral-900 px-4 py-2.5 pr-10 text-sm text-white placeholder-neutral-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors"
                  aria-label="Submit email newsletter"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {subscribed && (
                <span className="text-xs text-emerald-400 font-medium animate-fade-in">
                  ✓ Connection initialized! Thank you for subscribing.
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-cyan-400" />
            <span>Secure Client Sandbox • Standard GDPR Compliant</span>
          </div>
          <div className="flex items-center gap-1">
            <span>© 2026 Buildora. Made with</span>
            <Heart className="h-3 w-3 text-red-500 fill-red-500 animate-pulse" />
            <span>in the Cloud. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
