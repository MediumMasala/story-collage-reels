import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
  continueRender,
  delayRender,
} from "remotion";
import { Caption, CaptionProps, TEAL } from "./Caption";
import { Dust, Grain, SafeOverlay, Vignette, useGateWeave } from "./Film";

// 10 s cold open, captions only (no VO yet).
// Facts: Jan 1946 Kaira (Kheda) milk strike, ~15 days, farmers refused to supply
// Polson / the Bombay Milk Scheme; the Kaira District Co-operative Milk
// Producers' Union followed in Dec 1946 and later sold as Amul.

type Shot = {
  from: number;
  dur: number;
  bg: string; // full plate
  fg?: string; // optional cutout layered on top for 2.5D parallax
  // camera: scale + drift over the shot
  bgScale: [number, number];
  fgScale?: [number, number];
  drift: [number, number]; // y px over the shot (bg)
  fgDrift?: [number, number];
  originY?: number; // % focus point
  captions: CaptionProps[];
};

export const SHOTS: Shot[] = [
  {
    from: 0,
    dur: 78,
    bg: "img/s1_bg.png",
    fg: "img/s1_fg.png",
    // fg never smaller than bg (same origin + drift) so the inpainted hole never shows
    bgScale: [1.14, 1.08],
    fgScale: [1.14, 1.17],
    drift: [0, -10],
    fgDrift: [0, -10],
    originY: 62,
    captions: [
      { text: "In 1946,", at: 6, x: 110, y: 318, size: 70, variant: "paper", rotate: -2 },
      { text: "Kaira's farmers", at: 18, x: 150, y: 404, size: 118, variant: "teal" },
    ],
  },
  {
    from: 78,
    dur: 72,
    bg: "img/s2.png",
    bgScale: [1.06, 1.16],
    drift: [0, 0],
    originY: 55,
    captions: [
      { text: "refused to sell", at: 4, x: 130, y: 1150, size: 108, variant: "teal", rotate: -1 },
      { text: "a single drop of milk.", at: 20, x: 170, y: 1282, size: 84, variant: "paper", rotate: 0.6 },
    ],
  },
  {
    from: 150,
    dur: 72,
    bg: "img/s3.png",
    bgScale: [1.14, 1.06],
    drift: [-20, 10],
    originY: 50,
    captions: [
      { text: "For 15 days,", at: 4, x: 120, y: 290, size: 112, variant: "teal", rotate: -1.6 },
      { text: "not one can went to Polson.", at: 22, x: 150, y: 420, size: 70, variant: "paper", rotate: 0.8 },
    ],
  },
  {
    from: 222,
    dur: 78,
    bg: "img/s4_bg.png",
    fg: "img/s4_fg.png",
    bgScale: [1.06, 1.1],
    fgScale: [1.06, 1.14],
    drift: [0, 0],
    fgDrift: [0, 0],
    originY: 32, // anchored at the turban so the push-in never lifts him into the caption
    captions: [
      { text: "That strike", at: 4, x: 130, y: 250, size: 96, variant: "paper", rotate: -1.4 },
      { text: "became Amul.", at: 20, x: 120, y: 366, size: 150, variant: "teal", rotate: -1 },
    ],
  },
];

export const TEASER_FRAMES = 300;

const Plate: React.FC<{ src: string; scale: number; y: number; originY: number; filter?: string }> = ({
  src,
  scale,
  y,
  originY,
  filter,
}) => (
  <AbsoluteFill style={{ overflow: "hidden" }}>
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        width: 1280,
        height: 1920,
        left: -100,
        top: 0,
        objectFit: "cover",
        transform: `translateY(${y}px) scale(${scale})`,
        transformOrigin: `50% ${originY}%`,
        filter,
      }}
    />
  </AbsoluteFill>
);

const ShotView: React.FC<{ shot: Shot }> = ({ shot }) => {
  const f = useCurrentFrame();
  const t = (a: [number, number]) =>
    interpolate(f, [0, shot.dur], a, { easing: Easing.inOut(Easing.sin) });
  const weave = useGateWeave();

  // first 2 frames of each cut: teal duotone flash + punch, like the reference glitch cuts
  const flash = f < 3 ? 1 - f / 3 : 0;
  const punch = 1 + flash * 0.04;

  // the bg sits a touch soft + darker when a cutout is on top, so the subject pops
  const bgFilter = shot.fg ? "blur(1.5px) brightness(0.92)" : undefined;

  return (
    <AbsoluteFill style={{ transform: `translate(${weave.x}px, ${weave.y}px) scale(${punch})` }}>
      <Plate src={shot.bg} scale={t(shot.bgScale)} y={t(shot.drift)} originY={shot.originY ?? 50} filter={bgFilter} />
      {shot.fg && shot.fgScale && (
        <Plate
          src={shot.fg}
          scale={t(shot.fgScale)}
          y={t(shot.fgDrift ?? [0, 0])}
          originY={shot.originY ?? 50}
          filter="drop-shadow(0 10px 24px rgba(0,0,0,0.35))"
        />
      )}
      {flash > 0 && (
        <AbsoluteFill style={{ background: TEAL, mixBlendMode: "color", opacity: flash * 0.9 }} />
      )}
      {flash > 0 && (
        <AbsoluteFill style={{ background: "#BFE6EC", mixBlendMode: "screen", opacity: flash * 0.35 }} />
      )}
      {shot.captions.map((c, i) => (
        <Caption key={i} {...c} />
      ))}
    </AbsoluteFill>
  );
};

const useFont = () => {
  const [handle] = React.useState(() => delayRender("font"));
  React.useEffect(() => {
    const ff = new FontFace("InstrumentSerif", `url(${staticFile("fonts/InstrumentSerif-Italic.ttf")})`, {
      style: "italic",
    });
    ff.load().then((l) => {
      document.fonts.add(l);
      continueRender(handle);
    });
  }, [handle]);
};

export const AmulTeaser: React.FC<{ showSafe?: boolean }> = ({ showSafe }) => {
  useFont();
  const f = useCurrentFrame();
  const fadeOut = interpolate(f, [TEASER_FRAMES - 10, TEASER_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
  });
  return (
    <AbsoluteFill style={{ background: "#14100C" }}>
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.dur}>
          <ShotView shot={s} />
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "#C9A877", mixBlendMode: "soft-light", opacity: 0.35 }} />
      <Vignette />
      <Grain />
      <Dust />
      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />
      <Audio src={staticFile("sfx/bed.wav")} />
      {showSafe && <SafeOverlay />}
    </AbsoluteFill>
  );
};
