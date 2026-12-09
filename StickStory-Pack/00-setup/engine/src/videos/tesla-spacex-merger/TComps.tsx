import React from "react";
import { Composition } from "remotion";
import { TCH, TsFull, TFULL_DUR } from "./TFull";
export const TsComps: React.FC = () => <>
  {TCH.map((c) => <Composition key={c.key} id={`Ts${c.key.toUpperCase()}`} component={c.C} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(c.d * 30)} />)}
  <Composition id="TsFull" component={TsFull} width={1920} height={1080} fps={30} durationInFrames={Math.round(TFULL_DUR * 30)} />
</>;
