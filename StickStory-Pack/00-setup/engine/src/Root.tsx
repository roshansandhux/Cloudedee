import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
// ---- runnable reference example (approved calibration) ----
import { RamSample2, DURATION2 } from "./videos/example-ram/Ram2";
import { PlateCity, PlateWall, PlateChair, PlateDesk, PlateFg } from "./videos/example-ram/RoomPlates";
import { MapPlate } from "./videos/example-ram/MapPlate";
import { ExThumb1, ExThumb2, ExThumb3 } from "./videos/example-ram/Thumbs";
import * as PC from "./videos/paycheck-48h/plates";
import { PcRigSheet } from "./videos/paycheck-48h/RigSheet";
import { Paycheck } from "./videos/paycheck-48h/Paycheck";
import { Test3D } from "./videos/coffee/Test3D";
import { Coffee } from "./videos/coffee/Coffee";
import { Millionaire } from "./videos/millionaire-50/Millionaire";
import { FinnLogo, FinnLogoSquare } from "./videos/brand/Logo";
import { Inflation } from "./videos/inflation/Inflation";
import { RentVsBuy } from "./videos/rent-vs-buy/RentVsBuy";
import { HouseBuild } from "./videos/house-build/HouseBuild";
import { HouseStyles } from "./videos/house-build/HouseStyles";
import { HouseReal } from "./videos/house-build/HouseReal";
import { HouseBuildReal } from "./videos/house-build/HouseBuildReal";
import { LotteryBroke } from "./videos/lottery-broke/LotteryBroke";
import { CheapCars } from "./videos/cheap-cars/CheapCars";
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
  {/* ---- paycheck-48h ---- */}
  {(["PcNight", "PcBed", "PcKitchen", "PcLiving", "PcGate", "PcOffice", "PcStore", "PcRest", "PcStreet", "PcCar", "PcTable", "PcFridgeIn", "PcGrain"] as const).map((id) =>
    <Composition key={id} id={id} component={(PC as any)[id]} width={2400} height={1400} fps={30} durationInFrames={1} />)}
  <Composition id="PcRigSheet" component={PcRigSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Paycheck" component={Paycheck} width={1920} height={1080} fps={30} durationInFrames={5400} />
  <Composition id="Test3D" component={Test3D} width={1920} height={1080} fps={30} durationInFrames={60} />
  <Composition id="Coffee" component={Coffee} width={1920} height={1080} fps={30} durationInFrames={3600} />
  <Composition id="Millionaire" component={Millionaire} width={1920} height={1080} fps={30} durationInFrames={5460} />
  <Composition id="Inflation" component={Inflation} width={1920} height={1080} fps={30} durationInFrames={19740} />
  <Composition id="RentVsBuy" component={RentVsBuy} width={1920} height={1080} fps={30} durationInFrames={9300} />
  <Composition id="HouseBuild" component={HouseBuild} width={1920} height={1080} fps={30} durationInFrames={4830} />
  <Composition id="HouseStyles" component={HouseStyles} width={1920} height={1080} fps={30} durationInFrames={2740} />
  <Composition id="HouseReal" component={HouseReal} width={1920} height={1080} fps={30} durationInFrames={10} />
  <Composition id="HouseBuildReal" component={HouseBuildReal} width={1920} height={1080} fps={30} durationInFrames={4830} />
      <Composition id="LotteryBroke" component={LotteryBroke} width={1920} height={1080} fps={30} durationInFrames={4560} />
      <Composition id="CheapCars" component={CheapCars} width={1920} height={1080} fps={30} durationInFrames={5340} />
  <Composition id="FinnLogo" component={FinnLogo} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="FinnLogoClear" component={FinnLogo} defaultProps={{ transparent: true }} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="FinnLogoSquare" component={FinnLogoSquare} width={1024} height={1024} fps={30} durationInFrames={1} />
  <Composition id="FinnLogoSquareClear" component={FinnLogoSquare} defaultProps={{ transparent: true }} width={1024} height={1024} fps={30} durationInFrames={1} />
</>;
