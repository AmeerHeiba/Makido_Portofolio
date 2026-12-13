import React from "react";

interface MakidoLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Official MAKIDO geometric stencil logo faithful to makido-brand-guide.pdf:
 * - Slanted parallel M bars + chevron A + geometric K + I with silver-gray (#9AA3A8) square dot
 *   and dynamic upward arrow slash into D + split circular O.
 */
export function MakidoLogo({
  variant = "light",
  showTagline = false,
  className = "",
  size = "md",
}: MakidoLogoProps) {
  const heightMap = {
    sm: 24,
    md: 30,
    lg: 44,
  };
  const svgHeight = heightMap[size];
  const svgWidth = Math.round(svgHeight * 4.7);
  const mainFill = variant === "light" ? "#F6F3EE" : "url(#makidoLogoGrad)";
  const subColor = variant === "light" ? "#D5CED0" : "#3A1018";

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 282 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="MAKIDO"
      >
        <defs>
          <linearGradient id="makidoLogoGrad" x1="0" y1="0" x2="282" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5A1823" />
            <stop offset="48%" stopColor="#0A0506" />
            <stop offset="100%" stopColor="#5A1823" />
          </linearGradient>
        </defs>

        {/* M — two bold slanted diagonal strokes */}
        <polygon points="24,6 36,6 16,54 4,54" fill={mainFill} />
        <polygon points="42,6 54,6 34,54 22,54" fill={mainFill} />

        {/* A — sharp open chevron */}
        <polygon points="68,6 81,6 99,54 86,54 74.5,21 63,54 50,54" fill={mainFill} />

        {/* K — vertical stem + curved top/bottom stencil arms */}
        <rect x="105" y="6" width="12" height="48" fill={mainFill} />
        <path
          d="M119 26C128 24 134 17 136 6H149C147 20 140 29 128 33C141 37 148 44 150 54H137C135 45 129 39 119 37V26Z"
          fill={mainFill}
        />

        {/* I — signature Silver Gray (#9AA3A8) square dot + sharp upward arrow stem */}
        <rect x="155" y="6" width="14" height="14" fill="#9AA3A8" />
        <path
          d="M155 24H168V40L188 26L168 54H155V24Z"
          fill={mainFill}
        />

        {/* D — bold geometric arc right of I */}
        <path
          d="M175 6C198 6 213 18 213 30C213 42 198 54 175 54V43C191 43 200 37 200 30C200 23 191 17 175 17V6Z"
          fill={mainFill}
        />

        {/* O — official stencil split circle (left & right arcs) */}
        <path
          d="M245 6C228 6 217 17 217 30C217 43 228 54 245 54V43C234 43 229 37 229 30C229 23 234 17 245 17V6Z"
          fill={mainFill}
        />
        <path
          d="M251 6V17C262 17 267 23 267 30C267 37 262 43 251 43V54C268 54 279 43 279 30C279 17 268 6 251 6Z"
          fill={mainFill}
        />
      </svg>

      {showTagline && (
        <span
          className="mt-1 hidden text-[9px] font-medium uppercase leading-none tracking-[0.22em] sm:block"
          style={{ color: subColor }}
        >
          Marketing And Advertising Agency
        </span>
      )}
    </div>
  );
}
