import React from "react";

interface BuildoraLogoProps {
  className?: string;
  showText?: boolean;
  iconOnly?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  theme?: "dark" | "light";
}

export default function BuildoraLogo({
  className = "",
  showText = true,
  iconOnly = false,
  size = "md",
  theme = "dark",
}: BuildoraLogoProps) {
  const sizeClasses = {
    xs: { icon: "h-6 w-6", text: "text-sm gap-1.5" },
    sm: { icon: "h-8 w-8", text: "text-base gap-2" },
    md: { icon: "h-10 w-10", text: "text-xl gap-2.5" },
    lg: { icon: "h-14 w-14", text: "text-3xl gap-3.5" },
    xl: { icon: "h-20 w-20", text: "text-5xl gap-4" },
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`flex items-center ${currentSize.text} ${className}`}>
      {/* Pixel-perfect stylized 'B' vector logo */}
      <svg
        className={`${currentSize.icon} select-none`}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Top Lobe of 'B' - Royal Brand Blue */}
        <path
          d="M 22 12 H 54 C 70 12 80 20 80 31 C 80 42 70 50 54 50 H 12 V 22 C 12 16.5 16.5 12 22 12 Z"
          fill="#2563EB"
        />

        {/* Top Lobe Inner elements (mock web editor layout / browser dots) */}
        {/* Two small rounded header mock buttons */}
        <rect x="20" y="20" width="8" height="6" rx="1.5" fill="white" />
        <rect x="31" y="20" width="8" height="6" rx="1.5" fill="white" />

        {/* Horizontal nav/wireframe card */}
        <rect x="20" y="30" width="38" height="14" rx="2" fill="white" />
        <rect x="20" y="35" width="32" height="9" rx="1" fill="#2563EB" />

        {/* Bottom Lobe of 'B' - Emerald Web Green */}
        <path
          d="M 12 50 H 54 C 70 50 80 58 80 69 C 80 80 70 88 54 88 H 22 C 16.5 88 12 83.5 12 78 V 50 Z"
          fill="#059669"
        />

        {/* Interactive layout blocks crossing middle boundary & bottom lobe */}
        <rect x="18" y="47" width="22" height="23" fill="#0284C7" />
        <rect x="40" y="47" width="2" height="23" fill="white" />

        {/* Dark Gray Floating Cursor Pointer with a drop-shadow */}
        <g filter="url(#cursor-shadow-filter)">
          <path
            d="M 48 60 L 68 80 L 60 80 L 65 90 L 59 93 L 54 83 L 48 88 Z"
            fill="#18181B"
            stroke="white"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Drop shadow configuration */}
        <defs>
          <filter id="cursor-shadow-filter" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="1" dy="1.5" stdDeviation="1" floodColor="#000" floodOpacity="0.35" />
          </filter>
        </defs>
      </svg>

      {/* Text 'Buildora' adapts seamlessly to dark or light viewport theme context */}
      {!iconOnly && showText && (
        <span
          className={`font-bold tracking-tight select-none ${
            theme === "dark"
              ? "bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent"
              : "text-neutral-900"
          }`}
        >
          Buildora
        </span>
      )}
    </div>
  );
}
