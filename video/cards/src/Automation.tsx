import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Homepage banner, "AI Solutions & Automations": everyday inputs (email, forms, sheets, invoices,
 * chat) send pulses along glowing lines into an AI agent node, which sends them on to finished
 * actions that light up with a check. Every event repeats on a 360-frame cycle (events near the
 * end carry over into the start), so the video loops without a cut. Everything sits in the right
 * half because the banner's text and dark gradient cover the left.
 *
 * Designed at 1280×720 and rendered at 1.5× (1920×1080).
 */

const LIME = "#8dc63f";
const BG = "#09090b";
const FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif';

type Pt = { x: number; y: number };

const CORE: Pt = { x: 932, y: 352 };
const CORE_R = 46;

const IN_X = 650;
const IN_W = 144;
const IN_H = 42;
const INPUTS = [
  { icon: "mail", title: "New inquiry", sub: "Email" },
  { icon: "form", title: "Web form", sub: "Website" },
  { icon: "sheet", title: "Sales sheet", sub: "Spreadsheet" },
  { icon: "doc", title: "Invoice.pdf", sub: "Document" },
  { icon: "chat", title: "Support chat", sub: "Live chat" },
].map((d, i) => ({ ...d, y: 212 + i * 70 }));

const OUT_X = 1064;
const OUT_W = 168;
const OUT_H = 46;
const OUTPUTS = ["Lead qualified", "Report sent", "Invoice approved", "Ticket resolved"].map((title, i) => ({
  title,
  y: 247 + i * 70,
}));

// Eight pulses per loop, one every 45 frames.
const EVENTS = Array.from({ length: 8 }, (_, k) => ({ start: k * 45, input: k % 5, output: (k * 3) % 4 }));
const IN_TRAVEL = 34;
const OUT_START = 40;
const OUT_TRAVEL = 34;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Cubic Bézier through 4 points. */
const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return { x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, y: a * p0.y + b * p1.y + c * p2.y + d * p3.y };
};

const inCurve = (y: number): [Pt, Pt, Pt, Pt] => [
  { x: IN_X + IN_W, y },
  { x: IN_X + IN_W + 50, y },
  { x: CORE.x - 90, y: CORE.y },
  { x: CORE.x - CORE_R, y: CORE.y },
];
const outCurve = (y: number): [Pt, Pt, Pt, Pt] => [
  { x: CORE.x + CORE_R, y: CORE.y },
  { x: CORE.x + 60, y: CORE.y },
  { x: OUT_X - 50, y },
  { x: OUT_X, y },
];
const d = ([a, b, c, e]: [Pt, Pt, Pt, Pt]) => `M${a.x} ${a.y} C${b.x} ${b.y} ${c.x} ${c.y} ${e.x} ${e.y}`;

function Icon({ name, color }: { name: string; color: string }) {
  const s = { fill: "none", stroke: color, strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg width={18} height={18} viewBox="0 0 18 18">
      {name === "mail" && (
        <>
          <rect x={2} y={4} width={14} height={10} rx={2} {...s} />
          <path d="M2.5 5 L9 10 L15.5 5" {...s} />
        </>
      )}
      {name === "form" && (
        <>
          <rect x={3} y={2} width={12} height={14} rx={2} {...s} />
          <path d="M6 6.5 H12 M6 9.5 H12 M6 12.5 H9.5" {...s} />
        </>
      )}
      {name === "sheet" && (
        <>
          <rect x={2.5} y={3} width={13} height={12} rx={2} {...s} />
          <path d="M2.5 7 H15.5 M2.5 11 H15.5 M7 3 V15" {...s} />
        </>
      )}
      {name === "doc" && (
        <>
          <path d="M4 2 H10.5 L14 5.5 V16 H4 Z" {...s} />
          <path d="M10.5 2 V5.5 H14" {...s} />
        </>
      )}
      {name === "chat" && <path d="M3 4 H15 V12 H8 L5 15 V12 H3 Z" {...s} />}
    </svg>
  );
}

export const Automation = () => {
  const frame = useCurrentFrame();
  const { durationInFrames: N } = useVideoConfig();
  const a = (frame / N) * Math.PI * 2;

  // Per-event progress, wrapped so events near the end continue into the start.
  const local = (start: number) => (((frame - start) % N) + N) % N;

  const inGlow = INPUTS.map(() => 0);
  const outGlow = OUTPUTS.map(() => 0);
  const inLine = INPUTS.map(() => 0);
  const outLine = OUTPUTS.map(() => 0);
  let corePulse = 0;
  const dots: { p: Pt; o: number }[] = [];

  for (const e of EVENTS) {
    const l = local(e.start);
    // Input card flashes as the pulse leaves.
    inGlow[e.input] = Math.max(inGlow[e.input], interpolate(l, [0, 4, 26], [0, 1, 0], clamp));
    // Pulse to the core.
    if (l <= IN_TRAVEL) {
      const t = l / IN_TRAVEL;
      dots.push({ p: bez(...inCurve(INPUTS[e.input].y), t), o: interpolate(t, [0, 0.1, 0.9, 1], [0, 1, 1, 0.6]) });
      inLine[e.input] = Math.max(inLine[e.input], Math.sin(t * Math.PI));
    }
    corePulse = Math.max(corePulse, interpolate(l, [IN_TRAVEL - 2, IN_TRAVEL + 6, IN_TRAVEL + 30], [0, 1, 0], clamp));
    // Pulse to the action.
    const lo = l - OUT_START;
    if (lo >= 0 && lo <= OUT_TRAVEL) {
      const t = lo / OUT_TRAVEL;
      dots.push({ p: bez(...outCurve(OUTPUTS[e.output].y), t), o: interpolate(t, [0, 0.1, 0.9, 1], [0.6, 1, 1, 0]) });
      outLine[e.output] = Math.max(outLine[e.output], Math.sin(t * Math.PI));
    }
    // Action lights up on arrival and settles back over ~3 s.
    const arrive = OUT_START + OUT_TRAVEL;
    outGlow[e.output] = Math.max(outGlow[e.output], interpolate(l, [arrive - 2, arrive + 4, arrive + 90], [0, 1, 0], clamp));
  }

  const drift = Math.sin(a);
  const label = { fontSize: 10, letterSpacing: 2, color: "rgba(255,255,255,0.35)", position: "absolute" } as const;

  return (
    <AbsoluteFill style={{ background: BG, fontFamily: FONT, overflow: "hidden" }}>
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
          left: CORE.x - 260,
          top: CORE.y - 260,
          width: 520,
          height: 520,
          background: `radial-gradient(closest-side, ${LIME}${Math.round(0x1c + corePulse * 0x18).toString(16)}, transparent)`,
        }}
      />

      <AbsoluteFill style={{ transform: `translateY(${drift * -4}px)` }}>
        <div style={{ ...label, left: IN_X, top: 160 }}>INPUTS</div>
        <div style={{ ...label, left: CORE.x, top: 160, transform: "translateX(-50%)" }}>AI AGENT</div>
        <div style={{ ...label, left: OUT_X, top: 195 }}>ACTIONS</div>

        <svg width={1280} height={720} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {INPUTS.map((inp, i) => (
            <g key={inp.title}>
              <path d={d(inCurve(inp.y))} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={1.2} />
              <path
                d={d(inCurve(inp.y))}
                fill="none"
                stroke={LIME}
                strokeWidth={1.6}
                opacity={inLine[i] * 0.55}
                filter="url(#glow)"
              />
            </g>
          ))}
          {OUTPUTS.map((out, i) => (
            <g key={out.title}>
              <path d={d(outCurve(out.y))} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={1.2} />
              <path
                d={d(outCurve(out.y))}
                fill="none"
                stroke={LIME}
                strokeWidth={1.6}
                opacity={Math.max(outLine[i], outGlow[i] * 0.5) * 0.55}
                filter="url(#glow)"
              />
            </g>
          ))}

          {/* Core: rotating dashed rings (one turn per loop) around the agent node. */}
          <g transform={`translate(${CORE.x} ${CORE.y})`}>
            <circle r={CORE_R + 26 + corePulse * 8} fill="none" stroke={LIME} strokeOpacity={0.25 * corePulse} />
            <g transform={`rotate(${(frame / N) * 360})`}>
              <circle r={CORE_R + 14} fill="none" stroke="rgba(255,255,255,0.22)" strokeDasharray="3 7" />
            </g>
            <g transform={`rotate(${(-frame / N) * 720})`}>
              <circle r={CORE_R + 4} fill="none" stroke={LIME} strokeOpacity={0.5} strokeDasharray="40 250" />
            </g>
            <circle r={CORE_R - 4} fill="#121215" stroke="rgba(255,255,255,0.14)" />
            <circle r={CORE_R - 4} fill={LIME} opacity={0.08 + corePulse * 0.22} />
          </g>

          {dots.map((dot, i) => (
            <g key={i} opacity={dot.o}>
              <circle cx={dot.p.x} cy={dot.p.y} r={8} fill={LIME} opacity={0.25} filter="url(#glow)" />
              <circle cx={dot.p.x} cy={dot.p.y} r={3.2} fill="#eaffd0" />
            </g>
          ))}
        </svg>

        {/* Core label. */}
        <div
          style={{
            position: "absolute",
            left: CORE.x - 40,
            top: CORE.y - 14,
            width: 80,
            textAlign: "center",
            color: "#fff",
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          AI
        </div>

        {/* Inputs. */}
        {INPUTS.map((inp, i) => (
          <div
            key={inp.title}
            style={{
              position: "absolute",
              left: IN_X,
              top: inp.y - IN_H / 2,
              width: IN_W,
              height: IN_H,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "0 12px",
              boxSizing: "border-box",
              borderRadius: 10,
              background: "#141417",
              border: `1px solid rgba(141,198,63,${0.1 + inGlow[i] * 0.6})`,
              boxShadow: `0 0 ${inGlow[i] * 18}px rgba(141,198,63,${inGlow[i] * 0.35})`,
            }}
          >
            <Icon name={inp.icon} color={inGlow[i] > 0.3 ? LIME : "rgba(255,255,255,0.6)"} />
            <span>
              <div style={{ fontSize: 11.5, color: "#fff", fontWeight: 500 }}>{inp.title}</div>
              <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{inp.sub}</div>
            </span>
          </div>
        ))}

        {/* Actions. */}
        {OUTPUTS.map((out, i) => {
          const g = outGlow[i];
          return (
            <div
              key={out.title}
              style={{
                position: "absolute",
                left: OUT_X,
                top: out.y - OUT_H / 2,
                width: OUT_W,
                height: OUT_H,
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "0 12px",
                boxSizing: "border-box",
                borderRadius: 12,
                background: "#141417",
                border: `1px solid rgba(141,198,63,${0.1 + g * 0.6})`,
                boxShadow: `0 0 ${g * 24}px rgba(141,198,63,${g * 0.3})`,
                transform: `translateX(${g * -4}px)`,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  flex: "none",
                  borderRadius: 11,
                  display: "grid",
                  placeItems: "center",
                  fontSize: 12,
                  fontWeight: 700,
                  color: g > 0.15 ? "#0b0b0d" : "rgba(255,255,255,0.35)",
                  background: g > 0.15 ? LIME : "rgba(255,255,255,0.08)",
                  transform: `scale(${1 + g * 0.12})`,
                }}
              >
                ✓
              </span>
              <span>
                <div style={{ fontSize: 12, color: "#fff", fontWeight: 600 }}>{out.title}</div>
                <div style={{ fontSize: 9, color: g > 0.15 ? LIME : "rgba(255,255,255,0.35)", marginTop: 2 }}>
                  {g > 0.15 ? "Done automatically" : "Waiting"}
                </div>
              </span>
            </div>
          );
        })}

        {/* Status line under the graph. */}
        <div
          style={{
            position: "absolute",
            left: IN_X,
            top: 590,
            width: OUT_X + OUT_W - IN_X,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 12,
            letterSpacing: 1,
            color: "rgba(255,255,255,0.45)",
          }}
        >
          <span>
            <span style={{ color: LIME, opacity: 0.6 + 0.4 * Math.abs(Math.sin(a * 4)) }}>●</span>&nbsp; RUNNING 24/7
          </span>
          <span>0 MANUAL STEPS</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
