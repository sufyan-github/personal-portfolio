// 0-3s. The claim, then the site being "written" in a code window.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Entrance, Eyebrow, SafeArea, SceneShell, WordReveal, headline, useSeconds } from "../components/Motion";
import { content } from "../content";
import { clamp, theme } from "../theme";

type Tok = { t: string; c: "plain" | "dim" | "str" };

const CODE: Tok[] = [
  { t: "const ", c: "dim" },
  { t: "portfolio", c: "plain" },
  { t: " = {\n", c: "dim" },
  { t: "  owner", c: "plain" },
  { t: ": ", c: "dim" },
  { t: `"${content.name}"`, c: "str" },
  { t: ",\n", c: "dim" },
  { t: "  stack", c: "plain" },
  { t: ": [", c: "dim" },
  { t: `"${content.stack[0].name}"`, c: "str" },
  { t: ", ", c: "dim" },
  { t: `"${content.stack[1].name}"`, c: "str" },
  { t: "],\n", c: "dim" },
  { t: "  status", c: "plain" },
  { t: ": ", c: "dim" },
  { t: '"live"', c: "str" },
  { t: ",\n", c: "dim" },
  { t: "};", c: "dim" },
];
const TOTAL = CODE.reduce((n, k) => n + k.t.length, 0);
const TONE = { plain: theme.colors.text, dim: theme.colors.textDim, str: theme.colors.accent } as const;
const CODE_SIZE = 38;
const CODE_LINE = 1.65;

export const Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const sec = useSeconds();
  const typed = Math.floor(
    interpolate(frame, [sec(0.55), sec(2.25)], [0, TOTAL], { easing: theme.ease.soft, ...clamp }),
  );
  const cursorOn = typed < TOTAL || Math.floor(frame / sec(0.27)) % 2 === 0;

  let left = typed;
  const visible = CODE.map((tok, i) => {
    const take = Math.max(0, Math.min(tok.t.length, left));
    left -= take;
    return (
      <span key={i} style={{ color: TONE[tok.c] }}>
        {tok.t.slice(0, take)}
      </span>
    );
  });

  return (
    <SceneShell duration={duration}>
      <SafeArea>
        <Eyebrow delay={0}>New build</Eyebrow>
        <div style={{ height: 34 }} />
        <WordReveal text="I built my own" delay={1} style={headline(116)} gap={28} />
        <WordReveal text="portfolio." delay={sec(0.36)} highlight="portfolio" style={headline(168)} />
        <div style={{ height: 84 }} />
        <Entrance delay={sec(0.3)} y={70} scaleFrom={0.92}>
          <div
            style={{
              borderRadius: 30,
              background: `${theme.colors.bgAlt}E6`,
              border: `1px solid ${theme.colors.border}`,
              boxShadow: `0 40px 90px -24px ${theme.colors.ink}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "24px 30px",
                borderBottom: `1px solid ${theme.colors.border}`,
              }}
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ width: 18, height: 18, borderRadius: 18, background: theme.colors.border }} />
              ))}
              <span
                style={{ marginLeft: 16, fontFamily: theme.fonts.mono, fontSize: 26, color: theme.colors.textDim }}
              >
                portfolio.ts
              </span>
            </div>
            <pre
              style={{
                margin: 0,
                padding: "38px 40px",
                boxSizing: "content-box",
                height: CODE_SIZE * CODE_LINE * 5,
                fontFamily: theme.fonts.mono,
                fontSize: CODE_SIZE,
                lineHeight: CODE_LINE,
                whiteSpace: "pre",
              }}
            >
              {visible}
              <span
                style={{
                  display: "inline-block",
                  width: 4,
                  height: CODE_SIZE,
                  marginLeft: 3,
                  verticalAlign: "-6px",
                  background: theme.colors.text,
                  opacity: cursorOn ? 1 : 0,
                }}
              />
            </pre>
          </div>
        </Entrance>
      </SafeArea>
    </SceneShell>
  );
};
