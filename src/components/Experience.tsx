import { orgLogo } from "@/lib/orgLogos";
import React, { useMemo, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer';
import { Calendar, MapPin, Building, Link2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";
import translationsFallback from "@/data/translations.json";
import experienceData from '@/data/experience.json';
import { useContent } from "@/lib/contentClient";
import { cn } from '@/lib/utils';

type ExperienceItem = {
  title: string;
  company: string;
  location: string;
  period: string;
  website?: string;
  supervisor?: string;
  description: string[];
  featured?: boolean;
  logo?: string; // optional logo file name, e.g., "google.png"
};

const toUrl = (site?: string) => {
  if (!site) return undefined;
  if (site.startsWith('http://') || site.startsWith('https://')) return site;
  return `https://${site}`;
};

const shortUrl = (site: string) => site.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '');

const initials = (company: string) =>
  company
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

/** Square company logo, or the company's initials when there is no logo. */
const CompanyLogo = ({ exp, className, textClass }: { exp: ExperienceItem; className?: string; textClass?: string }) => (
  <div
    className={cn(
      'flex-shrink-0 rounded-lg bg-white p-1 border border-border flex items-center justify-center overflow-hidden',
      className,
    )}
  >
    {orgLogo(exp.company, exp.logo) ? (
      <img src={orgLogo(exp.company, exp.logo)} alt="" className="object-contain w-full h-full" loading="lazy" />
    ) : (
      <span className={cn('font-bold text-[#2f6a1c]', textClass)}>
        {initials(exp.company)}
      </span>
    )}
  </div>
);

/** "November 2025 – June 2026" → "Nov 2025 – Jun 2026", so it fits a phone row. */
const shortPeriod = (period: string) =>
  period.replace(/\b(January|February|March|April|June|July|August|September|October|November|December)\b/g, (m) => m.slice(0, 3));

const highlightLabel = (n: number) => `${n} highlight${n === 1 ? '' : 's'}`;

const Experience: React.FC = () => {
  const { value: translations } = useContent("translations", translationsFallback);
  const fallback = useMemo(() => experienceData as ExperienceItem[], []);
  const { value: experiences } = useContent<ExperienceItem[]>("experience", fallback);
  const { language } = useLanguage();
  const t = translations[language].experience;

  // Phones: compact rows that open the full role in a bottom sheet.
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const current = experiences[selected];
  const openRole = (i: number) => {
    setSelected(i);
    setSheetOpen(true);
  };

  return (
    <section id="experience" className="py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            {t.title}
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Phones: every role is one compact row of the same height. */}
        <ul className="sm:hidden space-y-2.5">
          {experiences.map((exp, index) => (
            <li key={exp.title + exp.company + index}>
              <button
                type="button"
                onClick={() => openRole(index)}
                aria-haspopup="dialog"
                className={cn(
                  'w-full h-[92px] flex items-center gap-3 rounded-xl border bg-card/60 backdrop-blur-sm px-3 text-left transition-colors active:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  exp.featured ? 'border-primary/40' : 'border-border',
                )}
              >
                <CompanyLogo exp={exp} className="w-12 h-12 p-1.5" textClass="text-base" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-semibold leading-tight text-foreground line-clamp-2">
                    {exp.title}
                  </span>
                  <span className="mt-0.5 block truncate text-xs font-medium text-primary">{exp.company}</span>
                  <span className="mt-1 flex items-center gap-1.5 whitespace-nowrap text-[11px] text-muted-foreground">
                    <Calendar className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{shortPeriod(exp.period)}</span>
                    {exp.description?.length > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0">{highlightLabel(exp.description.length)}</span>
                      </>
                    )}
                  </span>
                </span>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>

        {current && (
          <Drawer open={sheetOpen} onOpenChange={setSheetOpen} shouldScaleBackground={false}>
            <DrawerContent className="sm:hidden max-h-[88dvh] bg-card">
              <DrawerHeader className="flex items-start gap-3 text-left px-4 pt-4 pb-3">
                <CompanyLogo exp={current} className="w-14 h-14 p-2" textClass="text-lg" />
                <div className="min-w-0">
                  <DrawerTitle className="text-lg leading-snug">{current.title}</DrawerTitle>
                  <DrawerDescription className="mt-1 font-medium text-primary">{current.company}</DrawerDescription>
                </div>
              </DrawerHeader>

              <div className="overflow-y-auto overscroll-contain px-4 pb-4">
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 font-medium text-primary">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {current.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {current.location}
                  </span>
                  {current.website && (
                    <a
                      href={toUrl(current.website)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-accent hover:underline"
                    >
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      {shortUrl(current.website)}
                    </a>
                  )}
                </div>

                {current.supervisor && (
                  <p className="mt-3 text-sm italic text-muted-foreground">
                    Supervised by: <span className="font-medium">{current.supervisor}</span>
                  </p>
                )}

                {current.description?.length > 0 && (
                  <ul className="mt-4 space-y-3 border-t border-border pt-4">
                    {current.description.map((desc, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
                        <p className="text-sm leading-relaxed text-muted-foreground">{desc}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {experiences.length > 1 && (
                <DrawerFooter className="flex-row items-center justify-between gap-2 border-t border-border pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
                  <button
                    type="button"
                    onClick={() => setSelected((i) => Math.max(0, i - 1))}
                    disabled={selected === 0}
                    className="inline-flex h-11 items-center gap-1 rounded-full px-3 text-sm font-medium text-foreground disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>
                  <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
                    {selected + 1} of {experiences.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected((i) => Math.min(experiences.length - 1, i + 1))}
                    disabled={selected === experiences.length - 1}
                    className="inline-flex h-11 items-center gap-1 rounded-full px-3 text-sm font-medium text-foreground disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </DrawerFooter>
              )}
            </DrawerContent>
          </Drawer>
        )}

        {/* Tablets and desktop: the full cards. */}
        <div className="hidden sm:block max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <Card
              key={exp.title + exp.company + index}
              className={`mb-8 hover-lift bg-card/50 backdrop-blur-sm animate-slide-up border transition-all duration-300 ${
                exp.featured ? 'border-primary/40 shadow-lg' : 'border-border'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-row gap-6">
                  <CompanyLogo
                    exp={exp}
                    className="w-24 h-24 md:w-28 md:h-28 rounded-xl border shadow-md p-3 hover:border-primary/30 transition-all"
                    textClass="text-3xl"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="mb-4">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-3">
                        <div className="flex-1">
                          <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1.5 leading-tight">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 mb-2">
                            <Building className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-base md:text-lg font-semibold text-primary">
                              {exp.company}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 lg:items-end">
                          <Badge
                            variant="outline"
                            className="w-fit bg-primary/5 text-primary border-primary/20 px-3 py-1"
                          >
                            <Calendar className="h-3.5 w-3.5 mr-1.5" />
                            {exp.period}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 text-sm">
                        <div className="flex items-start gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          <span className="leading-relaxed">{exp.location}</span>
                        </div>
                        {exp.website && (
                          <div className="text-accent">
                            <a
                              href={toUrl(exp.website)}
                              target="_blank"
                              rel="noreferrer"
                              className="hover:underline inline-flex items-center gap-1"
                            >
                              🔗 {exp.website}
                            </a>
                          </div>
                        )}
                        {exp.supervisor && (
                          <div className="text-muted-foreground italic">
                            Supervised by: <span className="font-medium">{exp.supervisor}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {exp.description?.length > 0 && (
                      <ul className="space-y-2.5 pt-3 border-t border-border">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-3 group">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true" />
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {desc}
                            </p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
