import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * "Into the practice": the doctor mockup pushes into its laptop, which hands over to a
 * browser window of the app. The window tours four screens (each with a pan to its key
 * area), then the doctor slides back up over it, landing on frame 0 for a seamless loop.
 */

const CREAM = "#fdf6ec";
const TEAL = "#0b5f5f";

// Doctor mockup (890×1024) cover-fit into the 600×800 frame.
const DOC_SCALE = 800 / 1024;
const DOC_OFFSET_X = (600 - 890 * DOC_SCALE) / 2;
// The laptop screen's centre and width in frame coordinates.
const LAPTOP = { x: DOC_OFFSET_X + ((177 + 742) / 2) * DOC_SCALE, y: ((366 + 718) / 2) * DOC_SCALE, w: (742 - 177) * DOC_SCALE };
const DIVE_SCALE = 600 / LAPTOP.w + 0.06; // laptop screen just overfills the frame width

/** App screens (all ~1.406:1). `from` → `to` are the pan's focus points, as fractions of the screen. */
const SCREENS: { src: string; from: [number, number]; to: [number, number] }[] = [
  { src: "zehenify/dashboard.png", from: [0.5, 0.5], to: [0.62, 0.62] },
  { src: "zehenify/calendar.webp", from: [0.4, 0.42], to: [0.78, 0.55] },
  { src: "zehenify/client-details.webp", from: [0.42, 0.4], to: [0.82, 0.48] },
  { src: "zehenify/profile.webp", from: [0.32, 0.32], to: [0.62, 0.45] },
];
const RATIO = 2000 / 1422;
const WIN_W = 840; // window width while touring: ~70% of a screen visible, pan reveals the rest
const T = 14; // screen-to-screen slide length

// Timeline (30 fps, 300 frames)
const DIVE_START = 40;
const DIVE_SWAP = 58; // laptop → app window cross-fade starts
const DIVE_END = 84;
const STARTS = [DIVE_SWAP, 122, 172, 222];
const OUTRO = 282; // doctor slides back up

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const easeIn = Easing.bezier(0.55, 0, 1, 0.45);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const BrowserWindow = ({ src, width, chrome }: { src: string; width: number; chrome: number }) => {
  const barH = width * 0.032;
  return (
    <div
      style={{
        width,
        borderRadius: width * 0.012,
        overflow: "hidden",
        background: "#fff",
        boxShadow: `0 ${width * 0.03}px ${width * 0.08}px rgba(11,60,60,${0.28 * chrome})`,
      }}
    >
      <div
        style={{
          height: barH * chrome,
          opacity: chrome,
          background: "#f1ece6",
          display: "flex",
          alignItems: "center",
          gap: barH * 0.22,
          paddingLeft: barH * 0.5,
          overflow: "hidden",
        }}
      >
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span key={c} style={{ width: barH * 0.3, height: barH * 0.3, borderRadius: "50%", background: c }} />
        ))}
        <span
          style={{
            marginLeft: barH * 0.8,
            padding: `${barH * 0.08}px ${barH * 0.6}px`,
            borderRadius: barH,
            background: "#fff",
            color: "#6b6b6b",
            fontFamily: "Helvetica, Arial, sans-serif",
            fontSize: barH * 0.36,
          }}
        >
          app.zehenify.com
        </span>
      </div>
      <Img src={staticFile(src)} style={{ display: "block", width: "100%", aspectRatio: `${RATIO}` }} />
    </div>
  );
};

export const Zehenify = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // ---- doctor ----
  const docScale =
    frame < DIVE_START
      ? interpolate(frame, [0, DIVE_START], [1, 1.07])
      : interpolate(frame, [DIVE_START, DIVE_END - 10], [1.07, DIVE_SCALE * 1.25], { ...clamp, easing: easeIn });
  const docFade = interpolate(frame, [DIVE_SWAP, DIVE_SWAP + 14], [1, 0], clamp);
  const docBlur = interpolate(frame, [DIVE_SWAP - 6, DIVE_SWAP + 14], [0, 8], clamp);
  const outro = interpolate(frame, [OUTRO, durationInFrames], [0, 1], { ...clamp, easing: ease });
  const showDoctorIntro = frame < DIVE_SWAP + 14;
  const showDoctorOutro = frame >= OUTRO;

  // ---- app ----
  const dive = interpolate(frame, [DIVE_SWAP, DIVE_END], [0, 1], { ...clamp, easing: ease });
  const tilt = Math.sin((frame / durationInFrames) * Math.PI * 2);

  return (
    <AbsoluteFill style={{ background: CREAM, overflow: "hidden" }}>
      {/* soft brand glow behind the app */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(70% 45% at 50% 50%, rgba(11,95,95,0.16), rgba(11,95,95,0) 70%)`,
        }}
      />

      <AbsoluteFill style={{ perspective: 1800 }}>
        {SCREENS.map((s, i) => {
          const start = STARTS[i];
          const end = i + 1 < STARTS.length ? STARTS[i + 1] + T : durationInFrames;
          if (frame < start || frame >= end) return null;

          // pan across the screen while it's on
          const q = interpolate(frame, [i === 0 ? DIVE_END - 6 : start, end - T], [0, 1], { ...clamp, easing: ease });
          let fx = lerp(s.from[0], s.to[0], q);
          let fy = lerp(s.from[1], s.to[1], q);
          let width = WIN_W;
          let ax = 300;
          let ay = 400;
          let chrome = 1;
          let opacity = 1;

          if (i === 0) {
            // grow out of the laptop screen
            width = lerp(LAPTOP.w * DIVE_SCALE * 1.05, WIN_W, dive);
            ax = lerp(LAPTOP.x, ax, dive);
            ay = lerp(LAPTOP.y, ay, dive);
            fx = lerp(0.5, fx, dive);
            fy = lerp(0.5, fy, dive);
            chrome = dive;
            opacity = interpolate(frame, [DIVE_SWAP, DIVE_SWAP + 10], [0, 1], clamp);
          }

          // slide in from the right; slide out to the left under the next one
          const enter = i === 0 ? 1 : interpolate(frame, [start, start + T], [0, 1], { ...clamp, easing: ease });
          const leave = i + 1 < STARTS.length ? interpolate(frame, [end - T, end], [0, 1], { ...clamp, easing: ease }) : 0;
          const dx = (1 - enter) * 720 - leave * 260;

          const height = width / RATIO + width * 0.032 * chrome;
          const left = ax - fx * width + dx;
          const top = ay - fy * height;
          const rotY = (-7 + tilt * 2) * dive;
          const rotX = (4 + tilt * 1) * dive;

          return (
            <div
              key={s.src}
              style={{
                position: "absolute",
                left,
                top,
                zIndex: i,
                opacity,
                transform: `rotateY(${rotY}deg) rotateX(${rotX}deg)`,
                transformOrigin: `${fx * 100}% ${fy * 100}%`,
                filter: leave > 0 ? `brightness(${1 - leave * 0.25})` : undefined,
              }}
            >
              <BrowserWindow src={s.src} width={width} chrome={chrome} />
            </div>
          );
        })}
      </AbsoluteFill>

      {/* doctor: intro push-in, and the outro slide-up back to frame 0 */}
      {(showDoctorIntro || showDoctorOutro) && (
        <AbsoluteFill
          style={{
            zIndex: 10,
            opacity: showDoctorIntro ? docFade : 1,
            transform: showDoctorOutro ? `translateY(${(1 - outro) * 100}%)` : undefined,
            boxShadow: showDoctorOutro ? "0 -24px 50px rgba(11,60,60,0.35)" : undefined,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("zehenify/doctor.webp")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${showDoctorOutro ? 1 : docScale})`,
              transformOrigin: `${LAPTOP.x}px ${LAPTOP.y}px`,
              filter: showDoctorIntro && docBlur > 0 ? `blur(${docBlur}px)` : undefined,
            }}
          />
        </AbsoluteFill>
      )}

      {/* teal hairline frame to tie the app section to the brand */}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 0 1px ${TEAL}10`, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
