import learningFallback from "@/data/learning.json";
import { useContent } from "@/lib/contentClient";

/** Current courses and research support. */
export function LearningNow() {
  const { value } = useContent("learning", learningFallback);
  return (
    <section id="learning" aria-labelledby="learning-heading" className="py-16 md:py-20">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="learning-heading" className="mb-8 text-3xl md:text-4xl font-bold">{value.title}</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {value.items.map((item) => (
            <article key={item.title} className="border-t-2 border-primary pt-5">
              <h3 className="text-xl font-bold">{item.title}</h3>
              {item.place && <p className="mt-0.5 text-sm font-bold text-primary">{item.place}</p>}
              <p className="mt-2 text-muted-foreground leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LearningNow;
