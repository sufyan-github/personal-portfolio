// Every on-screen fact, with the site file it comes from.
import shots from "./shots.json";

export const content = {
  // Hero text is what the live site renders (served through useContent("hero")).
  name: "Md. Abu Sufyan",
  roles: ["Junior Software Engineer at Scalius Labs", "AI & ML Instructor · RUET CSE Graduate"],
  chips: ["AI & Machine Learning", "IoT Development", "Data Science"],
  numbers: [
    { value: 100, suffix: "+", label: "learners trained", note: "as a Python, ML & AI trainer" }, // experience.json
    { value: 2, suffix: "", label: "ICCIT 2024 papers", note: "co-authored" }, // publications.json (2 entries)
    { value: 39, suffix: "", label: "certifications", note: "documented on the site" }, // certifications.json (39 entries)
  ],
  tour: [
    { title: "Research & Thesis", shot: "thesis" },
    { title: "Projects", shot: "projects" },
    { title: "Experience", shot: "experience" },
    { title: "Gallery & Events", shot: "gallery" },
  ],
  stack: [
    { mark: "Re", name: "React" },
    { mark: "TS", name: "TypeScript" },
    { mark: "Vi", name: "Vite" },
    { mark: "Tw", name: "Tailwind CSS" },
  ], // package.json
  features: [
    "Content lives in JSON files", // src/data/*.json
    "English + Bangla, one switch", // src/data/translations.json (en, bn)
    "Built-in portfolio chatbot", // src/components/PortfolioChatbot.tsx
  ],
  site: "abusufyan.online", // owner's domain
  links: [
    { label: "LinkedIn", value: "in/md-abu-sufyan" },
    { label: "GitHub", value: "sufyan-github" },
  ], // src/data/contactInfo.json
} as const;

export type ShotKey = keyof typeof shots;
export const shotHeights: Record<string, number> = shots;
