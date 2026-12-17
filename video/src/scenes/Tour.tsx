// 13-21s. Four sections of the real site, scrolling inside the phone.
import React from "react";
import { Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Entrance, Eyebrow, SceneShell, WordReveal, headline, useSeconds } from "../components/Motion";
import { Phone, Shot, phone } from "../components/Phone";
import { content, shotHeights } from "../content";
import { clamp, theme } from "../theme";

const PHONE_TOP = 590;
const SCROLL = 820; // video px each shot travels during its beat

const Screen: React.FC<{ name: string; beat: number }> = ({ name, beat }) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const maxScroll = Math.max(0, (shotHeights[name] ?? 0) * phone.scale - phone.viewHeight);
  const y = interpolate(frame, [sec(0.2), beat], [0, Math.min(SCROLL, maxScroll)], {
    easing: theme.ease.soft,
    ...clamp,
  });
  const slide = interpolate(frame, [0, sec(0.4)], [100, 0], { easing: theme.ease.out, ...clamp });
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        background: theme.colors.bg,
        transform: `translateY(${slide}%)`,
        boxShadow: `0 -30px 60px ${theme.colors.ink}`,
      }}
    >
      <Shot name={name} y={y} />
    </div>
  );
};

const Title: React.FC<{ text: string; beat: number }> = ({ text, beat }) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const out = interpolate(frame, [beat - sec(0.2), beat - 1], [0, 1], { easing: theme.ease.in, ...clamp });
  return (
    <div style={{ opacity: 1 - out, transform: `translateY(${-30 * out}px)` }}>
      <WordReveal text={text} delay={1} style={headline(94)} gap={24} />
    </div>
  );
};

export const Tour: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = useSeconds();
  const beats = content.tour;
  const beat = Math.floor(duration / beats.length);
  const active = Math.min(beats.length - 1, Math.floor(frame / beat));
  const rise = spring({ frame: frame - 2, fps, config: theme.spring.smooth });
  // small bump of the phone on every swap
  const bump = 1 - spring({ frame: frame - active * beat, fps, config: theme.spring.snappy });
  const float = Math.sin(frame / 30) * 5;

  return (
    <SceneShell duration={duration}>
      <div style={{ position: "absolute", top: theme.layout.safeTop, left: theme.layout.side, right: theme.layout.side }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Eyebrow>What's inside</Eyebrow>
          <Entrance delay={4} y={20} scaleFrom={0.98} config="snappy">
            <div
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 28,
                color: theme.colors.textDim,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              0{active + 1} / 0{beats.length}
            </div>
          </Entrance>
        </div>
        <div style={{ height: 30 }} />
        <div style={{ height: 110 }}>
          {beats.map((b, i) => (
            <Sequence key={b.shot} from={i * beat} durationInFrames={beat} layout="none">
              <Title text={b.title} beat={beat} />
            </Sequence>
          ))}
        </div>
        <div style={{ height: 34 }} />
        <div style={{ display: "flex", gap: 16 }}>
          {beats.map((b, i) => {
            const fill = interpolate(frame, [i * beat, (i + 1) * beat], [0, 1], { easing: theme.ease.soft, ...clamp });
            const isActive = i === active;
            const grow = spring({ frame: frame - sec(0.1) - i * 4, fps, config: theme.spring.smooth });
            return (
              <div
                key={b.shot}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 8,
                  background: theme.colors.border,
                  overflow: "hidden",
                  transform: `scaleX(${grow})`,
                  transformOrigin: "0% 50%",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 8,
                    background: isActive ? theme.colors.primary : theme.colors.textDim,
                    boxShadow: isActive ? `0 0 30px ${theme.colors.glow}` : undefined,
                    transform: `scaleX(${fill})`,
                    transformOrigin: "0% 50%",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: PHONE_TOP,
          left: (theme.layout.width - phone.width) / 2,
          opacity: Math.min(1, rise * 1.4),
          transform: `translateY(${interpolate(rise, [0, 1], [420, 0]) + float}px) scale(${interpolate(rise, [0, 1], [0.92, 1]) + bump * 0.018})`,
          transformOrigin: "50% 60%",
        }}
      >
        <Phone>
          {beats.map((b, i) => (
            <Sequence key={b.shot} from={i * beat} layout="none">
              <Screen name={b.shot} beat={beat} />
            </Sequence>
          ))}
        </Phone>
      </div>
    </SceneShell>
  );
};
