import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp, theme } from "../theme";

type SpringName = keyof typeof theme.spring;

/** Seconds -> frames at the composition fps. */
export const useSeconds = () => {
  const { fps } = useVideoConfig();
  return (s: number) => Math.round(s * fps);
};

/** Spring progress 0..1 starting at `delay` frames. */
export const useSpring = (delay = 0, config: SpringName = "smooth") => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: theme.spring[config] });
};

/** The workhorse entrance: fade + rise + scale together. */
export const Entrance: React.FC<{
  delay?: number;
  y?: number;
  x?: number;
  scaleFrom?: number;
  config?: SpringName;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, y = 40, x = 0, scaleFrom = 0.94, config = "smooth", style, children }) => {
  const p = useSpring(delay, config);
  return (
    <div
      style={{
        opacity: Math.max(0, Math.min(1, p)),
        transform: `translate(${interpolate(p, [0, 1], [x, 0])}px, ${interpolate(p, [0, 1], [y, 0])}px) scale(${interpolate(p, [0, 1], [scaleFrom, 1])})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Word-by-word reveal. `highlight` paints one word in the hero colour. */
export const WordReveal: React.FC<{
  text: string;
  delay?: number;
  per?: number;
  gap?: number;
  highlight?: string;
  style?: React.CSSProperties;
}> = ({ text, delay = 0, per = 3, gap = 24, highlight, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: gap, ...style }}>
      {text.split(" ").map((word, i) => {
        const p = spring({ frame: frame - delay - i * per, fps, config: theme.spring.snappy });
        const hot = highlight !== undefined && word.replace(/[^\w]/g, "") === highlight.replace(/[^\w]/g, "");
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: Math.max(0, Math.min(1, p)),
              transform: `translateY(${interpolate(p, [0, 1], [46, 0])}px) scale(${interpolate(p, [0, 1], [0.92, 1])})`,
              transformOrigin: "0% 100%",
              color: hot ? theme.colors.primary : undefined,
              textShadow: hot ? `0 0 60px ${theme.colors.glow}` : undefined,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

/** Wraps a scene and plays a fast exit (shorter than any entrance) at its end. */
export const SceneShell: React.FC<{ duration: number; exit?: boolean; children: React.ReactNode }> = ({
  duration,
  exit = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const len = sec(1 / 3);
  const t = exit
    ? interpolate(frame, [duration - len, duration - 1], [0, 1], { easing: theme.ease.in, ...clamp })
    : 0;
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - t,
        transform: `translateY(${-56 * t}px) scale(${1 + 0.04 * t})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Column inside the 9:16 safe zone (clear of platform UI top and bottom). */
export const SafeArea: React.FC<{ justify?: React.CSSProperties["justifyContent"]; children: React.ReactNode }> = ({
  justify = "center",
  children,
}) => (
  <div
    style={{
      position: "absolute",
      top: theme.layout.safeTop,
      bottom: theme.layout.safeTop - 10,
      left: theme.layout.side,
      right: theme.layout.side,
      display: "flex",
      flexDirection: "column",
      justifyContent: justify,
    }}
  >
    {children}
  </div>
);

export const Eyebrow: React.FC<{ delay?: number; children: React.ReactNode }> = ({ delay = 0, children }) => (
  <Entrance delay={delay} y={20} scaleFrom={0.98} config="snappy">
    <div
      style={{
        fontFamily: theme.fonts.mono,
        fontWeight: 500,
        fontSize: 28,
        letterSpacing: "0.22em",
        textTransform: "uppercase",
        color: theme.colors.textDim,
        display: "flex",
        alignItems: "center",
        gap: 18,
      }}
    >
      <span style={{ width: 44, height: 3, borderRadius: 3, background: theme.colors.accent }} />
      {children}
    </div>
  </Entrance>
);

export const headline = (size: number): React.CSSProperties => ({
  fontFamily: theme.fonts.display,
  fontWeight: 700,
  fontSize: size,
  lineHeight: 1.04,
  letterSpacing: "-0.03em",
  color: theme.colors.text,
});
