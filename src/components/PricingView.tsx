import React, { useState } from "react";
import { Check, Sparkles, HelpCircle, ShieldCheck } from "lucide-react";

export default function PricingView() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans = [
    {
      name: "Starter Core",
      price: billingCycle === "monthly" ? "$0" : "$0",
      description: "Ideal for individual developers, creators, and single-canvas sandbox builders.",
      features: [
        "1 Actively Saved Canvas",
        "Standard Local Persistence",
        "Complete HTML Exporter",
        "Universal Google Font Pairer",
        "Standard Core Templates",
        "Direct JPG Screenshot Capture"
      ],
      cta: "Launch Free Canvas",
      popular: false,
      accent: "from-neutral-800 to-neutral-900"
    },
    {
      name: "Quantum Pro",
      price: billingCycle === "monthly" ? "$19" : "$12",
      description: "Our gold standard. Tailored to founders, freelancers, and active designers.",
      features: [
        "Unlimited Generated Canvas Layouts",
        "Complete Google Maps Integration",
        "Advanced AI Copywriting Tools",
        "AI Color Generator & Palettes",
        "Unlimited ZIP Code Packages",
        "Full Vector PDF Exporting",
        "SLA Speed Ingress Routing"
      ],
      cta: "Acquire Pro Access",
      popular: true,
      accent: "from-indigo-600 to-cyan-500"
    },
    {
      name: "Enterprise Prime",
      price: billingCycle === "monthly" ? "$89" : "$59",
      description: "Engineered for agency collections, collaborative startups, and custom domains.",
      features: [
        "Custom Custom HTML & JS Injectors",
        "Dedicated Private Node Routing",
        "24/7 Dedicated Brand Specialists",
        "Custom SSL Encryption Setup",
        "Team Canvas Collaboration",
        "Weekly Custom AI Preset Training",
        "Priority Alpha Feature Access"
      ],
      cta: "Contact Enterprise",
      popular: false,
      accent: "from-neutral-900 to-neutral-950"
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300 ring-1 ring-inset ring-indigo-500/20 mb-3">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" /> Subscription Pricing
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
          Simple Pricing. Built for Scale.
        </h1>
        <p className="text-neutral-400 max-w-2xl mx-auto text-base">
          Unlock maximum generation speeds, secure full Next.js package exports, and craft high-performance websites without borders.
        </p>

        {/* Toggle billing */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={`text-sm ${billingCycle === "monthly" ? "text-white font-semibold" : "text-neutral-400"}`}>
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-neutral-800 transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            role="switch"
            aria-checked={billingCycle === "yearly"}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-indigo-500 shadow ring-0 transition duration-200 ease-in-out ${
                billingCycle === "yearly" ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-sm flex items-center gap-1.5 ${billingCycle === "yearly" ? "text-white font-semibold" : "text-neutral-400"}`}>
            Yearly <span className="rounded-full bg-cyan-400/10 px-2 py-0.5 text-[10px] font-medium text-cyan-400 ring-1 ring-inset ring-cyan-400/20">Save up to 40%</span>
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
        {plans.map((plan, idx) => (
          <div
            key={plan.name}
            className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border ${
              plan.popular
                ? "border-indigo-500 shadow-2xl shadow-indigo-500/10 bg-neutral-950"
                : "border-white/10 bg-[#09090B] shadow-xl"
            } p-8`}
          >
            {/* Pop badge */}
            {plan.popular && (
              <span className="absolute right-6 top-6 inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                ★ MOST SELECTED
              </span>
            )}

            <div>
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <p className="text-xs text-neutral-400 mb-6 leading-relaxed max-w-xs">{plan.description}</p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">{plan.price}</span>
                <span className="text-sm text-neutral-500 font-medium">/{billingCycle === "monthly" ? "mo" : "mo, billed yearly"}</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm text-neutral-300">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 ring-1 ring-indigo-500/20">
                      <Check className="h-3 w-3 text-indigo-400" />
                    </div>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              className={`w-full rounded-xl py-3 text-sm font-bold transition-all duration-300 ${
                plan.popular
                  ? "bg-gradient-to-r from-indigo-600 to-cyan-500 text-white hover:from-indigo-500 hover:to-cyan-400 shadow-lg shadow-indigo-600/30"
                  : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Guarantee Badge */}
      <div className="max-w-xl mx-auto rounded-2xl bg-neutral-900/50 border border-white/10 p-5 flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
        <ShieldCheck className="h-10 w-10 text-cyan-400 shrink-0" />
        <div>
          <h4 className="text-sm font-semibold text-white mb-1">100% Risk Free Sandbox Sandbox Sandbox</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Since Buildora uses client-side Local Storage configurations, your free draft layouts remain yours forever on your machine. Upgrade at any time to export unlimited server integrations.
          </p>
        </div>
      </div>
    </div>
  );
}
