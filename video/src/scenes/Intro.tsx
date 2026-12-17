// 3-8s. Who it is, with the real hero section inside a phone.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Entrance, Eyebrow, SceneShell, WordReveal, headline, useSeconds, useSpring } from "../components/Motion";
import { Phone, Shot, phone } from "../components/Phone";
import { content } from "../content";
import { clamp, theme } from "../theme";

const PHONE_TOP = 800;

export const Intro: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const rise = useSpring(sec(0.2), "smooth");
  const float = Math.sin(frame / 30) * 6;
  const kenBurns = interpolate(frame, [0, duration], [1, 1.05], { easing: theme.ease.soft, ...clamp });

  return (
    <SceneShell duration={duration}>
      <div style={{ position: "absolute", top: theme.layout.safeTop, left: theme.layout.side, right: theme.layout.side }}>
        <Eyebrow>The portfolio of</Eyebrow>
        <div style={{ height: 26 }} />
        <WordReveal text={content.name} delay={2} per={4} style={headline(118)} gap={30} />
        <div style={{ height: 30 }} />
        {content.roles.map((role, i) => (
          <Entrance key={role} delay={sec(0.5) + i * 5} y={24} scaleFrom={0.98}>
            <div
              style={{
                fontFamily: theme.fonts.body,
                fontWeight: 500,
                fontSize: 38,
                lineHeight: 1.4,
                color: theme.colors.textDim,
              }}
            >
              {role}
            </div>
          </Entrance>
        ))}
        <div style={{ height: 40 }} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          {content.chips.map((chip, i) => (
            <Entrance key={chip} delay={sec(1.1) + i * 5} y={30} scaleFrom={0.8} config="bouncy">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "16px 28px",
                  borderRadius: 60,
                  border: `1px solid ${theme.colors.border}`,
                  background: `${theme.colors.bgAlt}CC`,
                  fontFamily: theme.fonts.body,
                  fontWeight: 500,
                  fontSize: 30,
                  color: theme.colors.text,
                }}
              >
                <span style={{ width: 12, height: 12, borderRadius: 12, background: theme.colors.accent }} />
                {chip}
              </div>
            </Entrance>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: PHONE_TOP,
          left: (theme.layout.width - phone.width) / 2,
          opacity: Math.min(1, rise * 1.4),
          transform: `translateY(${interpolate(rise, [0, 1], [560, 0]) + float}px) rotate(${interpolate(rise, [0, 1], [7, 0])}deg) scale(${interpolate(rise, [0, 1], [0.9, 1])})`,
          transformOrigin: "50% 100%",
        }}
      >
        <Phone glow>
          <Shot name="hero" scale={kenBurns} />
        </Phone>
      </div>
    </SceneShell>
  );
};
