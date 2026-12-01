import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * "Shelf to sale" (square card): the phone-on-court mockup pushes in, a slide drops to the
 * gear shelf where the camera tilts down past pop-up listing tags, the website hero pans
 * by in a browser window, then the court slides back up to frame 0 for a seamless loop.
 */

const ORANGE = "#f26a1b";
const NAVY = "#1e293b";
const SIZE = 600;
const T = 14; // slide length

// Court mockup (737×1024) cover-fit: phone screen centre in frame coordinates.
const COURT_S = SIZE / 737;
const COURT_OY = (SIZE - 1024 * COURT_S) / 2;
const PHONE = { x: 390 * COURT_S, y: 500 * COURT_S + COURT_OY };

// Shelf photo (736×1104), shown slightly zoomed and tilted top → bottom.
const SHELF_S = (SIZE / 736) * 1.08;
const SHELF_H = 1104 * SHELF_S;
const SHELF_W = 736 * SHELF_S;
/** Generic listing tags, placed in shelf-photo pixels; `at` is the frame they pop in. */
const TAGS = [
  { x: 395, y: 318, label: "Rackets", note: "New & used", at: 66 },
  { x: 75, y: 452, label: "Accessories", note: "Caps & bottles", at: 88 },
  { x: 250, y: 712, label: "Shoes", note: "All sizes", at: 108 },
  { x: 430, y: 905, label: "Balls & grips", note: "Bundles", at: 126 },
];

// Website hero (1920×869) in a browser window.
const HERO_RATIO = 1920 / 869;
const WIN_W = 1040;

// Timeline (30 fps, 240 frames)
const SHELF_IN = 52;
const HERO_IN = 140;
const OUTRO = 222;

const ease = Easing.bezier(0.65, 0, 0.35, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Tag = ({ label, note, pop }: { label: string; note: string; pop: number }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      padding: "7px 12px 7px 8px",
      borderRadius: 999,
      background: "#fff",
      boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
      fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
      whiteSpace: "nowrap",
      transform: `translateY(-50%) scale(${pop})`,
      transformOrigin: "left center",
      opacity: Math.min(1, pop * 1.5),
    }}
  >
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: ORANGE,
        color: "#fff",
        fontSize: 12,
        fontWeight: 800,
        display: "grid",
        placeItems: "center",
      }}
    >
      ✓
    </span>
    <span style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{label}</span>
    <span style={{ fontSize: 13, color: "#64748b" }}>{note}</span>
  </div>
);

export const Padel = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // ---- court: intro push-in, outro slide-up ----
  const showCourtIntro = frame < SHELF_IN + T;
  const showCourtOutro = frame >= OUTRO;
  const courtPush = interpolate(frame, [0, SHELF_IN + T], [1, 1.14], clamp);
  const courtRot = interpolate(frame, [0, SHELF_IN + T], [0, -2.5], clamp);
  const courtLeave = interpolate(frame, [SHELF_IN, SHELF_IN + T], [0, 1], { ...clamp, easing: ease });
  const courtEnter = interpolate(frame, [OUTRO, durationInFrames], [0, 1], { ...clamp, easing: ease });

  // ---- shelf ----
  const showShelf = frame >= SHELF_IN && frame < HERO_IN + T;
  const shelfEnter = interpolate(frame, [SHELF_IN, SHELF_IN + T], [0, 1], { ...clamp, easing: ease });
  const shelfLeave = interpolate(frame, [HERO_IN, HERO_IN + T], [0, 1], { ...clamp, easing: ease });
  const tilt = interpolate(frame, [SHELF_IN + 6, HERO_IN + 4], [0, 1], { ...clamp, easing: Easing.bezier(0.45, 0, 0.4, 1) });
  const shelfY = -tilt * (SHELF_H - SIZE);
  const shelfX = (SIZE - SHELF_W) / 2;

  // ---- hero ----
  const showHero = frame >= HERO_IN;
  const heroEnter = interpolate(frame, [HERO_IN, HERO_IN + T], [0, 1], { ...clamp, easing: ease });
  const heroLeave = interpolate(frame, [OUTRO, durationInFrames], [0, 1], { ...clamp, easing: ease });
  const pan = interpolate(frame, [HERO_IN + 6, OUTRO + 4], [0, 1], { ...clamp, easing: ease });
  const focusX = 0.27 + pan * 0.48;
  const barH = WIN_W * 0.03;
  const winH = WIN_W / HERO_RATIO + barH;
  const heroLeft = SIZE / 2 - focusX * WIN_W + (1 - heroEnter) * 700;
  const heroTop = SIZE / 2 - winH / 2 + 8;
  const sway = Math.sin((frame / durationInFrames) * Math.PI * 2);

  return (
    <AbsoluteFill style={{ background: NAVY, overflow: "hidden" }}>
      {/* website hero on brand orange */}
      {showHero && (
        <AbsoluteFill
          style={{
            zIndex: 3,
            background: `radial-gradient(90% 80% at 40% 30%, #ff8a3d 0%, ${ORANGE} 45%, #c84d0b 100%)`,
            transform: `translateY(${-heroLeave * 22}%)`,
            filter: heroLeave > 0 ? `brightness(${1 - heroLeave * 0.3})` : undefined,
            perspective: 1600,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: heroLeft,
              top: heroTop,
              width: WIN_W,
              borderRadius: 12,
              overflow: "hidden",
              background: "#fff",
              boxShadow: "0 30px 70px rgba(80,20,0,0.45)",
              transform: `rotateY(${-6 + sway * 2}deg) rotateX(${3 + sway}deg)`,
              transformOrigin: `${focusX * 100}% 50%`,
            }}
          >
            <div style={{ height: barH, background: "#f3f4f6", display: "flex", alignItems: "center", gap: 7, paddingLeft: 14 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <span key={c} style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
              ))}
              <span
                style={{
                  marginLeft: 22,
                  padding: "2px 16px",
                  borderRadius: 20,
                  background: "#fff",
                  color: "#6b7280",
                  fontFamily: "Helvetica, Arial, sans-serif",
                  fontSize: 12,
                }}
              >
                padelbazaar.pk
              </span>
            </div>
            <Img src={staticFile("padel/hero.webp")} style={{ display: "block", width: "100%" }} />
          </div>
        </AbsoluteFill>
      )}

      {/* gear shelf with listing tags */}
      {showShelf && (
        <AbsoluteFill
          style={{
            zIndex: 2,
            background: "#2b3440",
            transform: `translateY(${(1 - shelfEnter) * 100 - shelfLeave * 22}%)`,
            boxShadow: "0 -24px 50px rgba(0,0,0,0.45)",
            filter: shelfLeave > 0 ? `brightness(${1 - shelfLeave * 0.3})` : undefined,
          }}
        >
          <div style={{ position: "absolute", left: shelfX, top: shelfY, width: SHELF_W, height: SHELF_H }}>
            <Img src={staticFile("padel/shelf.webp")} style={{ width: "100%", height: "100%", display: "block" }} />
            {TAGS.map((t) => {
              const pop = spring({ frame: frame - t.at, fps, config: { damping: 14, stiffness: 160 } });
              return (
                <div key={t.label} style={{ position: "absolute", left: t.x * SHELF_S, top: t.y * SHELF_S }}>
                  <Tag label={t.label} note={t.note} pop={pop} />
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      )}

      {/* court mockup: cover + intro, and the slide back up at the end */}
      {(showCourtIntro || showCourtOutro) && (
        <AbsoluteFill
          style={{
            zIndex: showCourtOutro ? 4 : 1,
            transform: showCourtOutro
              ? `translateY(${(1 - courtEnter) * 100}%)`
              : `translateY(${-courtLeave * 22}%)`,
            boxShadow: showCourtOutro ? "0 -24px 50px rgba(0,0,0,0.4)" : undefined,
            filter: !showCourtOutro && courtLeave > 0 ? `brightness(${1 - courtLeave * 0.3})` : undefined,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("padel/court.webp")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: showCourtOutro ? undefined : `scale(${courtPush}) rotate(${courtRot}deg)`,
              transformOrigin: `${PHONE.x}px ${PHONE.y}px`,
            }}
          />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
