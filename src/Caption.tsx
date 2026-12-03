import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";

// Reference look: condensed italic serif on a flat teal strip (or a paper strip),
// strip wipes in left→right, then the words land one after another.
export const TEAL = "#2C6A79";
export const PAPER = "#E9DCC3";

export type CaptionProps = {
  text: string;
  at: number; // frame the strip starts wiping in (relative to the shot)
  x: number; // left edge, px in 1080x1920
  y: number; // top edge
  size?: number;
  variant?: "teal" | "paper" | "bare";
  rotate?: number;
  until?: number; // frame it disappears (hard cut, like the reference)
};

export const Caption: React.FC<CaptionProps> = ({
  text,
  at,
  x,
  y,
  size = 92,
  variant = "teal",
  rotate = -1.2,
  until,
}) => {
  const f = useCurrentFrame() - at;
  if (f < 0) return null;
  if (until !== undefined && f >= until - at) return null;

  const wipe = interpolate(f, [0, 6], [0, 100], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const words = text.split(" ");
  const bg = variant === "teal" ? TEAL : variant === "paper" ? PAPER : "transparent";
  const color = variant === "paper" ? "#2A2420" : "#F7F1E6";

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "left center",
      }}
    >
      <div
        style={{
          display: "inline-block",
          background: bg,
          padding: `${size * 0.06}px ${size * 0.2}px ${size * 0.1}px`,
          clipPath: `inset(0 ${100 - wipe}% 0 0)`,
          boxShadow: variant === "bare" ? "none" : "0 6px 18px rgba(0,0,0,0.28)",
          fontFamily: "InstrumentSerif",
          fontStyle: "italic",
          fontSize: size,
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
          color,
          whiteSpace: "nowrap",
          textShadow: variant === "bare" ? "0 2px 14px rgba(0,0,0,0.55)" : "none",
        }}
      >
        {words.map((w, i) => {
          const start = 3 + i * 2.5;
          const o = interpolate(f, [start, start + 3], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const dy = interpolate(f, [start, start + 5], [size * 0.12, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                opacity: o,
                transform: `translateY(${dy}px)`,
                marginRight: i < words.length - 1 ? size * 0.2 : 0,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
