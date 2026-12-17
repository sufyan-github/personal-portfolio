// 8-13s. Three counters, one moving marker.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Entrance, Eyebrow, SafeArea, SceneShell, useSeconds } from "../components/Motion";
import { content } from "../content";
import { clamp, theme } from "../theme";

const ROW = 400;
const NUMBER = 230;
const STEP = 1.1; // seconds between rows landing

export const Numbers: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useSeconds();
  const first = sec(0.2);
  const delays = content.numbers.map((_, i) => first + sec(STEP) * i);

  // the marker hops down one row each time a number lands
  const hop = delays
    .slice(1)
    .reduce((y, d) => y + spring({ frame: frame - d, fps, config: theme.spring.snappy }) * ROW, 0);
  const markerIn = spring({ frame: frame - first, fps, config: theme.spring.bouncy });

  return (
    <SceneShell duration={duration}>
      <SafeArea>
        <Eyebrow>In numbers</Eyebrow>
        <div style={{ height: 50 }} />
        <div style={{ position: "relative", height: ROW * content.numbers.length }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 18,
              width: 10,
              height: NUMBER - 50,
              borderRadius: 10,
              background: theme.colors.primary,
              boxShadow: `0 0 50px ${theme.colors.glow}`,
              transform: `translateY(${hop}px) scaleY(${markerIn})`,
            }}
          />
          {content.numbers.map((n, i) => {
            const count = spring({ frame: frame - delays[i], fps, config: theme.spring.count });
            const value = Math.round(interpolate(count, [0, 1], [0, n.value], clamp));
            const rule = interpolate(frame, [delays[i] + sec(0.2), delays[i] + sec(0.9)], [0, 1], {
              easing: theme.ease.out,
              ...clamp,
            });
            return (
              <div key={n.label} style={{ position: "absolute", top: ROW * i, left: 50, right: 0, height: ROW }}>
                <Entrance delay={delays[i]} y={60} scaleFrom={0.9}>
                  <div
                    style={{
                      fontFamily: theme.fonts.display,
                      fontWeight: 700,
                      fontSize: NUMBER,
                      lineHeight: 0.92,
                      letterSpacing: "-0.04em",
                      color: theme.colors.text,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {value}
                    {n.suffix}
                  </div>
                </Entrance>
                <Entrance delay={delays[i] + 5} y={24} scaleFrom={0.98}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 14 }}>
                    <span
                      style={{ fontFamily: theme.fonts.display, fontWeight: 500, fontSize: 50, color: theme.colors.text }}
                    >
                      {n.label}
                    </span>
                    <span style={{ fontFamily: theme.fonts.body, fontSize: 30, color: theme.colors.textDim }}>
                      {n.note}
                    </span>
                  </div>
                </Entrance>
                {i < content.numbers.length - 1 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: 44,
                      height: 2,
                      background: theme.colors.border,
                      transform: `scaleX(${rule})`,
                      transformOrigin: "0% 50%",
                    }}
                  />
                ) : null}
              </div>
            );
          })}
        </div>
      </SafeArea>
    </SceneShell>
  );
};
