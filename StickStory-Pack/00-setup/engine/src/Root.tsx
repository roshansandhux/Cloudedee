import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
// ---- runnable reference example (approved calibration) ----
import { RamSample2, DURATION2 } from "./videos/example-ram/Ram2";
import { PlateCity, PlateWall, PlateChair, PlateDesk, PlateFg } from "./videos/example-ram/RoomPlates";
import { MapPlate } from "./videos/example-ram/MapPlate";
import { ExThumb1, ExThumb2, ExThumb3 } from "./videos/example-ram/Thumbs";
import * as AcaP from "./videos/aca-2027-premiums/Plates";
import { MapPlateUS } from "./videos/aca-2027-premiums/MapPlateUS";
import { AcaSample, SAMPLE_DURATION } from "./videos/aca-2027-premiums/Sample";
import { Ch1, CH1_DUR } from "./videos/aca-2027-premiums/Ch1";
import { Ch2, CH2_DUR } from "./videos/aca-2027-premiums/Ch2";
import { Ch3, CH3_DUR } from "./videos/aca-2027-premiums/Ch3";
import { Ch4, CH4_DUR } from "./videos/aca-2027-premiums/Ch4";
import { Ch5, CH5_DUR } from "./videos/aca-2027-premiums/Ch5";
import { Ch6, CH6_DUR, Ch6b, CH6B_DUR, ChX, CHX_DUR } from "./videos/aca-2027-premiums/Ch6";
import { Ch7, CH7_DUR, Ch8, CH8_DUR } from "./videos/aca-2027-premiums/Ch7";
import { AcaFull, FULL_DUR } from "./videos/aca-2027-premiums/Full";
// VIDEO-REGISTRY: Claude adds per video: the video <Composition>, its plate compositions (1 frame, 2400x1400) and Thumb1..3 (1 frame, 1920x1080).
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="ExampleRam" component={RamSample2} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(DURATION2 * 30)} />
  {([["ExPlateCity", PlateCity], ["ExPlateWall", PlateWall], ["ExPlateChair", PlateChair], ["ExPlateDesk", PlateDesk], ["ExPlateFg", PlateFg]] as const).map(([id, C]) =>
    <Composition key={id} id={id} component={C} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="ExMapPlate" component={MapPlate} width={3840} height={2160} fps={30} durationInFrames={1} />
  <Composition id="ExThumb1" component={ExThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ExThumb2" component={ExThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="ExThumb3" component={ExThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
  {/* ---- aca-2027-premiums ---- */}
  {([["AcaPlateStreet", AcaP.PlateStreet], ["AcaPlateWall", AcaP.PlateWall], ["AcaPlateBack", AcaP.PlateBack], ["AcaPlateCounter", AcaP.PlateCounter], ["AcaPlateFg", AcaP.PlateFg]] as const).map(([id, C]) =>
    <Composition key={id} id={id} component={C} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="AcaSample" component={AcaSample} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(SAMPLE_DURATION * 30)} />
  <Composition id="AcaCh1" component={Ch1} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH1_DUR * 30)} />
  <Composition id="AcaCh2" component={Ch2} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH2_DUR * 30)} />
  <Composition id="AcaCh3" component={Ch3} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH3_DUR * 30)} />
  <Composition id="AcaCh4" component={Ch4} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH4_DUR * 30)} />
  <Composition id="AcaCh5" component={Ch5} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH5_DUR * 30)} />
  <Composition id="AcaCh6" component={Ch6} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH6_DUR * 30)} />
  <Composition id="AcaCh6b" component={Ch6b} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH6B_DUR * 30)} />
  <Composition id="AcaChX" component={ChX} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CHX_DUR * 30)} />
  <Composition id="AcaCh7" component={Ch7} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH7_DUR * 30)} />
  <Composition id="AcaCh8" component={Ch8} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(CH8_DUR * 30)} />
  <Composition id="AcaFull" component={AcaFull} width={1920} height={1080} fps={30} durationInFrames={Math.round(FULL_DUR * 30)} />
  <Composition id="AcaMapPlate" component={MapPlateUS} width={3840} height={2160} fps={30} durationInFrames={1} />
</>;
