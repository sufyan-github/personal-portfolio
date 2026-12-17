import React from "react";
import { Img, staticFile } from "remotion";
import { theme } from "../theme";

const WIDTH = 640;
const BEZEL = 14;
const SHOT_CSS_WIDTH = 390; // viewport the screenshots were captured at
const SHOT_CSS_HEIGHT = 844;
const STATUS_BAR = 74; // strip that holds the camera island, so site content starts below it

export const phone = {
  width: WIDTH,
  screenWidth: WIDTH - BEZEL * 2,
  screenHeight: Math.round(((WIDTH - BEZEL * 2) * SHOT_CSS_HEIGHT) / SHOT_CSS_WIDTH),
  height: Math.round(((WIDTH - BEZEL * 2) * SHOT_CSS_HEIGHT) / SHOT_CSS_WIDTH) + BEZEL * 2,
  /** height left for site content under the status bar */
  viewHeight: Math.round(((WIDTH - BEZEL * 2) * SHOT_CSS_HEIGHT) / SHOT_CSS_WIDTH) - STATUS_BAR,
  /** video px per css px of a screenshot */
  scale: (WIDTH - BEZEL * 2) / SHOT_CSS_WIDTH,
} as const;

export const Phone: React.FC<{ glow?: boolean; children: React.ReactNode }> = ({ glow = false, children }) => (
  <div
    style={{
      width: phone.width,
      height: phone.height,
      padding: BEZEL,
      boxSizing: "border-box",
      borderRadius: 88,
      background: theme.colors.ink,
      border: `2px solid ${theme.colors.border}`,
      boxShadow: glow
        ? `0 0 70px ${theme.colors.primary}55, 0 0 150px ${theme.colors.primary}2B, 0 50px 90px -20px ${theme.colors.ink}`
        : `0 50px 110px -20px ${theme.colors.ink}, 0 0 0 1px ${theme.colors.ink}`,
    }}
  >
    <div
      style={{
        position: "relative",
        width: phone.screenWidth,
        height: phone.screenHeight,
        borderRadius: 74,
        overflow: "hidden",
        background: theme.colors.bg,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: STATUS_BAR,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 54px 0",
          boxSizing: "border-box",
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: 26,
          color: theme.colors.text,
        }}
      >
        <span>9:41</span>
        {/* battery */}
        <span
          style={{
            width: 46,
            height: 22,
            borderRadius: 7,
            border: `2px solid ${theme.colors.textDim}`,
            padding: 2,
            boxSizing: "border-box",
          }}
        >
          <span style={{ display: "block", width: "78%", height: "100%", borderRadius: 3, background: theme.colors.text }} />
        </span>
      </div>
      <div style={{ position: "absolute", top: STATUS_BAR, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        {children}
      </div>
      {/* camera island */}
      <div
        style={{
          position: "absolute",
          top: 18,
          left: "50%",
          width: 168,
          height: 44,
          marginLeft: -84,
          borderRadius: 44,
          background: theme.colors.ink,
        }}
      />
      {/* glass sheen */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(125deg, ${theme.colors.text}12 0%, transparent 24%)`,
          pointerEvents: "none",
        }}
      />
    </div>
  </div>
);

/** A site screenshot laid into the phone screen at full width. */
export const Shot: React.FC<{ name: string; y?: number; scale?: number }> = ({ name, y = 0, scale = 1 }) => (
  <Img
    src={staticFile(`shots/${name}.jpg`)}
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      display: "block",
      transform: `translateY(${-y}px) scale(${scale})`,
      transformOrigin: "50% 0%",
    }}
  />
);
