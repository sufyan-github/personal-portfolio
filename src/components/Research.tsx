import { PhoneClamp, PhoneFold } from "@/components/ui/phone-fold";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, Users, Calendar, FlaskConical } from "lucide-react";
import { SiGooglescholar } from "react-icons/si";
import ProfileLinks from "@/components/ProfileLinks";
import { ACADEMIC_TYPES, type Social } from "@/lib/socials";
import heroFallback from "@/data/hero.json";

// =====================================================
// JSON‑DRIVEN RESEARCH SECTION
// Make sure tsconfig.json has:
//   "resolveJsonModule": true,
//   "esModuleInterop": true
// Create these files and adjust paths as you like:
//   - src/data/publications.json
//   - src/data/research_interests.json
//   - src/data/ra_profile.json
// =====================================================

import publicationsFallback from "@/data/publications.json";
import researchInterestsFallback from "@/data/research_interests.json";
import raInfoFallback from "@/data/ra_profile.json";
import { useContent } from "@/lib/contentClient";

// ===== Types that mirror the JSON shape =====
export type Publication = {
  title: string;
  conference: string;
  location?: string;
  year: string;
  type: string;
  authors?: string[];
  description: string;
  problem?: string;
  methodology?: string;
  impact?: string;
  keywords?: string[];
  paperUrl?: string;
  scholarUrl?: string;
  conferenceUrl?: string;
};

export type RAProfile = {
  positionTitle: string; // e.g., "Research Assistant"
  groupName?: string;    // e.g., "Machine Learning Research Group"
  deptLine?: string;     // e.g., "Department of CSE, RUET, Rajshahi-6204, Bangladesh"
  supervisorName?: string;
  profileUrl?: string;   // optional CTA link
  ctaText?: string;      // optional button label (defaults to "View Research Profile")
  labName?: string;      // research lab the owner belongs to
  labRole?: string;
  labHead?: string;
  labUrl?: string;
};

const Research: React.FC = () => {
  const { value: publications } = useContent<Publication[]>("publications", publicationsFallback as Publication[]);
  const { value: researchInterests } = useContent<string[]>("research_interests", researchInterestsFallback as string[]);
  const { value: raInfo } = useContent<RAProfile>("ra_profile", raInfoFallback as RAProfile);
  const pubs = publications;
  const interests = researchInterests;
  const ra = raInfo;
  const { value: hero } = useContent<{ socials?: Social[] }>("hero", heroFallback as { socials?: Social[] });
  const researchProfiles = (hero.socials ?? []).filter((link) => ACADEMIC_TYPES.includes(link.type));

  return (
    <section id="research" className="py-12 md:py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">Research & Publications</h2>
          <p className="text-base md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Contributing to AI research with focus on social impact and healthcare applications
          </p>
          {researchProfiles.length > 0 && (
            <ProfileLinks links={researchProfiles} variant="labeled" className="justify-center mt-6" />
          )}
        </div>

        {/* Publications */}
        <div className="space-y-5 md:space-y-8">
          {pubs.map((paper, index) => (
            <Card
              key={paper.title + index}
              className="hover-lift glow-border bg-card/50 backdrop-blur-sm border-primary shadow-glow animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="p-4 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg sm:text-xl mb-2 leading-snug sm:leading-relaxed">{paper.title}</CardTitle>
                    {paper.authors && paper.authors.length > 0 && (
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {paper.authors.map((author, i) => (
                          <React.Fragment key={author + i}>
                            {i > 0 && ", "}
                            {/Abu Sufyan/i.test(author) ? (
                              <strong className="font-semibold text-foreground">{author}</strong>
                            ) : (
                              author
                            )}
                          </React.Fragment>
                        ))}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-2 sm:mb-4">
                      <Badge className="bg-gradient-accent text-accent-foreground">
                        <FileText className="h-4 w-4 mr-1" />
                        {paper.type}
                      </Badge>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Users className="h-4 w-4 mr-1" />
                        {paper.conference}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {paper.year}
                      </div>
                    </div>
                    {paper.location && (
                      <p className="text-sm text-accent mb-4">{paper.location}</p>
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
                {(paper.problem || paper.methodology || paper.impact) ? (
                  <div className="mb-4 sm:mb-6">
                  <PhoneFold className="grid md:grid-cols-3 gap-3 md:gap-4" more="Problem, method and impact" less="Hide summary">
                    {paper.problem && (
                      <div className="p-4 rounded-lg bg-card/60 border border-border">
                        <div className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">Problem</div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{paper.problem}</p>
                      </div>
                    )}
                    {paper.methodology && (
                      <div className="p-4 rounded-lg bg-card/60 border border-border">
                        <div className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">Methodology</div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{paper.methodology}</p>
                      </div>
                    )}
                    {paper.impact && (
                      <div className="p-4 rounded-lg bg-card/60 border border-border">
                        <div className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">Impact</div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{paper.impact}</p>
                      </div>
                    )}
                  </PhoneFold>
                  </div>
                ) : (
                  <div className="mb-4 sm:mb-6">
                    <PhoneClamp text={paper.description} className="text-muted-foreground leading-relaxed" />
                  </div>
                )}

                {paper.keywords && paper.keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                    {paper.keywords.map((keyword, keyIndex) => (
                      <Badge
                        key={keyword + keyIndex}
                        variant="secondary"
                        className="hover-lift animate-scale-in"
                        style={{ animationDelay: `${(index * 3 + keyIndex) * 0.05}s` }}
                      >
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {paper.paperUrl && paper.paperUrl !== "" && (
                    <Button asChild variant="outline" size="sm" className="glow-border hover-lift">
                      <a href={paper.paperUrl} target="_blank" rel="noreferrer">
                        <FileText className="h-4 w-4 mr-2" /> View Paper
                      </a>
                    </Button>
                  )}
                  {paper.scholarUrl && (
                    <Button asChild variant="outline" size="sm" className="glow-border hover-lift">
                      <a href={paper.scholarUrl} target="_blank" rel="noreferrer">
                        <SiGooglescholar className="h-4 w-4 mr-2" aria-hidden="true" /> Google Scholar
                      </a>
                    </Button>
                  )}
                  {!paper.paperUrl && !paper.scholarUrl && (
                    <p className="text-sm text-muted-foreground">Paper link coming soon.</p>
                  )}
                  {paper.conferenceUrl && paper.conferenceUrl !== "" && (
                    <Button asChild variant="outline" size="sm" className="glow-border hover-lift">
                      <a href={paper.conferenceUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" /> Conference
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Research Interests - Moved Below Publications */}
        <Card className="mt-12 mb-12 hover-lift glow-border bg-card/50 backdrop-blur-sm animate-slide-up">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Research Interests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap justify-center gap-3">
              {interests.map((interest, index) => (
                <Badge
                  key={interest + index}
                  className="bg-gradient-primary text-primary-foreground px-4 py-2 text-sm hover-lift animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {interest}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className={ra.labName ? "grid gap-6 md:grid-cols-2" : ""}>
        {/* Research Assistant Info */}
        <Card className="hover-lift glow-border bg-card/50 backdrop-blur-sm animate-slide-up">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">{ra.positionTitle}</h3>
            {ra.groupName && (
              <p className="text-lg text-muted-foreground mb-4">{ra.groupName}</p>
            )}
            {ra.deptLine && (
              <p className="text-muted-foreground mb-4">{ra.deptLine}</p>
            )}
            {ra.supervisorName && (
              <p className="text-sm text-accent">Supervised by: {ra.supervisorName}</p>
            )}
            {ra.profileUrl && (
              <div className="mt-6">
                <Button asChild className="bg-gradient-primary hover:shadow-glow">
                  <a href={ra.profileUrl} target="_blank" rel="noreferrer">
                    {ra.ctaText ?? "View Research Profile"}
                  </a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Research lab */}
        {ra.labName && (
          <Card className="hover-lift glow-border bg-card/50 backdrop-blur-sm animate-slide-up">
            <CardContent className="p-8 text-center">
              <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <FlaskConical className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">Research lab</p>
              <h3 className="text-2xl font-bold mb-4">{ra.labName}</h3>
              <p className="text-muted-foreground mb-4">
                {[ra.labRole, "Department of CSE, RUET"].filter(Boolean).join(" · ")}
              </p>
              {ra.labHead && <p className="text-sm text-accent">Lab head: {ra.labHead}</p>}
              {ra.labUrl && (
                <div className="mt-6">
                  <Button asChild variant="outline" className="glow-border">
                    <a href={ra.labUrl} target="_blank" rel="noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" aria-hidden="true" /> Lab page
                    </a>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}
        </div>
      </div>
    </section>
  );
};

export default Research;
