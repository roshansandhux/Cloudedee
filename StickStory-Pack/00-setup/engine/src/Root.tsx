import {FilmFinnSheet} from './videos/cast/FilmFinnSheet';
import {CastSheet} from './videos/cast/CastSheet';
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
import { Fin12Video, DURATION as F12_DUR } from "./videos/fin12-athletes-broke/Video";
import { Short1 as F12S1, Short2 as F12S2, S1_DUR as F12S1_DUR, S2_DUR as F12S2_DUR } from "./videos/fin12-athletes-broke/Shorts";
import { Thumb1 as F12T1, Thumb2 as F12T2, Thumb3 as F12T3, Thumb4 as F12T4 } from "./videos/fin12-athletes-broke/Thumbs";
import { Fin13Video, DURATION as F13_DUR } from "./videos/fin13-tariffs/Video";
import { Short1 as F13S1, Short2 as F13S2, S1_DUR as F13S1_DUR, S2_DUR as F13S2_DUR } from "./videos/fin13-tariffs/Shorts";
import { Thumb1 as F13T1, Thumb2 as F13T2, Thumb3 as F13T3 } from "./videos/fin13-tariffs/Thumbs";
import { Fin14Video, DURATION as F14_DUR } from "./videos/fin14-gold/Video";
import { Short1 as F14S1, Short2 as F14S2, S1_DUR as F14S1_DUR, S2_DUR as F14S2_DUR } from "./videos/fin14-gold/Shorts";
import { Thumb1 as F14T1, Thumb2 as F14T2, Thumb3 as F14T3 } from "./videos/fin14-gold/Thumbs";
import { Fin15Video, DURATION as F15_DUR } from "./videos/fin15-buffett/Video";
import { Short1 as F15S1, Short2 as F15S2, S1_DUR as F15S1_DUR, S2_DUR as F15S2_DUR } from "./videos/fin15-buffett/Shorts";
import { Thumb1 as F15T1, Thumb2 as F15T2, Thumb3 as F15T3 } from "./videos/fin15-buffett/Thumbs";
import { Fin16Video, DURATION as F16_DUR } from "./videos/fin16-rent-vs-buy/Video";
import { Short1 as F16S1, Short2 as F16S2, S1_DUR as F16S1_DUR, S2_DUR as F16S2_DUR } from "./videos/fin16-rent-vs-buy/Shorts";
import { Fin17Video, DURATION as F17_DUR } from "./videos/fin17-us-debt/Video";
import { Short1 as F17S1, Short2 as F17S2, S1_DUR as F17S1_DUR, S2_DUR as F17S2_DUR } from "./videos/fin17-us-debt/Shorts";
import { Thumb1 as F21T1, Thumb2 as F21T2, Thumb3 as F21T3 } from "./videos/fin21-social-security/Thumbs";
import { Fin21Video, DURATION as F21_DUR } from "./videos/fin21-social-security/Video";
import { Thumb1 as F22T1, Thumb2 as F22T2, Thumb3 as F22T3 } from "./videos/fin22-tax-dollar/Thumbs";
import { Fin22Video, DURATION as F22_DUR } from "./videos/fin22-tax-dollar/Video";
import { Fin23Video, DURATION as F23_DUR } from "./videos/fin23-later/Video";
import { Thumb1 as F23T1, Thumb2 as F23T2, Thumb3 as F23T3 } from "./videos/fin23-later/Thumbs";
import { FilmA as Fin23A, A_DUR as F23A_DUR } from "./videos/fin23-later/FilmA";
import { Fin24VideoB, B_DUR as F24B_DUR } from "./videos/fin24-compare/VideoB";
import { Thumb1 as F24T1, Thumb2 as F24T2, Thumb3 as F24T3 } from "./videos/fin24-compare/Thumbs";
import { Fin25VideoB, B_DUR as F25B_DUR } from "./videos/fin25-oneday/VideoB";
import { FilmA as Fin27A, A_DUR as F27A_DUR } from "./videos/fin27-free/FilmA";
import { FilmA as Fin28A, A_DUR as F28A_DUR } from "./videos/fin28-rent/FilmA";
import { Fin28VideoB, B_DUR as F28B_DUR } from "./videos/fin28-rent/VideoB";
import { FilmA as Fin29A, A_DUR as F29A_DUR } from "./videos/fin29-fees/FilmA";
import { Fin29VideoB, B_DUR as F29B_DUR } from "./videos/fin29-fees/VideoB";
import { Thumb1 as F29T1, Thumb2 as F29T2, Thumb3 as F29T3 } from "./videos/fin29-fees/Thumbs";
import { FilmA as Fin30A, A_DUR as F30A_DUR } from "./videos/fin30-match/FilmA";
import { Fin30VideoB, B_DUR as F30B_DUR } from "./videos/fin30-match/VideoB";
import { Thumb1 as F30T1, Thumb2 as F30T2, Thumb3 as F30T3 } from "./videos/fin30-match/Thumbs";
import { FilmA as Fin31A, A_DUR as F31A_DUR } from "./videos/fin31-subscribed/FilmA";
import { PosterCompare, PosterOneDay, PosterMinimum, PosterFree, PosterRent, PosterFees, PosterMatch } from "./videos/film-posters/Posters";
import { DayOneSheet } from "./videos/style-dayone/Sheet";
import { Fin31VideoB, B_DUR as F31B_DUR } from "./videos/fin31-subscribed/VideoB";
import { Thumb1 as F31T1, Thumb2 as F31T2, Thumb3 as F31T3 } from "./videos/fin31-subscribed/Thumbs";
import { Thumb1 as F28T1, Thumb2 as F28T2, Thumb3 as F28T3 } from "./videos/fin28-rent/Thumbs";
import { Fin27VideoB, B_DUR as F27B_DUR } from "./videos/fin27-free/VideoB";
import { DocTest } from "./videos/doc01-money/Test";
import { Doc01Sample, DOC01_DUR } from "./videos/doc01-money/Sample";
import { Doc01Full, DOC01_FULL_DUR } from "./videos/doc01-money/full/Full";
import { Doc02Full, DOC02_FULL_DUR } from "./videos/doc02-squid/Full";
import { KitTest as Doc03KitTest } from "./videos/doc03-ancient/KitTest";
import { Doc03Thumb1, Doc03Thumb2, Doc03Thumb3 } from "./videos/doc03-ancient/Thumbs";
import { Doc03Full, DOC03_FULL_DUR } from "./videos/doc03-ancient/Full";
import { Doc03Short1, DOC03_SHORT1_DUR } from "./videos/doc03-ancient/shorts/Short1";
import { Short01Debt, SHORT01_DUR } from "./videos/short01-debt/Short";
import { Short02Million, SHORT02_DUR } from "./videos/short02-million/Short";
import { Short03Baby, SHORT03_DUR } from "./videos/short03-baby/Short";
import { Short04Sleep, SHORT04_DUR } from "./videos/short04-sleep/Short";
import { Short05Memory, SHORT05_DUR } from "./videos/short05-memory/Short";
import { Short06Ceo, SHORT06_DUR } from "./videos/short06-ceo/Short";
import { Short07Dollar, SHORT07_DUR } from "./videos/short07-dollar/Short";
import { Short08Visa, SHORT08_DUR } from "./videos/short08-visa/Short";
import { Short09Buyback, SHORT09_DUR } from "./videos/short09-buyback/Short";
import { Short10Inflation, SHORT10_DUR } from "./videos/short10-inflation/Short";
import { Short12Market, SHORT12_DUR } from "./videos/short12-market/Short";
import { Doc03Short2, DOC03_SHORT2_DUR } from "./videos/doc03-ancient/shorts/Short2";
import { Doc04Full, DOC04_FULL_DUR } from "./videos/doc04-insurance/Full";
import { Doc04Thumb1, Doc04Thumb2, Doc04Thumb3 } from "./videos/doc04-insurance/Thumbs";
import { Doc05Thumb1, Doc05Thumb2, Doc05Thumb3 } from "./videos/doc05-funeral/Thumbs";
import { Doc05Full, DOC05_FULL_DUR } from "./videos/doc05-funeral/Full";
import { Doc06Thumb1, Doc06Thumb2, Doc06Thumb3 } from "./videos/doc06-divorce/Thumbs";
import { Doc06Full, DOC06_FULL_DUR } from "./videos/doc06-divorce/Full";
import { Doc07Thumb1, Doc07Thumb2, Doc07Thumb3 } from "./videos/doc07-marriage/Thumbs";
import { Doc07Full, DOC07_FULL_DUR } from "./videos/doc07-marriage/Full";
import { Doc08Full, DOC08_FULL_DUR } from "./videos/doc08-billionaire/Full";
import { Doc09Full, DOC09_FULL_DUR } from "./videos/doc09-payments/Full";
import { Doc10Full, DOC10_FULL_DUR } from "./videos/doc10-usca/Full";
import { Doc11Full, DOC11_FULL_DUR } from "./videos/doc11-200years/Full";
import { Doc12Full, DOC12_FULL_DUR } from "./videos/doc12-sun/Full";
import { Doc13Full, DOC13_FULL_DUR } from "./videos/doc13-humans/Full";
import { Doc14Full, DOC14_FULL_DUR } from "./videos/doc14-dollar/Full";
import { Doc15Full, DOC15_FULL_DUR } from "./videos/doc15-extinct/Full";
import { Doc16Full, DOC16_FULL_DUR } from "./videos/doc16-deep/Full";
import { Doc17Full, DOC17_FULL_DUR } from "./videos/doc17-winter/Full";
import { Doc18Thumb1, Doc18Thumb2, Doc18Thumb3 } from "./videos/doc18-apple/Thumbs";
import { Doc19Full, DOC19_DUR } from "./videos/doc19-twenty/Full";
import { Doc18Full, DOC18_FULL_DUR } from "./videos/doc18-apple/Full";
import { Doc16Thumb1, Doc16Thumb2, Doc16Thumb3 } from "./videos/doc16-deep/Thumbs";
import { Doc10Thumb1, Doc10Thumb2, Doc10Thumb3 } from "./videos/doc10-usca/Thumbs";
import { Doc02Thumb1, Doc02Thumb2, Doc02Thumb3 } from "./videos/doc02-squid/Thumbs";
import { Doc02Short1, DOC02_SHORT1_DUR } from "./videos/doc02-squid/short1/Short1";
import { Doc02Short2, DOC02_SHORT2_DUR } from "./videos/doc02-squid/short1/Short2";
import { Doc02Short3, DOC02_SHORT3_DUR } from "./videos/doc02-squid/short1/Short3";
import { Doc02Short4, DOC02_SHORT4_DUR } from "./videos/doc02-squid/short1/Short4";
import { Doc01Short1, DOC01_SHORT1_DUR } from "./videos/doc01-money/short1/Short1";
import { Doc01Short2, DOC01_SHORT2_DUR } from "./videos/doc01-money/short1/Short2";
import { Doc01Short3, DOC01_SHORT3_DUR } from "./videos/doc01-money/short1/Short3";
import { Thumb1 as D01T1, Thumb2 as D01T2, Thumb3 as D01T3 } from "./videos/doc01-money/Thumbs";
import { Thumb1 as F27T1, Thumb2 as F27T2, Thumb3 as F27T3 } from "./videos/fin27-free/Thumbs";
import { Fin26VideoB, B_DUR as F26B_DUR } from "./videos/fin26-minimum/VideoB";
import { Thumb1 as F26T1, Thumb2 as F26T2, Thumb3 as F26T3 } from "./videos/fin26-minimum/Thumbs";
import { FilmA as Fin26A, A_DUR as F26A_DUR } from "./videos/fin26-minimum/FilmA";
import { Thumb1 as F25T1, Thumb2 as F25T2, Thumb3 as F25T3 } from "./videos/fin25-oneday/Thumbs";
import { FilmA as Fin25A, A_DUR as F25A_DUR } from "./videos/fin25-oneday/FilmA";
import { FilmA as Fin24A, A_DUR as F24A_DUR } from "./videos/fin24-compare/FilmA";
import { Thumb1 as F20T1, Thumb2 as F20T2, Thumb3 as F20T3 } from "./videos/fin20-asx/Thumbs";
import { Fin20Video, DURATION as F20_DUR } from "./videos/fin20-asx/Video";
import { Short1 as F19S1, Short2 as F19S2, S1_DUR as F19S1_DUR, S2_DUR as F19S2_DUR } from "./videos/fin19-gold-banks/Shorts";
import { Thumb1 as F17T1, Thumb2 as F17T2, Thumb3 as F17T3 } from "./videos/fin17-us-debt/Thumbs";
import { Fin18Video, DURATION as F18_DUR } from "./videos/fin18-nvidia-senate/Video";
import { Thumb1 as F18T1, Thumb2 as F18T2, Thumb3 as F18T3 } from "./videos/fin18-nvidia-senate/Thumbs";
import { Fin11Video, DURATION as F11_DUR } from "./videos/fin11-ai-bubble/Video";
import { Short1 as F11S1, Short2 as F11S2, S1_DUR as F11S1_DUR, S2_DUR as F11S2_DUR } from "./videos/fin11-ai-bubble/Shorts";
import { Thumb1 as F11T1, Thumb2 as F11T2, Thumb3 as F11T3, ThumbAI3 as F11TA3 } from "./videos/fin11-ai-bubble/Thumbs";
import { Fin10Video, DURATION as F10_DUR } from "./videos/fin10-nvidia-history/Video";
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
  <Composition id="Fin12Athletes" component={Fin12Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F12_DUR * 30)} />
  <Composition id="Fin12Short1" component={F12S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F12S1_DUR * 30)} />
  <Composition id="Fin12Short2" component={F12S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F12S2_DUR * 30)} />
  <Composition id="Fin12Thumb1" component={F12T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin12Thumb2" component={F12T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin12Thumb3" component={F12T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin12Thumb4" component={F12T4} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin13Tariffs" component={Fin13Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F13_DUR * 30)} />
  <Composition id="Fin13Short1" component={F13S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F13S1_DUR * 30)} />
  <Composition id="Fin13Short2" component={F13S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F13S2_DUR * 30)} />
  <Composition id="Fin13Thumb1" component={F13T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin13Thumb2" component={F13T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin13Thumb3" component={F13T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin14Gold" component={Fin14Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F14_DUR * 30)} />
  <Composition id="Fin14Short1" component={F14S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F14S1_DUR * 30)} />
  <Composition id="Fin14Short2" component={F14S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F14S2_DUR * 30)} />
  <Composition id="Fin14Thumb1" component={F14T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin14Thumb2" component={F14T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin14Thumb3" component={F14T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin15Buffett" component={Fin15Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F15_DUR * 30)} />
  <Composition id="Fin15Short1" component={F15S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F15S1_DUR * 30)} />
  <Composition id="Fin15Short2" component={F15S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F15S2_DUR * 30)} />
  <Composition id="Fin15Thumb1" component={F15T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin15Thumb2" component={F15T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin15Thumb3" component={F15T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin16RentVsBuy" component={Fin16Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F16_DUR * 30)} />
  <Composition id="Fin16Short1" component={F16S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F16S1_DUR * 30)} />
  <Composition id="Fin16Short2" component={F16S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F16S2_DUR * 30)} />
  <Composition id="Fin17UsDebt" component={Fin17Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F17_DUR * 30)} />
  <Composition id="Fin17Short1" component={F17S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F17S1_DUR * 30)} />
  <Composition id="Fin21Thumb1" component={F21T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin21Thumb2" component={F21T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin21Thumb3" component={F21T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin21Social" component={Fin21Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F21_DUR * 30)} />
  <Composition id="Fin22Thumb1" component={F22T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin22Thumb2" component={F22T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin22Thumb3" component={F22T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin22Tax" component={Fin22Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F22_DUR * 30)} />
  <Composition id="Fin23Later" component={Fin23Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F23_DUR * 30)} />
  <Composition id="Fin23Thumb1" component={F23T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin23Thumb2" component={F23T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin23Thumb3" component={F23T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="CastSheet" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="FilmFinnSheet" component={FilmFinnSheet} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin23LaterA" component={Fin23A} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F23A_DUR * 30)} />
  <Composition id="Fin24CompareA" component={Fin24A} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F24A_DUR * 30)} />
      <Composition id="Fin24CompareB" component={Fin24VideoB} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F24B_DUR * 30)} />
  <Composition id="Fin24Thumb1" component={F24T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin24Thumb2" component={F24T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin24Thumb3" component={F24T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin25OneDayA" component={Fin25A} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F25A_DUR * 30)} />
      <Composition id="Fin25OneDayB" component={Fin25VideoB} durationInFrames={Math.round(F25B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Fin25Thumb1" component={F25T1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Fin25Thumb2" component={F25T2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Fin25Thumb3" component={F25T3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Fin26MinimumA" component={Fin26A} durationInFrames={F26A_DUR * 30} fps={30} width={1920} height={1080} />
      <Composition id="Fin26MinimumB" component={Fin26VideoB} durationInFrames={Math.ceil(F26B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Fin26Thumb1" component={F26T1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin26Thumb2" component={F26T2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin26Thumb3" component={F26T3} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin27FreeA" component={Fin27A} durationInFrames={F27A_DUR * 30} fps={30} width={1920} height={1080} />
      <Composition id="Fin27FreeB" component={Fin27VideoB} durationInFrames={Math.ceil(F27B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Fin27Thumb1" component={F27T1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin27Thumb2" component={F27T2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin27Thumb3" component={F27T3} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin28RentA" component={Fin28A} durationInFrames={F28A_DUR * 30} fps={30} width={1920} height={1080} />
      <Composition id="Fin29FeesA" component={Fin29A} durationInFrames={F29A_DUR * 30} fps={30} width={1920} height={1080} />
      <Composition id="Fin29FeesB" component={Fin29VideoB} durationInFrames={Math.ceil(F29B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Fin29Thumb1" component={F29T1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin29Thumb2" component={F29T2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin29Thumb3" component={F29T3} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin30MatchA" component={Fin30A} durationInFrames={F30A_DUR * 30} fps={30} width={1920} height={1080} />
      <Composition id="Fin30Thumb1" component={F30T1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin30Thumb2" component={F30T2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin30Thumb3" component={F30T3} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin31Thumb1" component={F31T1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin31Thumb2" component={F31T2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin31Thumb3" component={F31T3} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin31SubsB" component={Fin31VideoB} durationInFrames={Math.ceil(F31B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Doc01Sample" component={Doc01Sample} durationInFrames={DOC01_DUR} fps={30} width={1920} height={1080} />
      <Composition id="Doc01Thumb1" component={D01T1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc01Thumb2" component={D01T2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc01Thumb3" component={D01T3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc01Short3" component={Doc01Short3} durationInFrames={DOC01_SHORT3_DUR} fps={30} width={1080} height={1920} />
      <Composition id="Doc01Short2" component={Doc01Short2} durationInFrames={DOC01_SHORT2_DUR} fps={30} width={1080} height={1920} />
      <Composition id="Doc01Short1" component={Doc01Short1} durationInFrames={DOC01_SHORT1_DUR} fps={30} width={1080} height={1920} />
      <Composition id="Doc04Full" component={Doc04Full} durationInFrames={DOC04_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc05Full" component={Doc05Full} durationInFrames={DOC05_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc04Thumb1" component={Doc04Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc04Thumb2" component={Doc04Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc04Thumb3" component={Doc04Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc05Thumb1" component={Doc05Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc05Thumb2" component={Doc05Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc05Thumb3" component={Doc05Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc06Full" component={Doc06Full} durationInFrames={DOC06_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc06Thumb1" component={Doc06Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc06Thumb2" component={Doc06Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc06Thumb3" component={Doc06Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc07Full" component={Doc07Full} durationInFrames={DOC07_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc08Full" component={Doc08Full} durationInFrames={DOC08_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc09Full" component={Doc09Full} durationInFrames={DOC09_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc10Full" component={Doc10Full} durationInFrames={DOC10_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc11Full" component={Doc11Full} durationInFrames={DOC11_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc12Full" component={Doc12Full} durationInFrames={DOC12_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc13Full" component={Doc13Full} durationInFrames={DOC13_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc14Full" component={Doc14Full} durationInFrames={DOC14_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc15Full" component={Doc15Full} durationInFrames={DOC15_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc16Full" component={Doc16Full} durationInFrames={DOC16_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc17Full" component={Doc17Full} durationInFrames={DOC17_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc19Full" component={Doc19Full} durationInFrames={DOC19_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc18Full" component={Doc18Full} durationInFrames={DOC18_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc18Thumb1" component={Doc18Thumb1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Doc18Thumb2" component={Doc18Thumb2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Doc18Thumb3" component={Doc18Thumb3} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Doc16Thumb1" component={Doc16Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc16Thumb2" component={Doc16Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc16Thumb3" component={Doc16Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc10Thumb1" component={Doc10Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc10Thumb2" component={Doc10Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc10Thumb3" component={Doc10Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc07Thumb1" component={Doc07Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc07Thumb2" component={Doc07Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc07Thumb3" component={Doc07Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc03Short1" component={Doc03Short1} durationInFrames={DOC03_SHORT1_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short01Debt" component={Short01Debt} durationInFrames={SHORT01_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short02Million" component={Short02Million} durationInFrames={SHORT02_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short03Baby" component={Short03Baby} durationInFrames={SHORT03_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short04Sleep" component={Short04Sleep} durationInFrames={SHORT04_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short05Memory" component={Short05Memory} durationInFrames={SHORT05_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short06Ceo" component={Short06Ceo} durationInFrames={SHORT06_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short07Dollar" component={Short07Dollar} durationInFrames={SHORT07_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short08Visa" component={Short08Visa} durationInFrames={SHORT08_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short09Buyback" component={Short09Buyback} durationInFrames={SHORT09_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short10Inflation" component={Short10Inflation} durationInFrames={SHORT10_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Short12Market" component={Short12Market} durationInFrames={SHORT12_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Doc03Short2" component={Doc03Short2} durationInFrames={DOC03_SHORT2_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Doc03Full" component={Doc03Full} durationInFrames={DOC03_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc03KitTest" component={Doc03KitTest} width={1920} height={1080} fps={30} durationInFrames={40} />
      <Composition id="Doc03Thumb1" component={Doc03Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc03Thumb2" component={Doc03Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc03Thumb3" component={Doc03Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc02Thumb1" component={Doc02Thumb1} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc02Thumb2" component={Doc02Thumb2} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc02Thumb3" component={Doc02Thumb3} width={1920} height={1080} fps={30} durationInFrames={1} />
      <Composition id="Doc02Short1" component={Doc02Short1} durationInFrames={DOC02_SHORT1_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Doc02Short2" component={Doc02Short2} durationInFrames={DOC02_SHORT2_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Doc02Short3" component={Doc02Short3} durationInFrames={DOC02_SHORT3_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Doc02Short4" component={Doc02Short4} durationInFrames={DOC02_SHORT4_DUR} fps={30} width={1080} height={1920} defaultProps={{withAudio: true}} />
      <Composition id="Doc02Full" component={Doc02Full} durationInFrames={DOC02_FULL_DUR} fps={30} width={1920} height={1080} defaultProps={{withAudio: true}} />
      <Composition id="Doc01Full" component={Doc01Full} durationInFrames={DOC01_FULL_DUR} fps={30} width={1920} height={1080} />
      <Composition id="DocTest" component={DocTest} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterCompare" component={PosterCompare} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterOneDay" component={PosterOneDay} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterMinimum" component={PosterMinimum} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterFree" component={PosterFree} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterRent" component={PosterRent} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterFees" component={PosterFees} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="PosterMatch" component={PosterMatch} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="DayOneSheet" component={DayOneSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin31SubsA" component={Fin31A} durationInFrames={F31A_DUR * 30} fps={30} width={1920} height={1080} />
      <Composition id="Fin30MatchB" component={Fin30VideoB} durationInFrames={Math.ceil(F30B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Fin28RentB" component={Fin28VideoB} durationInFrames={Math.ceil(F28B_DUR * 30)} fps={30} width={1920} height={1080} />
      <Composition id="Fin28Thumb1" component={F28T1} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin28Thumb2" component={F28T2} durationInFrames={1} fps={30} width={1920} height={1080} />
      <Composition id="Fin28Thumb3" component={F28T3} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="Fin20Thumb1" component={F20T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin20Thumb2" component={F20T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin20Thumb3" component={F20T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin20Asx" component={Fin20Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F20_DUR * 30)} />
  <Composition id="Fin19Short1" component={F19S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F19S1_DUR * 30)} />
  <Composition id="Fin19Short2" component={F19S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F19S2_DUR * 30)} />
  <Composition id="Fin17Short2" component={F17S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F17S2_DUR * 30)} />
  <Composition id="Fin17Thumb1" component={F17T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin17Thumb2" component={F17T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin17Thumb3" component={F17T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin18NvidiaSenate" component={Fin18Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F18_DUR * 30)} />
  <Composition id="Fin18Thumb1" component={F18T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin18Thumb2" component={F18T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin18Thumb3" component={F18T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin11AiBubble" component={Fin11Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F11_DUR * 30)} />
  <Composition id="Fin11Short1" component={F11S1} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F11S1_DUR * 30)} />
  <Composition id="Fin11Short2" component={F11S2} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(F11S2_DUR * 30)} />
  <Composition id="Fin11Thumb1" component={F11T1} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin11Thumb2" component={F11T2} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin11Thumb3" component={F11T3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin11ThumbAI3" component={F11TA3} width={1920} height={1080} fps={30} durationInFrames={1} />
  <Composition id="Fin10Nvidia" component={Fin10Video} width={1920} height={1080} fps={30} durationInFrames={Math.ceil(F10_DUR * 30)} />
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
