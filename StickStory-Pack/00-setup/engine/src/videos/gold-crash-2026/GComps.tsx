import React from "react";
import { Composition } from "remotion";
import { GCH, GdFull, GFULL_DUR } from "./GFull";
export const GdComps: React.FC = () => <>
  {GCH.map((c) => <Composition key={c.key} id={`Gd${c.key.toUpperCase()}`} component={c.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(c.d * 30)} />)}
  <Composition id="GdFull" component={GdFull} width={1920} height={1080} fps={30} durationInFrames={Math.round(GFULL_DUR * 30)} />
</>;
