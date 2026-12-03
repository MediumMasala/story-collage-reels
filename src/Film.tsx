import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";

// Film finish: animated grain, vignette, warm paper tint and a little gate weave.
export const useGateWeave = () => {
  const f = useCurrentFrame();
  const k = Math.floor(f / 2); // weave updates every 2 frames, like a projector
  return {
    x: (random(`wx${k}`) - 0.5) * 3,
    y: (random(`wy${k}`) - 0.5) * 3,
  };
};

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.16 }) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 1) % 97;
  return (
    <AbsoluteFill style={{ mixBlendMode: "overlay", opacity, pointerEvents: "none" }}>
      <svg width="1080" height="1920">
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "radial-gradient(ellipse 75% 62% at 50% 46%, rgba(0,0,0,0) 55%, rgba(20,12,6,0.55) 100%)",
      pointerEvents: "none",
    }}
  />
);

export const Dust: React.FC = () => {
  const f = useCurrentFrame();
  const specks = Array.from({ length: 5 }, (_, i) => {
    const r = random(`d${f}-${i}`);
    if (r > 0.35) return null;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: random(`dx${f}-${i}`) * 1080,
          top: random(`dy${f}-${i}`) * 1920,
          width: 2 + random(`ds${f}-${i}`) * 5,
          height: 2 + random(`dh${f}-${i}`) * 9,
          borderRadius: 4,
          background: random(`dc${f}-${i}`) > 0.5 ? "rgba(255,250,240,0.7)" : "rgba(20,14,8,0.6)",
        }}
      />
    );
  });
  return <AbsoluteFill style={{ pointerEvents: "none" }}>{specks}</AbsoluteFill>;
};

export const SafeOverlay: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 220, background: "rgba(255,0,0,0.25)" }} />
    <div style={{ position: "absolute", left: 0, top: 1470, width: 1080, height: 450, background: "rgba(255,0,0,0.25)" }} />
    <div style={{ position: "absolute", left: 0, top: 220, width: 60, height: 1250, background: "rgba(255,0,0,0.25)" }} />
    <div style={{ position: "absolute", left: 940, top: 760, width: 140, height: 710, background: "rgba(255,0,0,0.25)" }} />
  </AbsoluteFill>
);
