import impactFallback from "@/data/impact_stats.json";
import { useContent } from "@/lib/contentClient";

const ImpactStats = () => {
  const { value: stats } = useContent("impact_stats", impactFallback);
  return (
    <section aria-label="At a glance" className="border-b border-border">
      <dl className="container mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-4 px-4 py-6 sm:px-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col sm:flex-row sm:items-center sm:gap-3">
            <dt className="order-2 text-sm leading-snug text-muted-foreground">{s.label}</dt>
            <dd className="text-3xl font-bold text-primary sm:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default ImpactStats;
