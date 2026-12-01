import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Single mockup (890×1024, flat red backdrop) for a square card: a slow breathing
 * zoom and float, with one light sheen across the phone screen mid-loop. Every motion
 * is periodic, so the last frame flows into the first.
 */

const BG = "#b4404e"; // sampled from the mockup's backdrop
const SIZE = 600;
const IMG_W = 890;
const IMG_H = 1024;
const FIT = SIZE / IMG_H; // contain by height; the flat backdrop fills the sides
// Phone screen in source pixels, for the sheen.
const SCREEN = { x: 262, y: 200, w: 378, h: 750, r: 44 };

export const Services = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const a = (frame / durationInFrames) * Math.PI * 2;

  const scale = 1.0 + 0.035 * (1 - Math.cos(a)) * 0.5;
  const y = -7 * Math.sin(a);
  const rot = 0.6 * Math.sin(a);

  // sheen sweeps across the screen between 35% and 65% of the loop
  const sweep = interpolate(frame / durationInFrames, [0.35, 0.65], [-0.6, 1.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const w = IMG_W * FIT;
  const h = IMG_H * FIT;

  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: (SIZE - w) / 2,
          top: (SIZE - h) / 2,
          width: w,
          height: h,
          transform: `translateY(${y}px) scale(${scale}) rotate(${rot}deg)`,
          transformOrigin: "50% 50%",
        }}
      >
        <Img src={staticFile("services/gigs.webp")} style={{ width: "100%", height: "100%", display: "block" }} />
        <div
          style={{
            position: "absolute",
            left: SCREEN.x * FIT,
            top: SCREEN.y * FIT,
            width: SCREEN.w * FIT,
            height: SCREEN.h * FIT,
            borderRadius: SCREEN.r * FIT,
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-50%",
              background:
                "linear-gradient(115deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.35) 50%, rgba(255,255,255,0) 60%)",
              transform: `translateX(${(sweep - 0.5) * 100}%)`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};
