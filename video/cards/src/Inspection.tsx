import { AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/** Columns of phone screens on a tilted plane. Each column repeats every 2 screens and moves by
 *  exactly 2 pitches per loop, so the last frame flows into the first. */
const COLUMNS: { screens: [number, number]; dir: 1 | -1; lag: number }[] = [
  { screens: [5, 9], dir: -1, lag: 0.3 },
  { screens: [6, 4], dir: 1, lag: 0.0 },
  { screens: [7, 2], dir: -1, lag: 0.55 },
  { screens: [8, 1], dir: 1, lag: 0.25 },
  { screens: [14, 18], dir: -1, lag: 0.75 },
];

const PHONE_W = 230;
const SCREEN_RATIO = 1600 / 738;
const BEZEL = 9;
const PHONE_H = Math.round(PHONE_W * SCREEN_RATIO) + BEZEL * 2;
const GAP = 40;
const PITCH = PHONE_H + GAP;
const COL_PITCH = PHONE_W + BEZEL * 2 + 44;

const Phone = ({ src }: { src: number }) => (
  <div style={{ position: "relative", width: PHONE_W + BEZEL * 2, height: PHONE_H, transformStyle: "preserve-3d" }}>
    {/* body thickness */}
    <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "#b9ada5", transform: "translateZ(-14px)", boxShadow: "-40px 60px 70px rgba(10,2,0,0.55)" }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "linear-gradient(135deg,#f7f3f0,#d8cfc9)", transform: "translateZ(-7px)" }} />
    <div style={{ position: "absolute", inset: 0, borderRadius: 40, background: "linear-gradient(135deg,#fbf9f7,#e4ddd8)", padding: BEZEL }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 31, overflow: "hidden", background: "#f7f7f7" }}>
        <Img src={staticFile(`screens/${src}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 38%)" }} />
      </div>
    </div>
  </div>
);

export const Inspection = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = frame / durationInFrames; // 0..1, loops
  const drift = Math.sin(t * Math.PI * 2);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 40% 35%, #6a2a12 0%, #47190a 45%, #2a0d04 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ perspective: 2600, perspectiveOrigin: "50% 40%" }}>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: 0,
            height: 0,
            transformStyle: "preserve-3d",
            transform: `translate(${-10 + drift * 6}px, ${drift * 4}px) scale(${0.74 + drift * 0.012}) rotateX(52deg) rotateZ(-38deg)`,
          }}
        >
          {COLUMNS.map((col, ci) => {
            const x = (ci - (COLUMNS.length - 1) / 2) * COL_PITCH - (PHONE_W + BEZEL * 2) / 2;
            const base = (col.lag + col.dir * t) * 2 * PITCH;
            return Array.from({ length: 9 }, (_, k) => {
              const idx = k - 4;
              const y = idx * PITCH + (((base % (2 * PITCH)) + 2 * PITCH) % (2 * PITCH)) - PHONE_H / 2;
              const src = col.screens[((idx % 2) + 2) % 2];
              return (
                <div key={`${ci}-${k}`} style={{ position: "absolute", left: x, top: y, transformStyle: "preserve-3d" }}>
                  <Phone src={src} />
                </div>
              );
            });
          })}
        </div>
      </AbsoluteFill>
      {/* vignette + warm light */}
      <AbsoluteFill style={{ background: "radial-gradient(90% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,5,0,0.55) 100%)", pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
