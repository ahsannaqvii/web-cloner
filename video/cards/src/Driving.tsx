import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * Four finished mockups (1200×1376, red backdrop) cycling in a seamless loop.
 * Each shot slowly pushes in; the next one slides up over it while the old one
 * drifts up and darkens. The last shot hands over to the first, so frame N == frame 0.
 *
 * `zoom` / `origin` keep each mockup framed; the hand shot is zoomed tighter so the
 * hard edge of the hand photo (bottom right of the source) stays out of frame.
 */
const SHOTS: { src: string; zoom: [number, number]; origin: string }[] = [
  { src: "driving/hand.webp", zoom: [1.22, 1.3], origin: "40% 38%" },
  { src: "driving/phones.webp", zoom: [1.0, 1.07], origin: "45% 50%" },
  { src: "driving/map.webp", zoom: [1.0, 1.06], origin: "25% 55%" },
  { src: "driving/notifications.webp", zoom: [1.02, 1.09], origin: "50% 50%" },
];

/** Frames spent on the slide-up handover between shots. */
const T = 18;
const ease = Easing.bezier(0.7, 0, 0.2, 1);

export const Driving = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const per = durationInFrames / SHOTS.length;

  return (
    <AbsoluteFill style={{ background: "#9a0a0a", overflow: "hidden" }}>
      {SHOTS.map((shot, i) => {
        // Local time in this shot, wrapped so the first shot's entry happens at the end of the loop.
        let u = (frame - i * per) % durationInFrames;
        if (u < 0) u += durationInFrames;
        if (u >= durationInFrames - T) u -= durationInFrames; // entering: u in [-T, 0)
        if (u >= per) return null; // fully covered by the next shot

        const entering = u < 0 ? ease((u + T) / T) : 1;
        const leaving = u > per - T ? ease((u - (per - T)) / T) : 0;
        const push = interpolate(u, [-T, per], shot.zoom);

        return (
          <AbsoluteFill
            key={shot.src}
            style={{
              zIndex: u < 0 ? 2 : 1,
              transform: `translateY(${(1 - entering) * 100 - leaving * 22}%)`,
              // Feather the incoming shot's top edge so red melts into red instead of a hard seam.
              ...(u < 0 && {
                maskImage: "linear-gradient(to bottom, transparent 0%, #000 14%)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 14%)",
              }),
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile(shot.src)}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${push})`,
                transformOrigin: shot.origin,
              }}
            />
            {leaving > 0 && <AbsoluteFill style={{ background: `rgba(30,0,0,${leaving * 0.5})` }} />}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
