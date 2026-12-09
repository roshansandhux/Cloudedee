import React from "react";
import { Composition } from "remotion";
import { FCH, FdFull, FFULL_DUR } from "./FFull";
export const FdComps: React.FC = () => <>
  {FCH.map((c) => <Composition key={c.key} id={`Fd${c.key.toUpperCase()}`} component={c.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(c.d * 30)} />)}
  <Composition id="FdFull" component={FdFull} width={1920} height={1080} fps={30} durationInFrames={Math.round(FFULL_DUR * 30)} />
</>;
