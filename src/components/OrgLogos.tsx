import React from "react";
import orgsFallback from "@/data/organizations.json";
import { useContent } from "@/lib/contentClient";
import { orgLogo } from "@/lib/orgLogos";

type Org = { name: string; short: string; logo?: string };

/** Full-colour logos where a real one exists; the rest are named in a line below. */
const OrgLogos: React.FC = () => {
  const { value: orgs } = useContent<Org[]>("organizations", orgsFallback as Org[]);
  const listed = [...orgs, ...(orgsFallback as Org[]).filter((o) => o.logo && !orgs.some((x) => x.name === o.name))];
  const withLogo = listed.filter((o) => orgLogo(o.name, o.logo));
  const named = listed.filter((o) => !orgLogo(o.name, o.logo));
  return (
    <section aria-labelledby="orgs-heading" className="relative overflow-hidden bg-[hsl(var(--band))] py-16 text-[hsl(var(--band-foreground))] md:py-20">
      <div className="hills-low" aria-hidden="true" />
      <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="orgs-heading" className="mb-8 text-3xl font-bold md:text-4xl">Worked with</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {withLogo.map((o) => (
            <li key={o.name} className="grid h-24 place-items-center rounded-2xl bg-white p-3 transition-transform duration-300 hover:-translate-y-1 sm:h-28">
              <img src={orgLogo(o.name, o.logo)} alt={o.name} loading="lazy" className="max-h-16 max-w-[130px] object-contain" />
            </li>
          ))}
        </ul>
        {named.length > 0 && <p className="mt-6 max-w-3xl leading-relaxed">Also {named.map((o) => o.name).join(", ")}.</p>}
      </div>
    </section>
  );
};

export default OrgLogos;
