import impactFallback from "@/data/impact_stats.json";
import { useContent } from "@/lib/contentClient";

const ImpactStats = () => {
  const { value: stats } = useContent("impact_stats", impactFallback);
  return (
    <section aria-label="At a glance" className="pb-16 md:pb-20">
      <dl className="container mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className={`flex min-h-[132px] flex-col justify-end rounded-3xl p-5 sm:p-6 ${i === 0 ? "bg-[hsl(var(--band))] text-[hsl(var(--band-foreground))]" : "bg-muted"}`}>
            <dt className="order-2 text-sm sm:text-base">{s.label}</dt>
            <dd className="text-3xl font-bold sm:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ImpactStats;
