import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  Freeze,
} from "remotion";
import { Bare, Finish, Impact, Photo, SafeOverlay, Strip, lerp, move, settle, useStep, whipIn } from "./kit";

// v2: real 2008 material + ChatGPT gap-fills, built like the reference:
// every still split into planes (multiplane camera), a puppet or real motion per shot,
// captions placed in the scene, on twos at 24 fps.
export const MUSK3_FRAMES = 412;
const V = "musk/v2/";

const useFont = () => {
  const [h] = React.useState(() => delayRender("font"));
  React.useEffect(() => {
    const ff = new FontFace("InstrumentSerif", `url(${staticFile("fonts/InstrumentSerif-Italic.ttf")})`, { style: "italic" });
    ff.load().then((l) => {
      document.fonts.add(l);
      continueRender(h);
    });
  }, [h]);
};

/** Multiplane rig: each plane gets the camera move scaled by its depth (fg > 1, bg < 1). */
type PlaneDef = { depth: number; node: React.ReactNode; filter?: string };
const Rig: React.FC<{ s: number; x?: number; y?: number; fx?: number; fy?: number; planes: PlaneDef[] }> = ({
  s,
  x = 0,
  y = 0,
  fx = 540,
  fy = 960,
  planes,
}) => {
  const t = useStep();
  const k = Math.floor(t / 2);
  const wx = (random(`wx${k}`) - 0.5) * 3;
  const wy = (random(`wy${k}`) - 0.5) * 3;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {planes.map((p, i) => (
        <AbsoluteFill
          key={i}
          style={{
            transform: `translate(${x * p.depth + wx}px, ${y * p.depth + wy}px) scale(${1 + (s - 1) * p.depth})`,
            transformOrigin: `${fx}px ${fy}px`,
            filter: p.filter,
          }}
        >
          {p.node}
        </AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};

const Full: React.FC<{ src: string; style?: React.CSSProperties }> = ({ src, style }) => (
  <Img src={staticFile(src)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...style }} />
);

const Credit: React.FC<{ text: string; y?: number }> = ({ text, y = 1390 }) => (
  <div
    style={{
      position: "absolute",
      left: 70,
      top: y,
      fontFamily: "Helvetica, Arial, sans-serif",
      fontSize: 19,
      color: "rgba(240,235,225,0.55)",
      letterSpacing: "0.02em",
    }}
  >
    {text}
  </div>
);

// ---- B1 (real) Flight 3 on the pad at night, Jul 2008 -------------------------------------
const B1: React.FC = () => {
  const t = useStep();
  const p = settle(t);
  const w = whipIn(t, 56, 6);
  const s = lerp(1.45, 1.04, p) * (1 + w * 0.1);
  const y = lerp(-140, 0, p) + w * 700;
  return (
    <Rig
      s={s}
      y={y}
      fx={420}
      fy={1500}
      planes={[
        { depth: 0.35, node: <Full src={V + "f3_bg.png"} /> },
        {
          depth: 1.0,
          node: (
            <>
              <Strip words={[{ w: "August 2008.", at: 6 }]} x={110} y={560} size={66} variant="paper" rotate={-2} />
              <Strip
                words={[
                  { w: "SpaceX's", at: 16 },
                  { w: "third", at: 20 },
                  { w: "rocket", at: 24 },
                ]}
                x={130}
                y={650}
                size={110}
              />
            </>
          ),
        },
        { depth: 1.25, node: <Full src={V + "f3_fg.png"} /> },
        { depth: 1.0, node: <Credit text="Photo: Steve Jurvetson, CC BY 2.0" /> },
      ]}
    />
  );
};

// ---- B2 (ChatGPT) liftoff at dusk: island fg plane vs sky; camera keeps tilting up ---------
const B2: React.FC = () => {
  const t = useStep();
  const p = settle(t, 40);
  const s = lerp(1.25, 1.06, p) * (1 + (t / 48) * 0.04);
  const y = lerp(-600, 0, p) - (t / 48) * 30;
  return (
    <Rig
      s={s}
      y={y}
      fx={540}
      fy={900}
      planes={[
        { depth: 0.6, node: <Full src={V + "m1_bg.png"} /> },
        { depth: 1.35, node: <Full src={V + "m1_fg.png"} /> },
        {
          depth: 1.0,
          node: (
            <Bare
              words={[
                { w: "Two", at: 22 },
                { w: "minutes", at: 26, scale: 1.9 },
                { w: "in...", at: 32 },
              ]}
              x={110}
              y={1080}
              size={68}
            />
          ),
        },
      ]}
    />
  );
};

// ---- B3 (ChatGPT) the breakup: impact frames + debris puppets -----------------------------
const Debris: React.FC<{ t: number }> = ({ t }) => {
  const ox = 640;
  const oy = 330;
  return (
    <>
      {Array.from({ length: 18 }, (_, i) => {
        const a = random(`a${i}`) * Math.PI * 2;
        const v = 6 + random(`v${i}`) * 16;
        const tt = Math.max(0, t - 4);
        const x = ox + Math.cos(a) * v * tt;
        const y = oy + Math.sin(a) * v * tt + 0.5 * 0.9 * tt * tt;
        const r = 3 + random(`r${i}`) * 5;
        const fade = Math.max(0, 1 - tt / 44);
        if (t < 4) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r,
              height: r,
              borderRadius: r,
              background: "#FFD08A",
              boxShadow: `0 0 ${r * 3}px ${r}px rgba(255,140,40,${0.7 * fade})`,
              opacity: fade,
            }}
          />
        );
      })}
    </>
  );
};
const B3: React.FC = () => {
  const t = useStep();
  const phase = t < 2 ? 0 : t < 4 ? 1 : null;
  const p = settle(t - 4, 40);
  const s = lerp(1.45, 1.06, p);
  const y = lerp(-420, 0, p);
  return (
    <Impact phase={phase as 0 | 1 | null}>
      <Rig
        s={s}
        y={y}
        fx={600}
        fy={420}
        planes={[
          { depth: 0.8, node: <Photo src="musk/m2.png" /> },
          { depth: 1.0, node: <Debris t={t} /> },
          {
            depth: 1.1,
            node: (
              <>
                <Bare
                  words={[
                    { w: "It", at: 4 },
                    { w: "failed.", at: 6, scale: 2.8 },
                  ]}
                  x={110}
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
              </>
            ),
          },
        ]}
      />
    </Impact>
  );
};

// ---- B4 white card (ghost = the real 2006 webcast photo) -----------------------------------
const Card: React.FC = () => {
  const t = useStep();
  const rows = [
    { y: "2006", at: 4 },
    { y: "2007", at: 12 },
    { y: "2008", at: 20 },
  ];
  return (
    <AbsoluteFill style={{ background: "#EEE0E4" }}>
      <Img
        src={staticFile(V + "f1_webcast.png")}
        style={{
          position: "absolute",
          left: -120,
          top: 1150,
          width: 760,
          height: 760,
          objectFit: "cover",
          opacity: 0.16,
          filter: "grayscale(1) contrast(1.1)",
          WebkitMaskImage: "radial-gradient(ellipse 55% 55% at 45% 50%, #000 30%, transparent 78%)",
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,0,0,0) 50%, rgba(80,60,64,0.18) 100%)" }} />
      <div style={{ position: "absolute", top: 620, width: 1080, textAlign: "center" }}>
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
            fontSize: 56,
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

// ---- B5 (real) Musk in the SpaceX factory, 2008: Musk plane vs factory plane ---------------
const B5: React.FC = () => {
  const t = useStep();
  const p = settle(t, 40);
  const s = lerp(1.5, 1.05, p) * (1 + (t / 44) * 0.03);
  const x = lerp(-120, 0, p);
  return (
    <Rig
      s={s}
      x={x}
      fx={500}
      fy={1000}
      planes={[
        { depth: 0.45, node: <Full src={V + "fac_bg.png"} />, filter: "brightness(0.92)" },
        {
          depth: 0.9,
          node: (
            <Strip
              words={[
                { w: "His", at: 6 },
                { w: "money", at: 8 },
              ]}
              x={110}
              y={330}
              size={104}
              rotate={-1.5}
            />
          ),
        },
        { depth: 1.2, node: <Full src={V + "fac_musk.png"} /> },
        {
          depth: 1.0,
          node: (
            <>
              <Strip
                words={[
                  { w: "was", at: 14 },
                  { w: "running", at: 16 },
                  { w: "out.", at: 20 },
                ]}
                x={150}
                y={452}
                size={104}
                rotate={-0.8}
              />
              <Credit text="Photo: Steve Jurvetson, CC BY 2.0" />
            </>
          ),
        },
      ]}
    />
  );
};

// ---- B6 control room: real Musk (2008 photo) composited; whip-push into the CRT showing real
//      2008 footage of him; quote ------------------------------------------------------------
const CRT_MATRIX =
  "matrix3d(0.38245325,-0.29314439,0,-0.00025367,-0.0379303,0.81754144,0,-0.00005578,0,0,1,0,680,392,0,1)";
const BUST = { x: -70, y: 930, w: 860 };
const B6: React.FC = () => {
  const t = useStep();
  // framing A (wide) → whip-push at 22..30 → framing B (the CRT fills the frame)
  const pA = settle(t, 40);
  const push = move(t, 20, 14);
  const s = lerp(lerp(1.45, 1.06, pA), 2.35, push);
  const x = lerp(lerp(120, 0, pA), -819, push);
  const y = lerp(0, 813, push);
  const bustH = (BUST.w * 1268) / 1598;
  const crt = (
    <>
      <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 480, transform: CRT_MATRIX, transformOrigin: "0 0" }}>
        <OffthreadVideo
          src={staticFile(V + "crt_musk_2008.mp4")}
          muted
          style={{ width: 640, height: 480, filter: "grayscale(0.7) sepia(0.2) hue-rotate(170deg) brightness(1.05) contrast(1.2)" }}
        />
        {/* scanlines + glass */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, transparent 2px, transparent 4px)",
            mixBlendMode: "multiply",
          }}
        />
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(170,210,255,0.18), rgba(0,10,30,0.5))" }} />
      </div>
    </>
  );
  return (
    <Rig
      s={s}
      x={x}
      y={y}
      fx={560}
      fy={900}
      planes={[
        {
          depth: 1.0,
          node: (
            <>
              <Photo src="musk/m4.png" />
              {crt}
            </>
          ),
        },
        {
          depth: 1.0,
          node: (
            <>
              <Strip
                words={[
                  { w: "“The", at: 34 },
                  { w: "worst", at: 36 },
                  { w: "year", at: 40 },
                ]}
                x={717}
                y={312}
                size={58}
                variant="deep"
                rotate={-8}
              />
              <Strip
                words={[
                  { w: "of", at: 44 },
                  { w: "my", at: 46 },
                  { w: "life.”", at: 48 },
                ]}
                x={740}
                y={372}
                size={58}
                variant="deep"
                rotate={-8}
              />
              <Strip words={[{ w: "Elon Musk, on 2008", at: 54 }]} x={800} y={724} size={30} variant="paper" rotate={-6} />
            </>
          ),
        },
        {
          depth: 1.15,
          node: (
            <>
              <Img
                src={staticFile("musk/real/musk_bust_graded.png")}
                style={{
                  position: "absolute",
                  left: BUST.x,
                  top: BUST.y,
                  width: BUST.w,
                  height: bustH,
                  filter: "blur(0.6px) drop-shadow(10px 0 18px rgba(120,170,255,0.28))",
                }}
              />
              <Photo src="musk/m4.png" style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 1400px, #000 1440px)" }} />
            </>
          ),
        },
        {
          depth: 1.0,
          node: (
            <div style={{ opacity: push > 0.5 ? 0 : 1 }}>
              <Credit text="Photo: JD Lasica, CC BY 2.0 · Video: Liline, CC BY 2.0" y={1372} />
            </div>
          ),
        },
      ]}
    />
  );
};

// ---- B7 (real, CC0) Flight 4 launch: smoke plane in front, rocket puppet climbing ----------
const B7: React.FC = () => {
  const t = useStep();
  const p = settle(t, 40);
  const s = lerp(1.4, 1.05, p);
  const y = lerp(260, 0, p);
  const climb = interpolate(t, [0, 56], [140, -60]); // the rocket keeps rising, one step at a time
  return (
    <Rig
      s={s}
      y={y}
      fx={540}
      fy={1200}
      planes={[
        { depth: 0.5, node: <Full src={V + "f4_bg.png"} /> },
        { depth: 0.75, node: <Full src={V + "f4_rocket.png"} style={{ transform: `translateY(${climb}px)` }} /> },
        {
          depth: 0.9,
          node: (
            <>
              <Strip
                words={[
                  { w: "One", at: 8 },
                  { w: "more", at: 10 },
                  { w: "launch.", at: 12 },
                ]}
                x={110}
                y={300}
                size={112}
              />
              <Strip
                words={[
                  { w: "The", at: 22 },
                  { w: "last", at: 24 },
                  { w: "money", at: 26 },
                  { w: "they", at: 28 },
                  { w: "had.", at: 30 },
                ]}
                x={150}
                y={438}
                size={68}
                variant="paper"
                rotate={0.8}
              />
            </>
          ),
        },
        { depth: 1.4, node: <Full src={V + "f4_fg.png"} /> },
        { depth: 1.0, node: <Credit text="Photo: SpaceX (public domain)" /> },
      ]}
    />
  );
};


// ---- Iconic real clips (SpaceX footage), stepped on twos, cropped to 9:16 --------------------
const Clip: React.FC<{
  src: string;
  from: number; // seconds into the source
  srcW: number;
  srcH: number;
  cropX: number; // left edge of the 9:16 crop, in source px
  grade?: string;
  push?: number; // slow linear push over the clip (reference: archival footage = linear)
  dur: number;
}> = ({ src, from, srcW, srcH, cropX, grade, push = 0.05, dur }) => {
  const t = useStep();
  const sc = 1920 / srcH;
  const z = 1 + push * (t / dur);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "540px 900px" }}>
        <Freeze frame={t}>
          <OffthreadVideo
            src={staticFile(src)}
            startFrom={Math.round(from * 24)}
            muted
            style={{
              position: "absolute",
              left: -cropX * sc,
              top: 0,
              width: srcW * sc,
              height: 1920,
              filter: grade ?? "saturate(0.75) contrast(1.12) sepia(0.12)",
            }}
          />
        </Freeze>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
const F3 = "musk/iconic/flight3_spacex_720p.mp4";
const F4 = "musk/iconic/flight4_spacex_1080p.mp4";

const L1: React.FC = () => (
  <>
    <Clip src={F3} from={16.6} srcW={1280} srcH={720} cropX={455} dur={24} push={0.06} />
    <Credit text="Footage: SpaceX" />
  </>
);
const L2: React.FC = () => (
  <>
    <Clip src={F3} from={31.0} srcW={1280} srcH={720} cropX={560} dur={32} push={0.08} grade="saturate(0.8) contrast(1.25) brightness(0.8) sepia(0.12)" />
    <Bare
      words={[
        { w: "Two", at: 6 },
        { w: "minutes", at: 10, scale: 1.9 },
        { w: "in...", at: 16 },
      ]}
      x={110}
      y={1080}
      size={68}
    />
    <Credit text="Footage: SpaceX" />
  </>
);
const L3: React.FC = () => <Clip src={F3} from={171.5} srcW={1280} srcH={720} cropX={560} dur={4} push={0} />;
const B8: React.FC = () => {
  const t = useStep();
  return (
    <>
      <Clip src={F4} from={143.6} srcW={1920} srcH={1080} cropX={656} dur={40} push={0.07} grade="saturate(0.85) contrast(1.1) sepia(0.1)" />
      <Strip words={[{ w: "28 September 2008.", at: 4 }]} x={110} y={300} size={62} variant="paper" rotate={-2} />
      <Strip
        words={[
          { w: "It", at: 10 },
          { w: "reached", at: 12 },
          { w: "orbit.", at: 16 },
        ]}
        x={130}
        y={390}
        size={118}
      />
      <Credit text="Footage: SpaceX" />
    </>
  );
};

export const MuskTeaserV3: React.FC<{ showSafe?: boolean }> = ({ showSafe }) => {
  useFont();
  const f = useCurrentFrame();
  const onCard = f >= 164 && f < 208;
  return (
    <AbsoluteFill style={{ background: "#0E0B09" }}>
      <Sequence from={0} durationInFrames={56}>
        <B1 />
      </Sequence>
      <Sequence from={56} durationInFrames={24}>
        <L1 />
      </Sequence>
      <Sequence from={80} durationInFrames={32}>
        <L2 />
      </Sequence>
      <Sequence from={112} durationInFrames={4}>
        <L3 />
      </Sequence>
      <Sequence from={116} durationInFrames={48}>
        <B3 />
      </Sequence>
      <Sequence from={164} durationInFrames={44}>
        <Card />
      </Sequence>
      <Sequence from={208} durationInFrames={44}>
        <B5 />
      </Sequence>
      <Sequence from={252} durationInFrames={64}>
        <B6 />
      </Sequence>
      <Sequence from={316} durationInFrames={48}>
        <B7 />
      </Sequence>
      <Sequence from={364} durationInFrames={40}>
        <B8 />
      </Sequence>
      <Finish vignette={onCard ? 0.35 : 1} />
      <Sequence from={404}>
        <AbsoluteFill style={{ background: "#000" }} />
      </Sequence>
      <Audio src={staticFile("musk/v2/sfx_v3.wav")} />
      {showSafe && <SafeOverlay />}
    </AbsoluteFill>
  );
};
