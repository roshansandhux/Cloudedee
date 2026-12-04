import React from "react";
import { Composition } from "remotion";
import { Short1, S1_DUR } from "./S1";
import { Short2, S2_DUR } from "./S2";
import { Short3, S3_DUR } from "./S3";
export const GoldShorts: React.FC = () => <>
  <Composition id="GoldShort1" component={Short1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(S1_DUR * 30)} />
  <Composition id="GoldShort2" component={Short2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(S2_DUR * 30)} />
  <Composition id="GoldShort3" component={Short3} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(S3_DUR * 30)} />
</>;
