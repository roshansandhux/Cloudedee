import React from "react";
import { Composition } from "remotion";
import { BCH, BdFull, BFULL_DUR } from "./BFull";
export const BdComps: React.FC = () => <>
  {BCH.map((c) => <Composition key={c.key} id={`Bd${c.key.toUpperCase()}`} component={c.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(c.d * 30)} />)}
  <Composition id="BdFull" component={BdFull} width={1920} height={1080} fps={30} durationInFrames={Math.round(BFULL_DUR * 30)} />
</>;
