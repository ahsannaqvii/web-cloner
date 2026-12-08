import { Composition } from "remotion";
import { Automation } from "./Automation";
import { Driving } from "./Driving";
import { Inspection } from "./Inspection";
import { Mvp } from "./Mvp";
import { Padel } from "./Padel";
import { Services } from "./Services";
import { Zehenify } from "./Zehenify";

/** Hover loops for homepage project cards: 600×800 compositions (Padel and Services are 600×600 for square cards), rendered at 1.5× (900×1200). */
export const Root = () => (
  <>
    <Composition id="Inspection" component={Inspection} width={600} height={800} fps={30} durationInFrames={240} />
    <Composition id="Driving" component={Driving} width={600} height={800} fps={30} durationInFrames={240} />
    <Composition id="Zehenify" component={Zehenify} width={600} height={800} fps={30} durationInFrames={300} />
    <Composition id="Padel" component={Padel} width={600} height={600} fps={30} durationInFrames={240} />
    <Composition id="Services" component={Services} width={600} height={600} fps={30} durationInFrames={180} />
    {/* Homepage banner (16:9), rendered at 1.5× (1920×1080). */}
    <Composition id="Mvp" component={Mvp} width={1280} height={720} fps={30} durationInFrames={360} />
    <Composition id="Automation" component={Automation} width={1280} height={720} fps={30} durationInFrames={360} />
  </>
);
