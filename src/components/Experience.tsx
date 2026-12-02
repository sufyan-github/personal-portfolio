import React, { useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Building, Link2 } from 'lucide-react';
import { useLanguage } from "@/contexts/LanguageContext";
import translationsFallback from "@/data/translations.json";
import experienceData from '@/data/experience.json';
import { useContent } from "@/lib/contentClient";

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

const Experience: React.FC = () => {
  const { value: translations } = useContent("translations", translationsFallback);
  const fallback = useMemo(() => experienceData as ExperienceItem[], []);
  const { value: experiences } = useContent<ExperienceItem[]>("experience", fallback);
  const { language } = useLanguage();
  const t = translations[language].experience;

  return (
    <section id="experience" className="py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            {t.title}
          </h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <Card
              key={exp.title + exp.company + index}
              className={`mb-4 md:mb-8 hover-lift bg-card/50 backdrop-blur-sm animate-slide-up border transition-all duration-300 ${
                exp.featured ? 'border-primary/40 shadow-lg shadow-primary/5' : 'border-border'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-4 sm:p-6 md:p-8">
                <div className="flex flex-row gap-4 md:gap-6">
                  {/* Company Logo - Professional Card Style */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-lg sm:rounded-xl bg-gradient-to-br from-background to-muted border-2 border-border flex items-center justify-center shadow-md overflow-hidden p-1.5 sm:p-3 hover:border-primary/30 transition-all">
                      {exp.logo ? (
                        <img
                          src={exp.logo}
                          alt={exp.company}
                          className="object-contain w-full h-full"
                        />
                      ) : (
                        <span className="text-base sm:text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                          {exp.company
                            .split(' ')
                            .map(word => word[0])
                            .join('')
                            .slice(0, 2)
                            .toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Content - Improved Layout */}
                  <div className="flex-1 min-w-0">
                    {/* Header Section */}
                    <div className="sm:mb-2 md:mb-4">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-2 md:gap-3 mb-2 md:mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg md:text-2xl font-bold text-foreground mb-1 md:mb-1.5 leading-tight">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 md:mb-2">
                            <Building className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm md:text-lg font-semibold text-primary">
                              {exp.company}
                            </span>
                          </div>
                        </div>
                        
                        <div className="max-sm:hidden flex flex-col gap-2 lg:items-end">
                          <Badge
                            variant="outline"
                            className="w-fit bg-primary/5 text-primary border-primary/20 px-3 py-1"
                          >
                            <Calendar className="h-3.5 w-3.5 mr-1.5" />
                            {exp.period}
                          </Badge>
                        </div>
                      </div>

                      {/* Phones: date, place and link on one compact line */}
                      <div className="sm:hidden flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1 font-medium text-primary">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {exp.location}
                        </span>
                        {exp.website && (
                          <a
                            href={toUrl(exp.website)}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-accent hover:underline"
                          >
                            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {shortUrl(exp.website)}
                          </a>
                        )}
                      </div>

                      {/* Meta Information */}
                      <div className="max-sm:hidden flex flex-col gap-1.5 text-sm">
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

                    {exp.supervisor && (
                      <p className="sm:hidden mt-1 text-xs italic text-muted-foreground">
                        Supervised by: <span className="font-medium">{exp.supervisor}</span>
                      </p>
                    )}

                    {/* Responsibilities: always shown; on phones they use the
                        full card width instead of sitting beside the logo. */}
                    {exp.description?.length > 0 && (
                    <ul className="max-sm:-ml-16 mt-3 sm:mt-0 space-y-2 sm:space-y-2.5 pt-3 border-t border-border">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-2.5 sm:gap-3 group">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-[7px] sm:mt-2 flex-shrink-0 group-hover:scale-125 transition-transform" aria-hidden="true" />
                          <p className="text-[13px] leading-snug sm:text-sm sm:leading-relaxed text-muted-foreground">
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
