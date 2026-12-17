// Single source of truth for the reel. Palette and fonts mirror the portfolio
// site (src/index.css + tailwind.config.ts) so the video and the site read as one brand.
import { Easing } from "remotion";

export const theme = {
  colors: {
    bg: "#0A192F", // --background: deep navy
    bgAlt: "#132139", // --card
    surface: "#1A2B47",
    border: "#2D3B53", // --border
    primary: "#22D3EE", // --primary: THE hero colour, max one element per frame
    accent: "#1AA3E6", // second stop of --gradient-primary
    text: "#E4EAF1", // --foreground
    textDim: "#A3B1C2", // --muted-foreground
    glow: "rgba(34, 211, 238, 0.4)",
    ink: "#05090F",
  },
  fonts: {
    display: "Space Grotesk",
    body: "Inter",
    mono: "JetBrains Mono",
  },
  ease: {
    out: Easing.bezier(0.16, 1, 0.3, 1), // entrances
    inOut: Easing.bezier(0.83, 0, 0.17, 1), // big moves
    soft: Easing.bezier(0.45, 0, 0.25, 1), // long scrolls, typing
    in: Easing.bezier(0.7, 0, 0.84, 0), // exits only
  },
  spring: {
    snappy: { damping: 14, stiffness: 160, mass: 0.6 },
    smooth: { damping: 20, stiffness: 90, mass: 1 },
    bouncy: { damping: 11, stiffness: 170, mass: 0.7 },
    count: { damping: 30, stiffness: 60, mass: 1 },
  },
  layout: {
    width: 1080,
    height: 1920,
    side: 80, // horizontal padding
    safeTop: 250, // platform UI covers above this
  },
} as const;

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
