import React from "react";
import { Composition } from "remotion";
import { NCH, NvFull, NFULL_DUR } from "./NFull";
export const NvComps: React.FC = () => <>
  {NCH.map((c) => <Composition key={c.key} id={`Nv${c.key.toUpperCase()}`} component={c.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(c.d * 30)} />)}
  <Composition id="NvFull" component={NvFull} width={1920} height={1080} fps={30} durationInFrames={Math.round(NFULL_DUR * 30)} />
</>;
