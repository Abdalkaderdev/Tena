type Variant = "deep" | "soft" | "mist";

const layers: Record<Variant, { base: string; blobs: { x: string; y: string; r: string; c: string; o: number }[] }> = {
  deep: {
    base: "linear-gradient(160deg, rgba(44,95,124,0.22) 0%, rgba(184,216,227,0.0) 70%)",
    blobs: [
      { x: "10%", y: "20%", r: "55%", c: "#6a9bb0", o: 0.35 },
      { x: "85%", y: "70%", r: "45%", c: "#2c5f7c", o: 0.22 },
      { x: "55%", y: "100%", r: "60%", c: "#b8d8e3", o: 0.5 },
    ],
  },
  soft: {
    base: "linear-gradient(180deg, rgba(232,240,244,0.0) 0%, rgba(184,216,227,0.35) 100%)",
    blobs: [
      { x: "15%", y: "85%", r: "50%", c: "#b8d8e3", o: 0.55 },
      { x: "80%", y: "20%", r: "40%", c: "#e6dcc6", o: 0.45 },
    ],
  },
  mist: {
    base: "linear-gradient(180deg, rgba(247,241,227,0.0) 0%, rgba(232,240,244,0.5) 100%)",
    blobs: [
      { x: "50%", y: "50%", r: "70%", c: "#e8f0f4", o: 0.55 },
    ],
  },
};

export function WatercolorWash({
  variant = "soft",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  const { base, blobs } = layers[variant];
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0" style={{ background: base }} />
      {blobs.map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            left: b.x,
            top: b.y,
            width: b.r,
            height: b.r,
            transform: "translate(-50%, -50%)",
            background: `radial-gradient(circle, ${b.c} 0%, transparent 70%)`,
            opacity: b.o,
          }}
        />
      ))}
    </div>
  );
}

export function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={`block w-full h-12 md:h-16 ${flip ? "rotate-180" : ""}`}
    >
      <path
        d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
        fill="rgba(184, 216, 227, 0.35)"
      />
      <path
        d="M0,55 C240,90 480,20 720,55 C960,90 1200,20 1440,55 L1440,80 L0,80 Z"
        fill="rgba(106, 155, 176, 0.25)"
      />
    </svg>
  );
}
