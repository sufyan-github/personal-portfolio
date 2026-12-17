import React from "react";
import { AbsoluteFill, Audio, Sequence, Series, staticFile, useVideoConfig } from "remotion";
import { BgMesh, Grade, Grain, Vignette } from "./components/Layers";
import { Build } from "./scenes/Build";
import { Cta } from "./scenes/Cta";
import { Hook } from "./scenes/Hook";
import { Intro } from "./scenes/Intro";
import { Numbers } from "./scenes/Numbers";
import { Tour } from "./scenes/Tour";
import { cues } from "./sfx";
import { SceneKey, order, scenes } from "./timeline";

const SCENE: Record<SceneKey, React.FC<{ duration: number }>> = {
  hook: Hook,
  intro: Intro,
  numbers: Numbers,
  tour: Tour,
  build: Build,
  cta: Cta,
};

export const Reel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      {/* 1 background mesh */}
      <BgMesh />
      {/* 2-3 assets + graphics/type */}
      <Series>
        {order.map((key) => {
          const Scene = SCENE[key];
          const duration = Math.round(scenes[key] * fps);
          return (
            <Series.Sequence key={key} durationInFrames={duration}>
              <Scene duration={duration} />
            </Series.Sequence>
          );
        })}
      </Series>
      {/* 4 colour grade, 5 grain + vignette */}
      <Grade />
      <Grain />
      <Vignette />
      {cues.map((c, i) => (
        <Sequence key={i} from={Math.max(0, Math.round(c.at * fps))} layout="none">
          <Audio src={staticFile(`sfx/${c.sound}.wav`)} volume={c.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
