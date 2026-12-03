// QA sheet: Finn + Jules poses and expressions (not part of the film)
import React from "react";
import { AbsoluteFill } from "remotion";
import { BASE, FINN, JULES, Pose, Stick } from "./finn";
const P = (o: Partial<Pose>): Pose => ({ ...BASE, ...o });
export const PcRigSheet: React.FC = () => <AbsoluteFill style={{ background: "#e9e3d3" }}>
  <svg width={1920} height={1080}>
    <Stick id="a" x={200} y={430} p={P({})} />
    <Stick id="b" x={480} y={430} p={P({ eyes: "happy", mouth: "laugh", la: 40, le: -100, ra: 150, re: 10, lean: -6 })} />
    <Stick id="c" x={760} y={430} p={P({ eyes: "half", mouth: "flat", lean: 6, sh: 10, la: 6, ra: 6, le: 0, re: 0, ht: 6, br: 8, bl: 8 })} />
    <Stick id="d" x={1040} y={430} p={P({ eyes: "one", mouth: "flat", br: -10 })} />
    <Stick id="e" x={1320} y={430} p={P({ eyes: "wide", mouth: "o", by: 4, la: 60, le: -110, ra: 60, re: -110 })} />
    <Stick id="f" x={1620} y={430} L={JULES} p={P({ mouth: "grin", eyes: "happy", ra: 140, re: -40, la: 70, le: -60 })} />
    <Stick id="g" x={320} y={900} p={P({ seat: 1, ll: 30, lk: -20, rl: 30, rk: -20, eyes: "down", mouth: "flat", lookY: 1 })} />
    <Stick id="h" x={760} y={900} k={1.3} p={P({ eyes: "down", mouth: "tight", bl: 12, br: 12, lookY: 1 })} />
    <Stick id="i" x={1300} y={980} k={1.6} only="head" p={P({ ht: -70, eyes: "closed", mouth: "smile" })} />
  </svg>
</AbsoluteFill>;
