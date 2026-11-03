import { cn } from "@/lib/utils";

/**
 * Dekoratif küre: meridyen ve paralel çizgileri, altın rota yayı ve
 * rota üzerinde yavaşça hareket eden bir nokta. Tamamen SVG/SMIL — JS yok.
 */
export function MeridianGlobe({
  className,
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  const meridians = [0.12, 0.3, 0.55, 0.8];
  const parallels = [-60, -30, 0, 30, 60];
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      className={cn("h-auto w-full", className)}
      aria-hidden
    >
      <defs>
        <radialGradient id="mg-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#c8a464" stopOpacity="0.22" />
          <stop offset="55%" stopColor="#c8a464" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#c8a464" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="mg-route" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2c98c" stopOpacity="0" />
          <stop offset="50%" stopColor="#e2c98c" />
          <stop offset="100%" stopColor="#e2c98c" stopOpacity="0" />
        </linearGradient>
      </defs>

      <circle cx="300" cy="300" r="300" fill="url(#mg-glow)" />

      <g className={cn(animated && "origin-center animate-spin-slow")} style={{ transformBox: "fill-box" }}>
        <circle cx="300" cy="300" r="240" stroke="#f6f2eb" strokeOpacity="0.28" strokeWidth="1" />
        {meridians.map((f) => (
          <ellipse
            key={f}
            cx="300"
            cy="300"
            rx={240 * f}
            ry="240"
            stroke="#f6f2eb"
            strokeOpacity={0.14 + f * 0.1}
            strokeWidth="0.8"
          />
        ))}
        {parallels.map((lat) => {
          const y = 300 + Math.sin((lat * Math.PI) / 180) * 240;
          const rx = Math.cos((lat * Math.PI) / 180) * 240;
          return (
            <line
              key={lat}
              x1={300 - rx}
              y1={y}
              x2={300 + rx}
              y2={y}
              stroke="#f6f2eb"
              strokeOpacity={lat === 0 ? 0.3 : 0.14}
              strokeWidth={lat === 0 ? 1 : 0.7}
            />
          );
        })}
      </g>

      {/* Altın rota yayı */}
      <path
        id="mg-path"
        d="M 130 390 C 220 150, 380 150, 470 230"
        stroke="url(#mg-route)"
        strokeWidth="1.5"
        strokeDasharray="4 6"
        strokeLinecap="round"
      />
      <circle cx="130" cy="390" r="3.5" fill="#e2c98c" />
      <circle cx="470" cy="230" r="3.5" fill="#e2c98c" />
      {animated && (
        <circle r="5" fill="#e2c98c">
          <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
            <mpath href="#mg-path" />
          </animateMotion>
        </circle>
      )}
      {animated && (
        <circle cx="470" cy="230" r="6" fill="none" stroke="#e2c98c" strokeWidth="1">
          <animate attributeName="r" values="4;18" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0" dur="2.4s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
}
