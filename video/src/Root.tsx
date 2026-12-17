import React from "react";
import { Composition } from "remotion";
import "./fonts";
import { Reel } from "./Reel";
import { theme } from "./theme";
import { FPS, totalSeconds } from "./timeline";

export const Root: React.FC = () => (
  <Composition
    id="PortfolioReel"
    component={Reel}
    fps={FPS}
    durationInFrames={Math.round(totalSeconds * FPS)}
    width={theme.layout.width}
    height={theme.layout.height}
  />
);
