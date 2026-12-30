import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ResumeDownload from "@/components/ResumeDownload";
import ProfileLinks from "@/components/ProfileLinks";
import { useLanguage } from "@/contexts/LanguageContext";
import translationsFallback from "@/data/translations.json";
import heroData from "@/data/hero.json";
import { useContent } from "@/lib/contentClient";
import type { Social } from "@/lib/socials";

type HeroConfig = {
  name: string;
  title: string;
  summary: string;
  chips: { icon: string; text: string }[];
  socials: Social[];
};

const chipPlace = [
  "left-0 bottom-10 sm:bottom-14",
  "left-1/2 -top-1 -translate-x-1/2",
  "right-0 top-[27%] sm:top-[52%]",
];

const Hero: React.FC = () => {
  const { value: translations } = useContent("translations", translationsFallback);
  const { value: cfg } = useContent<HeroConfig>("hero", heroData as HeroConfig);
  const { language } = useLanguage();
  const t = translations[language].hero;

  return (
    <section className="relative overflow-hidden pt-20 pb-14 text-center">
      <div className="container relative z-10 mx-auto px-4 sm:px-6" aria-label="Bismillah ir-Rahman ir-Raheem">
        <span dir="rtl" lang="ar" className="bismillah-text inline-block text-primary">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
        <p className="text-sm text-muted-foreground">In the name of Allah, the Most Gracious, the Most Merciful</p>
      </div>

      <div className="hero-fan relative z-10 mx-auto mt-6 h-[264px] w-full max-w-[350px] sm:h-[318px] sm:max-w-[560px]">
        <div className="hero-card hero-card-photo">
          <img src="/theme/me.webp" alt="Portrait of Md. Abu Sufyan" width={716} height={1055} />
        </div>
        <div className="hero-card hero-card-dark">
          <strong className="text-[42px] font-bold leading-none sm:text-[56px]">87</strong>
          <span className="text-sm leading-snug sm:text-base">days from written proposal to a working smart classroom</span>
        </div>
        {(cfg.chips ?? []).slice(0, 3).map((chip, index) => (
          <span key={chip.text} className={`absolute z-20 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-[13px] font-semibold text-card-foreground shadow-card sm:px-4 sm:py-2 sm:text-sm ${chipPlace[index]}`}>
            {chip.text}
          </span>
        ))}
      </div>

      <div className="hero-hills" aria-hidden="true" />

      <div className="container relative z-10 mx-auto grid justify-items-center gap-4 px-4 pt-32 sm:px-6">
        <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">{t.name}</h1>
        <p className="text-lg font-semibold sm:text-xl">Junior Software Engineer, AI and ML instructor, project lead</p>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{cfg.summary}</p>
        <div className="mt-2 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg">
            <Link to="/projects">{t.cta}<ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
          <ResumeDownload />
        </div>
        {cfg.socials?.length > 0 && <ProfileLinks links={cfg.socials} variant="icon" className="mt-2 justify-center" />}
      </div>
    </section>
  );
};

export default Hero;
