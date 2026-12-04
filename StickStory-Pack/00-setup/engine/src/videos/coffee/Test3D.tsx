import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { useVideoConfig } from "remotion";
import { CamRig, Lights, TexPlane } from "./three";
export const Test3D: React.FC = () => { const { width, height } = useVideoConfig();
  return <ThreeCanvas width={width} height={height} style={{ background: "#333" }}>
    <CamRig keys={[{ t: 0, p: [0, 0, 4], l: [0, 0, 0], fov: 35 }]} /><Lights />
    <TexPlane w={2} h={1} px={200} k="dbg" draw={(g, W, H) => { g.fillStyle = "#e0483e"; g.fillRect(0, 0, W, H); g.fillStyle = "#fff"; g.font = "900 80px Montserrat"; g.fillText("HELLO", 20, 120); }} />
  </ThreeCanvas>; };
