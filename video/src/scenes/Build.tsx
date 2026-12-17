// 21-26s. How it was built: the stack, then three things it does.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Entrance, Eyebrow, SafeArea, SceneShell, WordReveal, headline, useSeconds } from "../components/Motion";
import { content } from "../content";
import { clamp, theme } from "../theme";

export const Build: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const cardsAt = sec(0.6);
  const featuresAt = sec(1.9);

  return (
    <SceneShell duration={duration}>
      <SafeArea>
        <Eyebrow>Under the hood</Eyebrow>
        <div style={{ height: 30 }} />
        <WordReveal text="How I built it" delay={1} highlight="built" style={headline(132)} gap={32} />
        <div style={{ height: 70 }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {content.stack.map((s, i) => {
            const breathe = 1 + Math.sin((frame + i * 14) / 24) * 0.008;
            return (
              <Entrance key={s.name} delay={cardsAt + i * 5} y={60} scaleFrom={0.82} config="bouncy">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 26,
                    padding: "46px 34px",
                    borderRadius: 30,
                    background: `${theme.colors.bgAlt}E6`,
                    border: `1px solid ${theme.colors.border}`,
                    boxShadow: `0 30px 60px -24px ${theme.colors.ink}`,
                    transform: `scale(${breathe})`,
                  }}
                >
                  <div
                    style={{
                      width: 116,
                      height: 116,
                      flexShrink: 0,
                      borderRadius: 24,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: theme.colors.surface,
                      border: `1px solid ${theme.colors.border}`,
                      fontFamily: theme.fonts.mono,
                      fontWeight: 500,
                      fontSize: 42,
                      color: theme.colors.accent,
                    }}
                  >
                    {s.mark}
                  </div>
                  <div
                    style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 48, lineHeight: 1.1, color: theme.colors.text }}
                  >
                    {s.name}
                  </div>
                </div>
              </Entrance>
            );
          })}
        </div>
        <div style={{ height: 84 }} />
        {content.features.map((f, i) => {
          const d = featuresAt + i * 6;
          const line = interpolate(frame, [d, d + sec(0.5)], [0, 1], { easing: theme.ease.out, ...clamp });
          return (
            <Entrance key={f} delay={d} x={-50} y={0} scaleFrom={0.98}>
              <div style={{ display: "flex", alignItems: "center", gap: 28, height: 118 }}>
                <span
                  style={{
                    width: 56,
                    height: 4,
                    borderRadius: 4,
                    background: theme.colors.textDim,
                    transform: `scaleX(${line})`,
                    transformOrigin: "0% 50%",
                  }}
                />
                <span style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 50, color: theme.colors.text }}>
                  {f}
                </span>
              </div>
            </Entrance>
          );
        })}
      </SafeArea>
    </SceneShell>
  );
};
