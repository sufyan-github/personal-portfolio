// 26-30s. One action: go see it.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Entrance, Eyebrow, SafeArea, SceneShell, WordReveal, headline, useSeconds } from "../components/Motion";
import { content } from "../content";
import { theme } from "../theme";

export const Cta: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const breathe = 1 + Math.sin(frame / 22) * 0.014;

  return (
    <SceneShell duration={duration} exit={false}>
      <SafeArea>
        <Eyebrow>Live now</Eyebrow>
        <div style={{ height: 34 }} />
        <WordReveal text="See it live." delay={1} per={4} style={headline(176)} gap={40} />
        <div style={{ height: 80 }} />
        <Entrance delay={sec(0.6)} y={50} scaleFrom={0.86} config="bouncy" style={{ alignSelf: "flex-start" }}>
          <div
            style={{
              padding: "34px 46px",
              borderRadius: 100,
              border: `3px solid ${theme.colors.primary}`,
              background: `${theme.colors.primary}14`,
              boxShadow: `0 0 60px ${theme.colors.primary}66, 0 0 120px ${theme.colors.primary}33`,
              fontFamily: theme.fonts.mono,
              fontWeight: 500,
              fontSize: 56,
              color: theme.colors.primary,
              transform: `scale(${breathe})`,
            }}
          >
            {content.site}
          </div>
        </Entrance>
        <div style={{ height: 90 }} />
        {content.links.map((l, i) => (
          <Entrance key={l.label} delay={sec(1.2) + i * 5} y={26} scaleFrom={0.98}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 26, height: 76 }}>
              <span
                style={{
                  width: 190,
                  fontFamily: theme.fonts.mono,
                  fontSize: 28,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: theme.colors.textDim,
                }}
              >
                {l.label}
              </span>
              <span style={{ fontFamily: theme.fonts.body, fontWeight: 500, fontSize: 42, color: theme.colors.text }}>
                {l.value}
              </span>
            </div>
          </Entrance>
        ))}
        <div style={{ height: 80 }} />
        <Entrance delay={sec(1.7)} y={20} scaleFrom={0.98}>
          <div style={{ fontFamily: theme.fonts.display, fontWeight: 700, fontSize: 46, color: theme.colors.text }}>
            {content.name}
          </div>
        </Entrance>
      </SafeArea>
    </SceneShell>
  );
};
