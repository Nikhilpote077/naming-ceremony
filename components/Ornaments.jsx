export const Flower = ({ size = 48, petal = "#f4b6c2", center = "#d9b46a", className = "", style }) => (
  <svg viewBox="0 0 100 100" width={size} height={size} className={className} style={style} aria-hidden="true">
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx="50" cy="28" rx="15" ry="24" fill={petal} opacity=".92" transform={`rotate(${a} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="11" fill={center} />
    <circle cx="50" cy="50" r="4.5" fill="#fff6dc" />
  </svg>
);

export const Butterfly = ({ size = 40, color = "#ea94a6", accent = "#e9cf92" }) => (
  <svg viewBox="0 0 64 48" width={size} height={size * 0.75} aria-hidden="true">
    <g className="wing" style={{ transformOrigin: "32px 24px" }}>
      <path d="M32 24C22 2 3 5 6 21c2 12 18 14 26 5z" fill={color} opacity=".9" />
      <path d="M32 26C24 30 12 32 15 42c3 7 15 3 17-8z" fill={accent} opacity=".9" />
      <path d="M32 24C42 2 61 5 58 21c-2 12-18 14-26 5z" fill={color} opacity=".9" />
      <path d="M32 26c8 4 20 6 17 16-3 7-15 3-17-8z" fill={accent} opacity=".9" />
    </g>
    <rect x="30.8" y="14" width="2.4" height="24" rx="1.2" fill="#8f4a55" />
  </svg>
);

export const Sparkle = ({ size = 14, color = "#d9b46a" }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
    <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill={color} />
  </svg>
);

export const Corner = ({ className = "" }) => (
  <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
    <svg viewBox="0 0 140 140" width="110" height="110">
      <path d="M8 130C20 70 60 25 130 10" stroke="#c99a4b" strokeWidth="1.2" fill="none" opacity=".7" />
      <ellipse cx="46" cy="58" rx="7" ry="16" fill="#cfd8b0" opacity=".85" transform="rotate(35 46 58)" />
      <ellipse cx="80" cy="30" rx="6" ry="14" fill="#cfd8b0" opacity=".85" transform="rotate(70 80 30)" />
    </svg>
    <Flower size={44} className="absolute left-1 top-1" />
    <Flower size={28} petal="#ffd9c4" className="absolute left-12 top-2" />
    <Flower size={26} petal="#f9d0d9" className="absolute left-1 top-12" />
  </div>
);

export const Divider = () => (
  <div className="mx-auto my-5 flex w-48 items-center gap-3" aria-hidden="true">
    <span className="h-px flex-1 bg-gradient-to-r from-transparent to-champagne-500" />
    <Sparkle size={12} />
    <span className="h-px flex-1 bg-gradient-to-l from-transparent to-champagne-500" />
  </div>
);
