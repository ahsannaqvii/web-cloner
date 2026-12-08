import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

/**
 * Homepage banner, "From Idea to MVP": an app window is sketched as a wireframe (Discovery),
 * filled in (Design), comes alive with data and a click on "Publish" (Build), then goes live
 * (Launch), while a timeline runs Week 01 → Week 12. Everything sits in the right half because
 * the banner's text and dark gradient cover the left. The last frames fade back to the empty
 * first frame, so the video loops.
 *
 * Designed at 1280×720 and rendered at 1.5× (1920×1080).
 */

const LIME = "#8dc63f";
const BG = "#09090b";
const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

// App window, in composition pixels.
const WIN = { x: 640, y: 140, w: 540, h: 352 };
const CHROME = 28;

// Window-local wireframe blocks.
type Box = { x: number; y: number; w: number; h: number; r?: number; fill: string };
const BOXES: Box[] = [
  { x: 1, y: CHROME, w: 111, h: WIN.h - CHROME - 1, r: 12, fill: "#141417" }, // sidebar
  { x: 128, y: 42, w: 396, h: 30, fill: "#1b1b20" }, // header
  { x: 128, y: 86, w: 122, h: 66, fill: "#1b1b20" }, // KPI 1
  { x: 260, y: 86, w: 122, h: 66, fill: "#1b1b20" }, // KPI 2
  { x: 392, y: 86, w: 132, h: 66, fill: "#1b1b20" }, // KPI 3
  { x: 128, y: 164, w: 262, h: 172, fill: "#1b1b20" }, // chart
  { x: 402, y: 164, w: 122, h: 172, fill: "#1b1b20" }, // list
];

const STAGES = [
  { label: "Discovery", at: 0 },
  { label: "Design", at: 84 },
  { label: "Build", at: 162 },
  { label: "Launch", at: 250 },
];

const KPIS = [
  { label: "Active users", value: 1248, prefix: "" },
  { label: "Orders", value: 386, prefix: "" },
  { label: "Revenue", value: 24.6, prefix: "$", suffix: "k" },
];

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

export const Mvp = () => {
  const frame = useCurrentFrame();
  const t = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  // Loop: everything fades out over the last frames, back to the empty first frame.
  const out = 1 - t(318, 352);

  // Discovery: the window and blocks are drawn as dashed sketches, then turn solid in Design.
  const sketch = (i: number) => t(14 + i * 7, 44 + i * 7);
  const filled = (i: number) => t(86 + i * 6, 112 + i * 6);
  const winDraw = t(4, 40);

  // Build.
  const chrome = t(162, 178);
  const count = t(170, 236);
  const line = t(176, 236);
  const cursorIn = t(196, 214);
  const cursorMove = t(206, 236);
  const press = interpolate(frame, [238, 242, 248], [1, 0.9, 1], clamp);

  // Launch.
  const live = t(246, 258);
  const ring = interpolate(frame, [248, 300], [0, 1], clamp);
  const toast = t(264, 284);

  // Timeline.
  const progress = interpolate(frame, [8, 292], [0, 1], clamp);
  const week = Math.min(12, 1 + Math.floor(progress * 12));

  // Slow camera drift.
  const drift = Math.sin((frame / 360) * Math.PI * 2);

  const perimeter = (w: number, h: number) => 2 * (w + h);
  const chartPts = [0.18, 0.32, 0.27, 0.46, 0.41, 0.6, 0.55, 0.74, 0.9];
  const chart = { x: 128 + 16, y: 164 + 40, w: 262 - 32, h: 172 - 56 };
  const path = chartPts
    .map((v, i) => `${i ? "L" : "M"}${chart.x + (i / (chartPts.length - 1)) * chart.w} ${chart.y + chart.h * (1 - v)}`)
    .join(" ");
  const pathLen = 300;

  // Cursor: from the chart up to the Publish button.
  const btn = { x: 452, y: 48, w: 64, h: 18 };
  const cx = interpolate(cursorMove, [0, 1], [300, btn.x + 40]);
  const cy = interpolate(cursorMove, [0, 1], [270, btn.y + 12]);

  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, overflow: "hidden" }}>
      {/* Dot grid and a soft glow behind the window. */}
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          transform: `translateY(${drift * 6}px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: WIN.x - 160,
          top: WIN.y - 140,
          width: WIN.w + 320,
          height: WIN.h + 300,
          background: `radial-gradient(closest-side, ${LIME}24, transparent)`,
          opacity: (0.5 + 0.5 * live) * out,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: WIN.x,
          top: WIN.y,
          width: WIN.w,
          height: WIN.h,
          opacity: out,
          transform: `translateY(${drift * -4}px) perspective(1600px) rotateY(${-6 + drift * 1.5}deg)`,
          transformOrigin: "0% 50%",
        }}
      >
        {/* Window body: fades in under the sketch during Design. */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 14,
            background: "#101013",
            opacity: filled(0),
            boxShadow: `0 40px 80px rgba(0,0,0,0.6)`,
          }}
        />

        <svg width={WIN.w} height={WIN.h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {/* Window outline. */}
          <rect
            x={0.5}
            y={0.5}
            width={WIN.w - 1}
            height={WIN.h - 1}
            rx={14}
            fill="none"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth={1}
            strokeDasharray={perimeter(WIN.w, WIN.h)}
            strokeDashoffset={perimeter(WIN.w, WIN.h) * (1 - winDraw)}
          />
          <line
            x1={0}
            x2={WIN.w * winDraw}
            y1={CHROME}
            y2={CHROME}
            stroke="rgba(255,255,255,0.18)"
          />
          {BOXES.map((b, i) => {
            const p = perimeter(b.w, b.h);
            const f = filled(i);
            return (
              <g key={i}>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={b.r ?? 8} fill={b.fill} opacity={f} />
                <rect
                  x={b.x + 0.5}
                  y={b.y + 0.5}
                  width={b.w - 1}
                  height={b.h - 1}
                  rx={b.r ?? 8}
                  fill="none"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth={1}
                  // Draw-on in Discovery, fade to a hairline once filled.
                  pathLength={p}
                  strokeDasharray={p}
                  strokeDashoffset={p * (1 - sketch(i))}
                  opacity={1 - f * 0.75}
                />
              </g>
            );
          })}

          {/* Chart line (Build). */}
          <path
            d={path}
            fill="none"
            stroke={LIME}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={pathLen}
            strokeDasharray={pathLen}
            strokeDashoffset={pathLen * (1 - line)}
          />
          <path
            d={`${path} L${chart.x + chart.w} ${chart.y + chart.h} L${chart.x} ${chart.y + chart.h} Z`}
            fill={LIME}
            opacity={0.12 * line}
          />
        </svg>

        {/* Traffic lights + URL (Build). */}
        <div style={{ position: "absolute", left: 14, top: 9, display: "flex", gap: 6, opacity: chrome }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 6,
            transform: "translateX(-50%)",
            padding: "3px 14px",
            borderRadius: 6,
            background: "rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.55)",
            fontSize: 10,
            opacity: chrome,
          }}
        >
          app.yourproduct.com
        </div>

        {/* Sidebar items (Design). */}
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 16,
              top: CHROME + 20 + i * 26,
              width: i === 0 ? 56 : 72 - i * 6,
              height: 8,
              borderRadius: 4,
              background: i === 1 ? LIME : "rgba(255,255,255,0.16)",
              opacity: filled(0) * (i === 1 ? 0.9 : 1),
            }}
          />
        ))}

        {/* Header title bar (Design). */}
        <div
          style={{
            position: "absolute",
            left: 142,
            top: 53,
            width: 120,
            height: 8,
            borderRadius: 4,
            background: "rgba(255,255,255,0.3)",
            opacity: filled(1),
          }}
        />

        {/* Publish / Live button. */}
        <div
          style={{
            position: "absolute",
            left: btn.x,
            top: btn.y,
            width: btn.w,
            height: btn.h,
            borderRadius: 9,
            display: "grid",
            placeItems: "center",
            fontSize: 9.5,
            fontWeight: 600,
            letterSpacing: 0.2,
            color: live > 0.5 ? "#0b0b0d" : "#fff",
            background: live > 0.5 ? LIME : "rgba(255,255,255,0.14)",
            opacity: filled(1),
            transform: `scale(${press})`,
          }}
        >
          {live > 0.5 ? "● Live" : "Publish"}
        </div>

        {/* KPI cards: labels in Design, numbers count up in Build. */}
        {KPIS.map((k, i) => {
          const b = BOXES[2 + i];
          const v = k.value * count;
          const shown = k.suffix ? v.toFixed(1) : Math.round(v).toLocaleString("en-US");
          return (
            <div key={k.label} style={{ position: "absolute", left: b.x + 12, top: b.y + 12, opacity: filled(2 + i) }}>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.45)" }}>{k.label}</div>
              <div style={{ marginTop: 8, fontSize: 20, fontWeight: 600, color: "#fff", opacity: count > 0 ? 1 : 0.2 }}>
                {count > 0 ? `${k.prefix}${shown}${k.suffix ?? ""}` : "—"}
              </div>
            </div>
          );
        })}

        {/* Chart title. */}
        <div
          style={{
            position: "absolute",
            left: 144,
            top: 176,
            fontSize: 10,
            color: "rgba(255,255,255,0.55)",
            opacity: filled(5),
          }}
        >
          Weekly growth
        </div>

        {/* List rows. */}
        {[0, 1, 2, 3].map((i) => {
          const b = BOXES[6];
          const on = t(190 + i * 8, 206 + i * 8);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: b.x + 12,
                top: b.y + 16 + i * 38,
                display: "flex",
                alignItems: "center",
                gap: 8,
                opacity: filled(6),
              }}
            >
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  background: on > 0 ? `rgba(141,198,63,${0.25 + on * 0.6})` : "rgba(255,255,255,0.12)",
                }}
              />
              <span style={{ display: "grid", gap: 5 }}>
                <span style={{ width: 62, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.28)" }} />
                <span style={{ width: 40, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.12)" }} />
              </span>
            </div>
          );
        })}

        {/* Cursor. */}
        <svg
          width={18}
          height={22}
          viewBox="0 0 18 22"
          style={{
            position: "absolute",
            left: cx,
            top: cy,
            opacity: cursorIn * (1 - live),
            transform: `scale(${press})`,
            filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
          }}
        >
          <path d="M1 1 L1 17 L5.5 13 L8.5 20 L11.5 18.6 L8.6 12 L14.5 12 Z" fill="#fff" stroke="#000" strokeWidth={1} />
        </svg>

        {/* Launch: pulse ring around the Live button. */}
        <div
          style={{
            position: "absolute",
            left: btn.x + btn.w / 2,
            top: btn.y + btn.h / 2,
            width: 20,
            height: 20,
            marginLeft: -10,
            marginTop: -10,
            borderRadius: "50%",
            border: `2px solid ${LIME}`,
            opacity: live * (1 - ring),
            transform: `scale(${1 + ring * 6})`,
          }}
        />

        {/* Launch toast. */}
        <div
          style={{
            position: "absolute",
            right: -36,
            bottom: 34,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            borderRadius: 12,
            background: "#17171b",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
            opacity: toast,
            transform: `translateY(${(1 - toast) * 16}px)`,
          }}
        >
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              background: LIME,
              color: "#0b0b0d",
              display: "grid",
              placeItems: "center",
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            ✓
          </span>
          <span>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>MVP launched</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginTop: 3 }}>First users onboarded</div>
          </span>
        </div>
      </div>

      {/* Timeline under the window. */}
      <div style={{ position: "absolute", left: WIN.x, top: WIN.y + WIN.h + 70, width: WIN.w, opacity: out }}>
        <div style={{ position: "relative", height: 2, background: "rgba(255,255,255,0.12)", borderRadius: 1 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: 2,
              width: `${progress * 100}%`,
              background: LIME,
              borderRadius: 1,
              boxShadow: `0 0 12px ${LIME}`,
            }}
          />
          {STAGES.map((s, i) => {
            const pos = i / (STAGES.length - 1);
            const on = frame >= s.at;
            return (
              <div key={s.label} style={{ position: "absolute", left: `${pos * 100}%`, top: -5 }}>
                <span
                  style={{
                    display: "block",
                    width: 12,
                    height: 12,
                    marginLeft: i === 0 ? 0 : i === STAGES.length - 1 ? -12 : -6,
                    borderRadius: 6,
                    background: on ? LIME : BG,
                    border: `2px solid ${on ? LIME : "rgba(255,255,255,0.25)"}`,
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: 22,
                    left: i === 0 ? 0 : undefined,
                    right: i === STAGES.length - 1 ? 0 : undefined,
                    transform: i === 0 || i === STAGES.length - 1 ? undefined : "translateX(-50%)",
                    whiteSpace: "nowrap",
                    fontSize: 13,
                    color: on ? "#fff" : "rgba(255,255,255,0.35)",
                  }}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
        <div
          style={{
            position: "absolute",
            right: 0,
            top: -38,
            fontSize: 13,
            letterSpacing: 1,
            color: "rgba(255,255,255,0.6)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          WEEK {String(week).padStart(2, "0")} <span style={{ color: "rgba(255,255,255,0.3)" }}>/ 12</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
