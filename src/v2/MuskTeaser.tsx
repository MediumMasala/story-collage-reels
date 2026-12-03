import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  Easing,
} from "remotion";
import {
  Bare,
  Camera,
  Finish,
  Impact,
  Photo,
  SafeOverlay,
  Strip,
  lerp,
  settle,
  useStep,
  whipIn,
} from "./kit";

// 10 s cold open, captions only, 24 fps, animated on twos.
// Facts used (keep to these):
//  - Falcon 1 flights 1-3 failed: Mar 2006, Mar 2007, Aug 2008 (Omelek, Kwajalein)
//  - Musk on 2008: "the worst year of my life"
//  - Musk (2017): the fourth launch "was the last money that we had" (it reached orbit, 28 Sep 2008)
// Musk is never shown face-on (silhouette / from behind).

export const MUSK_FRAMES = 240;

const useFont = () => {
  const [h] = React.useState(() => delayRender("font"));
  React.useEffect(() => {
    const ff = new FontFace("InstrumentSerif", `url(${staticFile("fonts/InstrumentSerif-Italic.ttf")})`, {
      style: "italic",
    });
    ff.load().then((l) => {
      document.fonts.add(l);
      continueRender(h);
    });
  }, [h]);
};

// ---- B1: launch at dusk; snap-settle pull-back, whip-tilt up into B2 -------------
const B1: React.FC = () => {
  const t = useStep();
  const p = settle(t);
  const w = whipIn(t, 50, 6);
  const s = lerp(1.5, 1.08, p) * (1 + w * 0.12);
  const y = lerp(-160, 0, p) + w * 620; // camera tilts up = content moves down
  return (
    <Camera s={s} y={y} fx={540} fy={700}>
      <Photo src="musk/m1.png" />
      <Strip words={[{ w: "August 2008.", at: 6 }]} x={150} y={300} size={68} variant="paper" rotate={-2} />
      <Strip
        words={[
          { w: "SpaceX's", at: 16 },
          { w: "third", at: 20 },
          { w: "launch", at: 24 },
        ]}
        x={130}
        y={392}
        size={104}
      />
    </Camera>
  );
};

// ---- B2: impact on the failure; bare mixed-size text -----------------------------
const B2: React.FC = () => {
  const t = useStep();
  const phase = t < 2 ? 0 : t < 4 ? 1 : null;
  const p = settle(t - 4, 40);
  const s = lerp(1.35, 1.05, p);
  const y = lerp(-520, 0, p);
  return (
    <Impact phase={phase as 0 | 1 | null}>
      <Camera s={s} y={y} fx={540} fy={760}>
        <Photo src="musk/m2.png" />
        <Bare
          words={[
            { w: "It", at: 4 },
            { w: "failed.", at: 6, scale: 2.7 },
          ]}
          x={120}
          y={1040}
          size={70}
        />
        <Bare
          words={[
            { w: "for", at: 16 },
            { w: "the", at: 18 },
            { w: "third", at: 20 },
            { w: "time.", at: 24 },
          ]}
          x={150}
          y={1250}
          size={70}
        />
      </Camera>
    </Impact>
  );
};

// ---- B3: white paper card; years tick in with an X, one per step -----------------
const Card: React.FC = () => {
  const t = useStep();
  const rows = [
    { y: "2006", at: 4 },
    { y: "2007", at: 12 },
    { y: "2008", at: 20 },
  ];
  return (
    <AbsoluteFill style={{ background: "#EEE0E4" }}>
      {/* ghost of the rocket, bottom-left, like the reference's ghost tower */}
      <Img
        src={staticFile("musk/m5.png")}
        style={{
          position: "absolute",
          left: -260,
          top: 760,
          width: 880,
          height: 1320,
          opacity: 0.13,
          filter: "grayscale(1) contrast(1.1)",
          WebkitMaskImage: "radial-gradient(ellipse 60% 55% at 45% 55%, #000 30%, transparent 80%)",
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,0,0,0) 50%, rgba(80,60,64,0.18) 100%)" }}
      />
      <div style={{ position: "absolute", top: 640, width: 1080, textAlign: "center" }}>
        {rows.map((r, i) => (
          <div
            key={i}
            style={{
              visibility: t >= r.at ? "visible" : "hidden",
              fontFamily: "InstrumentSerif",
              fontStyle: "italic",
              fontSize: 118,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              color: "#2A2224",
            }}
          >
            {r.y}
            <span
              style={{
                visibility: t >= r.at + 4 ? "visible" : "hidden",
                color: "#A3221B",
                marginLeft: 34,
                fontStyle: "normal",
                fontFamily: "Georgia, serif",
                fontSize: 96,
              }}
            >
              ✕
            </span>
          </div>
        ))}
        <div
          style={{
            visibility: t >= 30 ? "visible" : "hidden",
            marginTop: 36,
            fontFamily: "InstrumentSerif",
            fontStyle: "italic",
            fontSize: 54,
            color: "#4A3F42",
            letterSpacing: "-0.02em",
          }}
        >
          Three launches. Three failures.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---- B4: real 2008 photo of Musk (cut out) composited into a ChatGPT control room --
// bust is 1598x1268 (w x h); placed lower-left, facing the monitors on the right.
export const BUST = { x: -70, y: 930, w: 860 };
export const DESK_Y = 1430; // desk edge in canvas px; everything below sits in front of him
const B4: React.FC = () => {
  const t = useStep();
  const p = settle(t, 40);
  const s = lerp(1.55, 1.08, p) * (1 + (t / 50) * 0.03);
  const x = lerp(140, 0, p);
  // parallax: he drifts slightly more than the room
  const px = lerp(40, 0, p);
  const bustH = (BUST.w * 1268) / 1598;
  return (
    <Camera s={s} x={x} fx={560} fy={900}>
      <Photo src="musk/m4.png" />
      <Img
        src={staticFile("musk/real/musk_bust_graded.png")}
        style={{
          position: "absolute",
          left: BUST.x + px,
          top: BUST.y,
          width: BUST.w,
          height: bustH,
          filter: "blur(0.6px) drop-shadow(10px 0 18px rgba(120,170,255,0.28))",
        }}
      />
      {/* desk edge in front of him (same photo, clipped below the desk line) */}
      <Photo
        src="musk/m4.png"
        style={{ WebkitMaskImage: `linear-gradient(to bottom, transparent ${DESK_Y - 30}px, #000 ${DESK_Y + 10}px)` }}
      />
      <Strip
        words={[
          { w: "“The", at: 6 },
          { w: "worst", at: 8 },
          { w: "year", at: 12 },
        ]}
        x={110}
        y={330}
        size={100}
        variant="deep"
      />
      <Strip
        words={[
          { w: "of", at: 16 },
          { w: "my", at: 18 },
          { w: "life.”", at: 20 },
        ]}
        x={170}
        y={452}
        size={100}
        variant="deep"
        rotate={-0.6}
      />
      <Strip words={[{ w: "Elon Musk, on 2008", at: 30 }]} x={200} y={578} size={52} variant="paper" rotate={1} />
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 1372,
          fontFamily: "Helvetica, Arial, sans-serif",
          fontSize: 20,
          color: "rgba(240,235,225,0.55)",
          letterSpacing: "0.02em",
        }}
      >
        Photo: JD Lasica, CC BY 2.0
      </div>
    </Camera>
  );
};

// ---- B5: the last rocket is raised on the pad (puppet, one change per step) --------
const B5: React.FC = () => {
  const t = useStep();
  const p = settle(t, 40);
  const s = lerp(1.4, 1.06, p);
  const y = lerp(220, 0, p);
  // erector: rocket rotates up from -62° to 0° over 6 steps (12 frames), ease-out
  const rot = interpolate(t, [2, 14], [-62, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <Camera s={s} y={y} fx={540} fy={1100}>
      <Photo src="musk/m5_plate.png" />
      <Photo
        src="musk/m5_rocket.png"
        style={{ transform: `rotate(${rot}deg)`, transformOrigin: "556px 1378px" }}
      />
      <Strip
        words={[
          { w: "One", at: 18 },
          { w: "more", at: 20 },
          { w: "launch.", at: 22 },
        ]}
        x={120}
        y={300}
        size={110}
      />
      <Strip
        words={[
          { w: "The", at: 30 },
          { w: "last", at: 32 },
          { w: "money", at: 34 },
          { w: "they", at: 36 },
          { w: "had.", at: 38 },
        ]}
        x={160}
        y={436}
        size={66}
        variant="paper"
        rotate={0.8}
      />
    </Camera>
  );
};

export const MuskTeaser: React.FC<{ showSafe?: boolean }> = ({ showSafe }) => {
  useFont();
  return (
    <AbsoluteFill style={{ background: "#0E0B09" }}>
      <Sequence from={0} durationInFrames={50}>
        <B1 />
      </Sequence>
      <Sequence from={50} durationInFrames={48}>
        <B2 />
      </Sequence>
      <Sequence from={98} durationInFrames={42}>
        <Card />
      </Sequence>
      <Sequence from={140} durationInFrames={50}>
        <B4 />
      </Sequence>
      <Sequence from={190} durationInFrames={46}>
        <B5 />
      </Sequence>
      <Finish />
      {/* hard cut to black for the last 4 frames */}
      <Sequence from={236}>
        <AbsoluteFill style={{ background: "#000" }} />
      </Sequence>
      <Audio src={staticFile("musk/sfx.wav")} />
      {showSafe && <SafeOverlay />}
    </AbsoluteFill>
  );
};
