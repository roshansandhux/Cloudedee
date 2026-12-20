import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
// ---- runnable reference example (approved calibration) ----
import { RamSample2, DURATION2 } from "./videos/example-ram/Ram2";
import { PlateCity, PlateWall, PlateChair, PlateDesk, PlateFg } from "./videos/example-ram/RoomPlates";
import { MapPlate } from "./videos/example-ram/MapPlate";
import { ExThumb1, ExThumb2, ExThumb3 } from "./videos/example-ram/Thumbs";
import { TrillionVideo, DURATION as TR_DUR } from "./videos/ai-trillion-day/Video";
import { UsaPlate } from "./videos/ai-trillion-day/UsaMap";
import { Thumb1 as TrThumb1, Thumb2 as TrThumb2, Thumb3 as TrThumb3 } from "./videos/ai-trillion-day/Thumbs";
import { Short1 as TrShort1, Short2 as TrShort2, S1_DUR, S2_DUR } from "./videos/ai-trillion-day/Shorts";
import { Fin08Video, DURATION as F8_DUR } from "./videos/fin08-nvidia/Video";
import { Short1 as F8S1, Short2 as F8S2, S1_DUR as F8S1_DUR, S2_DUR as F8S2_DUR } from "./videos/fin08-nvidia/Shorts";
import { Fin10Video, DURATION as F10_DUR } from "./videos/fin10-nvidia-history/Video";
import { Post002, Post003 } from "./videos/insta-p002/Posts";
import { Post004, Post005 } from "./videos/insta-p004/Posts";
import { Post006, Post007 } from "./videos/insta-p006/Posts";
import { Post008, Post009 } from "./videos/insta-p008/Posts";
import { Post010, Post011 } from "./videos/insta-p010/Posts";
import { Post012, Post013 } from "./videos/insta-p012/Posts";
import { Post014, Post015 } from "./videos/insta-p014/Posts";
import { Post016, Post017 } from "./videos/insta-p016/Posts";
import { Post018, Post019 } from "./videos/insta-p018/Posts";
import { Post020, Post021 } from "./videos/insta-p020/Posts";
import { Post022, Post023 } from "./videos/insta-p022/Posts";
import { Post024, Post025 } from "./videos/insta-p024/Posts";
import { Post026, Post027 } from "./videos/insta-p026/Posts";
import { Post028, Post029 } from "./videos/insta-p028/Posts";
import { Post030, Post031 } from "./videos/insta-p030/Posts";
import { Post032, Post033 } from "./videos/insta-p032/Posts";
import { Post034, Post035 } from "./videos/insta-p034/Posts";
import { Post036, Post037 } from "./videos/insta-p036/Posts";
import { Post038, Post039 } from "./videos/insta-p038/Posts";
import { Post001 } from "./videos/insta-p001/Post";
import { Reel002, R002_DUR } from "./videos/insta-r002/Reel";
import { Reel003, R003_DUR } from "./videos/insta-r003/Reel";
import { Reel004, R004_DUR } from "./videos/insta-r004/Reel";
import { Reel005, R005_DUR } from "./videos/insta-r005/Reel";
import { Reel006, R006_DUR } from "./videos/insta-r006/Reel";
import { Reel007, R007_DUR } from "./videos/insta-r007/Reel";
import { Reel008, R008_DUR } from "./videos/insta-r008/Reel";
import { Reel009, R009_DUR } from "./videos/insta-r009/Reel";
import { Reel010, R010_DUR } from "./videos/insta-r010/Reel";
import { Reel011, R011_DUR } from "./videos/insta-r011/Reel";
import { Reel012, R012_DUR } from "./videos/insta-r012/Reel";
import { Reel013, R013_DUR } from "./videos/insta-r013/Reel";
import { Reel014, R014_DUR } from "./videos/insta-r014/Reel";
import { Reel015, R015_DUR } from "./videos/insta-r015/Reel";
import { Reel016, R016_DUR } from "./videos/insta-r016/Reel";
import { Reel017, R017_DUR } from "./videos/insta-r017/Reel";
import { Reel018, R018_DUR } from "./videos/insta-r018/Reel";
import { Reel019, R019_DUR } from "./videos/insta-r019/Reel";
import { Reel020, R020_DUR } from "./videos/insta-r020/Reel";
import { Reel021, R021_DUR } from "./videos/insta-r021/Reel";
import { Reel022, R022_DUR } from "./videos/insta-r022/Reel";
import { Reel023, R023_DUR } from "./videos/insta-r023/Reel";
import { Reel024, R024_DUR } from "./videos/insta-r024/Reel";
import { Reel025, R025_DUR } from "./videos/insta-r025/Reel";
import { Reel026, R026_DUR } from "./videos/insta-r026/Reel";
import { Reel027, R027_DUR } from "./videos/insta-r027/Reel";
import { Reel028, R028_DUR } from "./videos/insta-r028/Reel";
import { Reel029, R029_DUR } from "./videos/insta-r029/Reel";
import { Reel030, R030_DUR } from "./videos/insta-r030/Reel";
import { Reel031, R031_DUR } from "./videos/insta-r031/Reel";
import { Reel032, R032_DUR } from "./videos/insta-r032/Reel";
import { Reel033, R033_DUR } from "./videos/insta-r033/Reel";
import { Reel034, R034_DUR } from "./videos/insta-r034/Reel";
import { Reel035, R035_DUR } from "./videos/insta-r035/Reel";
import { Reel036, R036_DUR } from "./videos/insta-r036/Reel";
import { Reel037, R037_DUR } from "./videos/insta-r037/Reel";
import { Reel038, R038_DUR } from "./videos/insta-r038/Reel";
import { Reel039, R039_DUR } from "./videos/insta-r039/Reel";
import { Reel001, R001_DUR } from "./videos/insta-r001/Reel";
import { Short1 as F10S1, Short2 as F10S2, S1_DUR as F10S1_DUR, S2_DUR as F10S2_DUR } from "./videos/fin10-nvidia-history/Shorts";
import { Thumb1 as F10T1, Thumb2 as F10T2, Thumb3 as F10T3 } from "./videos/fin10-nvidia-history/Thumbs";
import { Fin09Video, DURATION as F9_DUR } from "./videos/fin09-christmas/Video";
import { Short1 as F9S1, Short2 as F9S2, S1_DUR as F9S1_DUR, S2_DUR as F9S2_DUR } from "./videos/fin09-christmas/Shorts";
import { Thumb1 as F9T1, Thumb2 as F9T2, Thumb3 as F9T3 } from "./videos/fin09-christmas/Thumbs";
import { Thumb1 as F8T1, Thumb2 as F8T2, Thumb3 as F8T3 } from "./videos/fin08-nvidia/Thumbs";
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
  <Composition id="AiTrillion" component={TrillionVideo} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(TR_DUR * 30)} />
  <Composition id="TrUsaPlate" component={UsaPlate} width={3840} height={2160} fps={30} durationInFrames={1} />
  <Composition id="TrThumb1" component={TrThumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="TrThumb2" component={TrThumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="TrThumb3" component={TrThumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="AiTrillionShort1" component={TrShort1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(S1_DUR * 30)} />
  <Composition id="AiTrillionShort2" component={TrShort2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(S2_DUR * 30)} />
  <Composition id="Fin10Nvidia" component={Fin10Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F10_DUR * 30)} />
  <Composition id="InstaP002" component={Post002} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP003" component={Post003} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP004" component={Post004} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP005" component={Post005} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP006" component={Post006} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP007" component={Post007} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP008" component={Post008} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP009" component={Post009} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP010" component={Post010} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP011" component={Post011} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP012" component={Post012} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP013" component={Post013} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP014" component={Post014} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP015" component={Post015} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP016" component={Post016} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP017" component={Post017} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP018" component={Post018} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP019" component={Post019} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP020" component={Post020} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP021" component={Post021} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP022" component={Post022} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP023" component={Post023} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP024" component={Post024} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP025" component={Post025} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP026" component={Post026} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP027" component={Post027} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP028" component={Post028} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP029" component={Post029} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP030" component={Post030} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP031" component={Post031} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP032" component={Post032} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP033" component={Post033} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP034" component={Post034} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP035" component={Post035} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP036" component={Post036} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP037" component={Post037} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP038" component={Post038} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP039" component={Post039} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaP001" component={Post001} width={1080} height={1350} fps={30} durationInFrames={1} />
  <Composition id="InstaR002" component={Reel002} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R002_DUR * 30)} />
  <Composition id="InstaR003" component={Reel003} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R003_DUR * 30)} />
  <Composition id="InstaR004" component={Reel004} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R004_DUR * 30)} />
  <Composition id="InstaR005" component={Reel005} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R005_DUR * 30)} />
  <Composition id="InstaR006" component={Reel006} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R006_DUR * 30)} />
  <Composition id="InstaR007" component={Reel007} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R007_DUR * 30)} />
  <Composition id="InstaR008" component={Reel008} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R008_DUR * 30)} />
  <Composition id="InstaR009" component={Reel009} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R009_DUR * 30)} />
  <Composition id="InstaR010" component={Reel010} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R010_DUR * 30)} />
  <Composition id="InstaR011" component={Reel011} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R011_DUR * 30)} />
  <Composition id="InstaR012" component={Reel012} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R012_DUR * 30)} />
  <Composition id="InstaR013" component={Reel013} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R013_DUR * 30)} />
  <Composition id="InstaR014" component={Reel014} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R014_DUR * 30)} />
  <Composition id="InstaR015" component={Reel015} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R015_DUR * 30)} />
  <Composition id="InstaR016" component={Reel016} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R016_DUR * 30)} />
  <Composition id="InstaR017" component={Reel017} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R017_DUR * 30)} />
  <Composition id="InstaR018" component={Reel018} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R018_DUR * 30)} />
  <Composition id="InstaR019" component={Reel019} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R019_DUR * 30)} />
  <Composition id="InstaR020" component={Reel020} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R020_DUR * 30)} />
  <Composition id="InstaR021" component={Reel021} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R021_DUR * 30)} />
  <Composition id="InstaR022" component={Reel022} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R022_DUR * 30)} />
  <Composition id="InstaR023" component={Reel023} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R023_DUR * 30)} />
  <Composition id="InstaR024" component={Reel024} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R024_DUR * 30)} />
  <Composition id="InstaR025" component={Reel025} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R025_DUR * 30)} />
  <Composition id="InstaR026" component={Reel026} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R026_DUR * 30)} />
  <Composition id="InstaR027" component={Reel027} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R027_DUR * 30)} />
  <Composition id="InstaR028" component={Reel028} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R028_DUR * 30)} />
  <Composition id="InstaR029" component={Reel029} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R029_DUR * 30)} />
  <Composition id="InstaR030" component={Reel030} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R030_DUR * 30)} />
  <Composition id="InstaR031" component={Reel031} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R031_DUR * 30)} />
  <Composition id="InstaR032" component={Reel032} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R032_DUR * 30)} />
  <Composition id="InstaR033" component={Reel033} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R033_DUR * 30)} />
  <Composition id="InstaR034" component={Reel034} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R034_DUR * 30)} />
  <Composition id="InstaR035" component={Reel035} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R035_DUR * 30)} />
  <Composition id="InstaR036" component={Reel036} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R036_DUR * 30)} />
  <Composition id="InstaR037" component={Reel037} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R037_DUR * 30)} />
  <Composition id="InstaR038" component={Reel038} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R038_DUR * 30)} />
  <Composition id="InstaR039" component={Reel039} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R039_DUR * 30)} />
  <Composition id="InstaR001" component={Reel001} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(R001_DUR * 30)} />
  <Composition id="Fin10Short1" component={F10S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F10S1_DUR * 30)} />
  <Composition id="Fin10Short2" component={F10S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F10S2_DUR * 30)} />
  <Composition id="Fin10Thumb1" component={F10T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin10Thumb2" component={F10T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin10Thumb3" component={F10T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin09Christmas" component={Fin09Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F9_DUR * 30)} />
  <Composition id="Fin09Short1" component={F9S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F9S1_DUR * 30)} />
  <Composition id="Fin09Short2" component={F9S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F9S2_DUR * 30)} />
  <Composition id="Fin09Thumb1" component={F9T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin09Thumb2" component={F9T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin09Thumb3" component={F9T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin08Nvidia" component={Fin08Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F8_DUR * 30)} />
  <Composition id="Fin08Short1" component={F8S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F8S1_DUR * 30)} />
  <Composition id="Fin08Short2" component={F8S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F8S2_DUR * 30)} />
  <Composition id="Fin08Thumb1" component={F8T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin08Thumb2" component={F8T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin08Thumb3" component={F8T3} width={1920} height={1080} fps={30} durationInFrames={1} />
</>;
