import React from "react";
import { AbsoluteFill, Easing, interpolate, random, staticFile, Img, useCurrentFrame } from "remotion";

// ---------------------------------------------------------------------------
// Grammar measured from the reference (REFERENCE_TEARDOWN.md, Part 2)
//  - render 24 fps, every animation stepped on twos (12 fps)
//  - snap-settle: a new framing arrives at peak speed; easeOutExpo over 40 frames
//    gives speed half-life ~2 steps, 10% at ~6.6 steps (reference: 2 / 6)
//  - whip: ease-in over 3 steps, swap framing at peak
// ---------------------------------------------------------------------------

export const TEAL = "#215763";
export const TEAL_DEEP = "#104158";
export const PAPER = "#E6D8BF";
export const CREAM = "#F4ECDD";

/** Stepped frame (on twos). Use this everywhere instead of useCurrentFrame(). */
export const useStep = () => {
  const f = useCurrentFrame();
  return Math.floor(f / 2) * 2;
};

const expoOut = Easing.out(Easing.exp);
/** 0→1 snap-settle progress, starting at peak speed. */
export const settle = (t: number, dur = 40) =>
  interpolate(t, [0, dur], [0, 1], { easing: expoOut, extrapolateLeft: "clamp", extrapolateRight: "clamp" });
/** 0→1 whip-in (accelerating) over `dur` frames ending at `end`. */
export const whipIn = (t: number, end: number, dur = 6) =>
  interpolate(t, [end - dur, end], [0, 1], {
    easing: Easing.in(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
/** in-set camera move: slow start, fast middle, long exponential settle */
export const move = (t: number, start: number, dur: number) =>
  interpolate(t, [start, start + dur], [0, 1], {
    easing: Easing.bezier(0.7, 0, 0.12, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Camera: everything inside is world space (captions move/scale with the shot). */
export const Camera: React.FC<{
  s: number;
  x?: number;
  y?: number;
  fx?: number;
  fy?: number;
  filter?: string;
  children: React.ReactNode;
}> = ({ s, x = 0, y = 0, fx = 540, fy = 960, filter, children }) => {
  const step = useStep();
  const k = Math.floor(step / 2);
  // projector gate weave, changes every step
  const wx = (random(`wx${k}`) - 0.5) * 3;
  const wy = (random(`wy${k}`) - 0.5) * 3;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${x + wx}px, ${y + wy}px) scale(${s})`,
          transformOrigin: `${fx}px ${fy}px`,
          filter,
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** An image laid out as "cover" for a 1024x1536 source on the 1080x1920 canvas. */
export const Photo: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => (
  <Img
    src={staticFile(src)}
    style={{ position: "absolute", left: -100, top: 0, width: 1280, height: 1920, ...style }}
  />
);

// ---------------------------------------------------------------------------
// Captions: strip appears at full phrase width with the first word, then the
// words pop in hard (no fade) on their cue frames.
// ---------------------------------------------------------------------------
export type Word = { w: string; at: number; scale?: number };

export const Strip: React.FC<{
  words: Word[];
  x: number;
  y: number;
  size?: number;
  variant?: "teal" | "deep" | "paper";
  rotate?: number;
  until?: number;
}> = ({ words, x, y, size = 96, variant = "teal", rotate = -1.2, until }) => {
  const t = useStep();
  const first = words[0].at;
  if (t < first) return null;
  if (until !== undefined && t >= until) return null;
  const bg = variant === "teal" ? TEAL : variant === "deep" ? TEAL_DEEP : PAPER;
  const color = variant === "paper" ? "#2A2420" : "#F7F1E6";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "left center",
        background: bg,
        padding: `${size * 0.04}px ${size * 0.2}px ${size * 0.1}px`,
        boxShadow: "0 6px 16px rgba(0,0,0,0.28)",
        fontFamily: "InstrumentSerif",
        fontStyle: "italic",
        fontSize: size,
        lineHeight: 1.04,
        letterSpacing: "-0.04em",
        color,
        whiteSpace: "nowrap",
      }}
    >
      {words.map((wd, i) => (
        <span
          key={i}
          style={{
            visibility: t >= wd.at ? "visible" : "hidden",
            fontSize: (wd.scale ?? 1) * size,
            marginRight: i < words.length - 1 ? size * 0.2 : 0,
          }}
        >
          {wd.w}
        </span>
      ))}
    </div>
  );
};

/** Bare cream text with mixed sizes (one key word 2–3x), for mood shots. */
export const Bare: React.FC<{
  words: Word[];
  x: number;
  y: number;
  size?: number;
  color?: string;
  align?: "left" | "center";
  width?: number;
}> = ({ words, x, y, size = 64, color = CREAM, align = "left", width = 900 }) => {
  const t = useStep();
  if (t < words[0].at) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        textAlign: align,
        fontFamily: "InstrumentSerif",
        fontStyle: "italic",
        color,
        letterSpacing: "-0.035em",
        lineHeight: 0.9,
        textShadow: color === CREAM ? "0 3px 18px rgba(0,0,0,0.55), 0 1px 3px rgba(0,0,0,0.5)" : "none",
      }}
    >
      {words.map((wd, i) => (
        <span
          key={i}
          style={{
            visibility: t >= wd.at ? "visible" : "hidden",
            fontSize: (wd.scale ?? 1) * size,
            marginRight: size * 0.22,
          }}
        >
          {wd.w}
        </span>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------
// Film finish: grain + halftone + vignette + dust, all stepped
// ---------------------------------------------------------------------------
export const Finish: React.FC<{ vignette?: number }> = ({ vignette = 1 }) => {
  const t = useStep();
  const k = Math.floor(t / 2);
  const seed = k % 61;
  const specks = Array.from({ length: 4 }, (_, i) => {
    if (random(`d${k}-${i}`) > 0.3) return null;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: random(`dx${k}-${i}`) * 1080,
          top: random(`dy${k}-${i}`) * 1920,
          width: 2 + random(`ds${k}-${i}`) * 4,
          height: 2 + random(`dh${k}-${i}`) * 8,
          borderRadius: 4,
          background: random(`dc${k}-${i}`) > 0.5 ? "rgba(255,250,240,0.65)" : "rgba(20,14,8,0.55)",
        }}
      />
    );
  });
  return (
    <>
      {/* warm print tone */}
      <AbsoluteFill style={{ background: "#C9A877", mixBlendMode: "soft-light", opacity: 0.3 }} />
      {/* halftone dot screen */}
      <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: 0.14 }}>
        <svg width="1080" height="1920">
          <defs>
            <pattern id="ht" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
              <circle cx="2.5" cy="2.5" r="1.25" fill="#2a2016" />
            </pattern>
          </defs>
          <rect width="1080" height="1920" fill="url(#ht)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          opacity: vignette,
          background:
            "radial-gradient(ellipse 78% 64% at 50% 46%, rgba(0,0,0,0) 55%, rgba(20,12,6,0.5) 100%)",
        }}
      />
      <AbsoluteFill style={{ mixBlendMode: "overlay", opacity: 0.18 }}>
        <svg width="1080" height="1920">
          <filter id={`g${seed}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={seed} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="1080" height="1920" filter={`url(#g${seed})`} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill>{specks}</AbsoluteFill>
    </>
  );
};

/** Impact frames: step 0 = negative, step 1 = red/cyan split. Wrap a shot's content. */
export const Impact: React.FC<{ phase: 0 | 1 | null; children: React.ReactNode }> = ({ phase, children }) => {
  if (phase === null) return <>{children}</>;
  if (phase === 0) {
    return (
      <AbsoluteFill style={{ filter: "invert(1) contrast(1.15) brightness(1.05)" }}>{children}</AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter: "grayscale(1) contrast(1.9) brightness(1.1)" }}>{children}</AbsoluteFill>
      <AbsoluteFill style={{ background: "#E0201A", mixBlendMode: "multiply" }} />
      <AbsoluteFill
        style={{
          filter: "grayscale(1) invert(1) contrast(2.6) brightness(0.9)",
          mixBlendMode: "screen",
          opacity: 0.55,
          transform: "translate(14px, -6px)",
        }}
      >
        {children}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "#2BD9A8", mixBlendMode: "multiply", opacity: 0.0 }} />
    </AbsoluteFill>
  );
};

export const SafeOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 220, background: "rgba(255,0,0,0.25)" }} />
    <div style={{ position: "absolute", left: 0, top: 1470, width: 1080, height: 450, background: "rgba(255,0,0,0.25)" }} />
    <div style={{ position: "absolute", left: 0, top: 220, width: 60, height: 1250, background: "rgba(255,0,0,0.25)" }} />
    <div style={{ position: "absolute", left: 940, top: 760, width: 140, height: 710, background: "rgba(255,0,0,0.25)" }} />
  </AbsoluteFill>
);
