const STROKE = "rgba(226,232,248,0.16)";
const STROKE_SOFT = "rgba(226,232,248,0.09)";
const SIGNAL = "rgba(56,189,248,0.55)";
const ACCENT = "rgba(43,75,255,0.5)";

export type OrnamentVariant = "poly" | "orbit" | "lens" | "mark";

export function GeometricOrnament({
  variant,
  className = "",
}: {
  variant: OrnamentVariant;
  className?: string;
}) {
  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <g className="orn-rot">
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            transform="rotate(45 12 12)"
            stroke={STROKE}
          />
        </g>
        <g className="orn-rev">
          <rect
            x="9"
            y="9"
            width="6"
            height="6"
            transform="rotate(45 12 12)"
            stroke={SIGNAL}
          />
        </g>
        <circle cx="12" cy="12" r="1" fill={SIGNAL} />
      </svg>
    );
  }

  if (variant === "poly") {
    return (
      <svg
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <g className="orn-rot">
          <polygon
            points="188,100 144,176.2 56,176.2 12,100 56,23.8 144,23.8"
            stroke={STROKE}
          />
          <polygon points="100,48 145,126 55,126" stroke={SIGNAL} />
          <polygon points="100,152 55,74 145,74" stroke={STROKE_SOFT} />
          {[188, 144, 56, 12, 56, 144].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy={[100, 176.2, 176.2, 100, 23.8, 23.8][i]}
              r="1.6"
              fill={SIGNAL}
            />
          ))}
        </g>
        <g className="orn-rev">
          <polygon
            points="136,100 118,131.2 82,131.2 64,100 82,68.8 118,68.8"
            stroke={STROKE_SOFT}
          />
        </g>
        <circle cx="100" cy="100" r="2.5" fill={SIGNAL} />
        <path d="M100 92v-6M100 114v-6M92 100h-6M114 100h-6" stroke={SIGNAL} />
      </svg>
    );
  }

  if (variant === "orbit") {
    return (
      <svg
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <circle cx="100" cy="100" r="90" stroke={STROKE} />
        <circle cx="100" cy="100" r="62" stroke={STROKE_SOFT} strokeDasharray="3 6" />
        <circle cx="100" cy="100" r="34" stroke={STROKE} />
        <g className="orn-rot">
          <circle cx="100" cy="10" r="2.4" fill={SIGNAL} />
          <circle cx="100" cy="10" r="6" stroke={SIGNAL} />
          <path d="M100 190h-4M100 190h4" stroke={STROKE} />
        </g>
        <g className="orn-rev">
          <circle cx="100" cy="134" r="2" fill={ACCENT} />
        </g>
        <path
          d="M100 88v-10M100 122v-10M88 100H78M122 100h-10"
          stroke={SIGNAL}
        />
        <circle cx="100" cy="100" r="1.8" fill={SIGNAL} />
      </svg>
    );
  }

  // lens — wireframe globe
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="100" cy="100" r="82" stroke={STROKE} />
      <g className="orn-rot">
        <ellipse cx="100" cy="100" rx="30" ry="82" stroke={STROKE_SOFT} />
        <ellipse cx="100" cy="100" rx="60" ry="82" stroke={STROKE_SOFT} />
      </g>
      <g className="orn-rev">
        <ellipse cx="100" cy="100" rx="82" ry="30" stroke={STROKE_SOFT} />
        <ellipse cx="100" cy="100" rx="82" ry="58" stroke={STROKE_SOFT} />
      </g>
      <circle cx="100" cy="18" r="2" fill={SIGNAL} />
      <path d="M92 100h-8M116 100h-8M100 92v-8M100 116v-8" stroke={SIGNAL} />
      <circle cx="100" cy="100" r="2" fill={SIGNAL} />
    </svg>
  );
}
