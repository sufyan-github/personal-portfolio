import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Pause, Play } from "lucide-react";
import { TypeAnimation } from "react-type-animation";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import ResumeDownload from "@/components/ResumeDownload";
import ProfileLinks from "@/components/ProfileLinks";
import { useLanguage } from "@/contexts/LanguageContext";
import translationsFallback from "@/data/translations.json";
import heroData from "@/data/hero.json";
import { useContent } from "@/lib/contentClient";
import type { Social } from "@/lib/socials";

type Scene = { role: string; caption: string; image: string; position?: string };
type HeroConfig = { name: string; title: string; summary: string; socials: Social[]; scenes?: Scene[] };

const SCENE_MS = 5500;

/** Each role is typed out while the background shows a real moment from that work. */
const Hero: React.FC = () => {
  const { value: translations } = useContent("translations", translationsFallback);
  const { value: cfg } = useContent<HeroConfig>("hero", heroData as HeroConfig);
  const { language } = useLanguage();
  const t = translations[language].hero;
  const scenes = cfg.scenes?.length ? cfg.scenes : (heroData.scenes as Scene[]);

  const reduced = useReducedMotion();
  const [at, setAt] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [held, setHeld] = useState(false);
  const running = !stopped && !held && !reduced;
  const scene = scenes[at] ?? scenes[0];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setAt((index) => (index + 1) % scenes.length), SCENE_MS);
    return () => window.clearTimeout(timer);
  }, [running, at, scenes.length]);

  return (
    <section className="flex flex-col pt-16 lg:h-[100svh] lg:max-h-[900px] lg:min-h-[620px]">
      <div className="container mx-auto flex max-w-6xl flex-col items-center gap-x-6 px-4 pb-3 pt-1 sm:px-6 md:flex-row" aria-label="Bismillah ir-Rahman ir-Raheem">
        <p className="hidden flex-1 text-sm text-muted-foreground md:block">In the name of Allah, the Most Gracious, the Most Merciful</p>
        <span dir="rtl" lang="ar" className="bismillah-text text-primary">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</span>
        <p lang="bn" className="flex-1 text-sm text-muted-foreground md:text-right">পরম করুণাময় অসীম দয়ালু আল্লাহর নামে</p>
      </div>

      <div className="dark relative isolate flex flex-1 items-center overflow-hidden bg-[hsl(var(--band))] text-foreground">
        {scenes.map((item, index) => (
          <img
            key={item.image}
            src={item.image}
            alt=""
            loading={index === 0 ? "eager" : "lazy"}
            style={{ objectPosition: item.position }}
            className={`hero-scene ${index === at ? "is-on" : ""}`}
          />
        ))}
        <div className="hero-shade" aria-hidden="true" />

        <div className="container mx-auto grid max-w-6xl gap-x-12 gap-y-6 px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-center">
          <div className="grid gap-3 lg:gap-4">
            <div className="flex items-center gap-4">
              <img src="/theme/me.webp" alt="" width={716} height={1055} className="hero-portrait h-24 w-20 shrink-0 rounded-2xl object-cover object-top pt-1 lg:hidden" />
              <div>
                <p className="text-base font-semibold sm:text-lg">{t.greeting}</p>
                <h1 className="text-[clamp(1.9rem,8.2vw,2.6rem)] font-bold leading-[1.05] sm:text-5xl lg:text-6xl">{t.name}</h1>
              </div>
            </div>
            <p className="sr-only">{scenes.map((item) => item.role).join(", ")}</p>
            <p className="min-h-[1.3em] text-[clamp(1.35rem,6vw,1.7rem)] font-bold leading-tight text-primary lg:text-4xl" aria-hidden="true">
              {reduced ? scene.role : <TypeAnimation key={scene.role} sequence={[scene.role]} speed={55} wrapper="span" />}
            </p>
            <p className="max-w-xl text-base leading-relaxed text-foreground/90 sm:text-lg">{cfg.summary}</p>
            <div className="grid gap-3 pt-1 sm:flex sm:flex-wrap">
              <Button asChild size="lg">
                <Link to="/#work">{t.cta}<ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <ResumeDownload />
            </div>
            {cfg.socials?.length > 0 && <ProfileLinks links={cfg.socials} variant="icon" />}
          </div>

          <div onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
            <div className="hero-portrait hidden overflow-hidden rounded-[2rem] lg:block">
              <img src="/theme/me.webp" alt={`Portrait of ${t.name}`} width={716} height={1055} className="mx-auto h-[min(42svh,330px)] w-full object-cover object-top pt-4" />
            </div>
            <div className="mt-3 flex items-center gap-2" role="group" aria-label="Choose a role">
              {scenes.map((item, index) => (
                <button
                  key={item.role}
                  type="button"
                  aria-label={item.role}
                  aria-pressed={index === at}
                  onClick={() => setAt(index)}
                  onMouseEnter={() => setAt(index)}
                  className={`relative h-12 min-w-0 flex-1 overflow-hidden rounded-xl ring-2 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white ${index === at ? "ring-primary" : "opacity-70 ring-white/30 hover:opacity-100"}`}
                >
                  <img src={item.image} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
              {!reduced && (
                <button type="button" onClick={() => setStopped((value) => !value)} aria-label={stopped ? "Play background" : "Pause background"} className="grid h-11 w-9 shrink-0 place-items-center rounded-xl hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white">
                  {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                </button>
              )}
            </div>
            <p className="mt-2 w-fit rounded-lg bg-black/60 px-2.5 py-1 text-sm text-white">{scene.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
