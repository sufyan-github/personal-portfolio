import { orgInitials, orgLogo } from "@/lib/orgLogos";
import { PhoneClamp } from "@/components/ui/phone-fold";
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Award } from "lucide-react";
import membershipFallback from "@/data/memberships.json";
import { useContent } from "@/lib/contentClient";

const Memberships: React.FC = () => {
  const { value: membershipData } = useContent<typeof membershipFallback>("memberships", membershipFallback);
  return (
    <section id="memberships" className="py-12 md:py-20 bg-gradient-to-b from-background via-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16 space-y-4">
          <div className="inline-block">
            <Badge variant="outline" className="mb-4 px-4 py-2 text-sm">
              <Users className="h-4 w-4 mr-2" />
              Professional Network
            </Badge>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold gradient-text font-display">
            {membershipData.title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {membershipData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {membershipData.memberships.map((membership, index) => (
            <Card
              key={index}
              className="group transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm hover:-translate-y-1"
            >
              <CardHeader className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden bg-white p-1 border border-border flex items-center justify-center">
                    {orgLogo(membership.name, membership.logo) ? (
                      <img src={orgLogo(membership.name, membership.logo)} alt="" loading="lazy" className="h-full w-full object-contain" />
                    ) : (
                      <span className="text-lg font-bold text-[#2f6a1c]">{orgInitials(membership.name)}</span>
                    )}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {membership.role}
                  </Badge>
                </div>
                <CardTitle className="text-lg sm:text-xl group-hover:text-primary transition-colors">
                  {membership.link ? (
                    <a href={membership.link} target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">
                      {membership.name}
                    </a>
                  ) : (
                    membership.name
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
                <PhoneClamp text={membership.description} minLength={140} className="text-sm leading-relaxed text-muted-foreground" />
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 md:mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 border border-primary/20">
            <Users className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-foreground">
              {membershipData.memberships.length} Documented Community & Outreach Entries
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Memberships;
