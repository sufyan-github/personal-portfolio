import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Images, MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { fetchPublicPhotos, useContent, type PortfolioPhoto } from "@/lib/contentClient";
import { cn } from "@/lib/utils";
import { PhoneClamp } from "@/components/ui/phone-fold";
import activitiesFallback from "@/data/activities.json";

interface Photo { image: string; caption: string }
interface Activity {
  date: string;          // "2025", "2025-11" or "2025-10-30"
  title: string;
  description: string;
  tags: string[];
  location?: string;
  link?: string;
  photoEvent?: string;   // photos uploaded in admin with this event name are added
  images?: Photo[];
}
interface ActivitiesContent { title: string; subtitle: string; items: Activity[] }

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const PAGE = 8;
// Phones: one sideways-scrolling row per filter group; wider screens wrap and centre.
const CHIP_ROW = "flex items-center gap-2 overflow-x-auto -mx-4 px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 md:flex-wrap md:justify-center md:overflow-visible";

function formatDate(date: string): string {
  const [y, m, d] = date.split("-");
  if (!m) return y;
  const month = MONTHS[Number(m) - 1] ?? "";
  return d ? `${Number(d)} ${month} ${y}` : `${month} ${y}`;
}

const pathOf = (url: string) => {
  try {
    return new URL(url, window.location.origin).pathname;
  } catch {
    return url;
  }
};

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 md:py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/60 text-muted-foreground hover:text-foreground hover:border-primary/50",
      )}
    >
      {children}
    </button>
  );
}

export function ActivityFeed() {
  const { value: content } = useContent<ActivitiesContent>("activities", activitiesFallback as ActivitiesContent);
  const [uploaded, setUploaded] = useState<PortfolioPhoto[]>([]);
  const [year, setYear] = useState<string>("all");
  const [tag, setTag] = useState<string>("all");
  const [newestFirst, setNewestFirst] = useState(true);
  const [shown, setShown] = useState(PAGE);
  const [viewer, setViewer] = useState<{ photos: Photo[]; index: number; title: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetchPublicPhotos("gallery").then((photos) => {
      if (active && photos) setUploaded(photos);
    });
    return () => {
      active = false;
    };
  }, []);

  // Each entry's own photos, plus admin uploads tagged with its event name.
  const items = useMemo(() => {
    return (content.items ?? []).map((item) => {
      const own = item.images ?? [];
      const seen = new Set(own.map((photo) => pathOf(photo.image)));
      const extra = item.photoEvent
        ? uploaded
            .filter((photo) => photo.event_name === item.photoEvent && !seen.has(pathOf(photo.url)))
            .map((photo) => ({ image: photo.url, caption: photo.caption }))
        : [];
      return { ...item, photos: [...own, ...extra] };
    });
  }, [content.items, uploaded]);

  const years = useMemo(() => [...new Set(items.map((item) => item.date.slice(0, 4)))].sort().reverse(), [items]);
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => item.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [items]);

  const filtered = items
    .filter((item) => (year === "all" || item.date.startsWith(year)) && (tag === "all" || item.tags.includes(tag)))
    .sort((a, b) => (newestFirst ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));

  useEffect(() => setShown(PAGE), [year, tag, newestFirst]);

  const photoCount = items.reduce((sum, item) => sum + item.photos.length, 0);
  const span = years.length ? `${years[years.length - 1]}–${years[0]}` : "";

  const step = (delta: number) =>
    setViewer((current) =>
      current ? { ...current, index: (current.index + delta + current.photos.length) % current.photos.length } : current,
    );

  return (
    <section id="activities" className="py-10 md:py-16" aria-labelledby="activities-heading">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center mb-8">
          <h2 id="activities-heading" className="text-3xl md:text-4xl font-bold font-display gradient-text mb-3">{content.title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">{content.subtitle}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{items.length}</span> entries ·{" "}
            <span className="font-semibold text-foreground">{photoCount}</span> photos{span && <> · {span}</>}
          </p>
        </div>

        {/* Filters */}
        <div className="space-y-2 md:space-y-3 mb-6 md:mb-8" role="group" aria-label="Filter activities">
          <div className={CHIP_ROW}>
            <Chip active={year === "all"} onClick={() => setYear("all")}>All years</Chip>
            {years.map((y) => (
              <Chip key={y} active={year === y} onClick={() => setYear(y)}>{y}</Chip>
            ))}
            <span className="mx-1 h-5 w-px shrink-0 bg-border" aria-hidden="true" />
            <Chip active={false} onClick={() => setNewestFirst((v) => !v)}>
              {newestFirst ? "Newest first" : "Oldest first"}
            </Chip>
          </div>
          <div className={CHIP_ROW}>
            <Chip active={tag === "all"} onClick={() => setTag("all")}>All topics</Chip>
            {tags.map(([t, count]) => (
              <Chip key={t} active={tag === t} onClick={() => setTag(t)}>
                {t} <span className="opacity-70">{count}</span>
              </Chip>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-12">
            Nothing matches these filters.{" "}
            <button type="button" className="text-primary underline underline-offset-4" onClick={() => { setYear("all"); setTag("all"); }}>
              Show everything
            </button>
          </p>
        ) : (
          <ol className="relative space-y-4 border-l border-border/70 pl-5 md:pl-8">
            {filtered.slice(0, shown).map((item) => {
              const internal = item.link?.startsWith("/");
              return (
                <li key={`${item.date}-${item.title}`} className="relative">
                  <span className="absolute -left-[27px] md:-left-[39px] top-5 h-3 w-3 rounded-full border-2 border-primary bg-background" aria-hidden="true" />
                  <article className="rounded-2xl border border-border bg-card/60 p-4 md:p-6 backdrop-blur-sm">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-2 text-sm">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                        <CalendarDays className="h-4 w-4" aria-hidden="true" />
                        <time dateTime={item.date}>{formatDate(item.date)}</time>
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                          <MapPin className="h-4 w-4" aria-hidden="true" /> {item.location}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg md:text-xl font-semibold leading-snug">{item.title}</h3>
                    <PhoneClamp text={item.description} className="mt-2 text-muted-foreground leading-relaxed" />

                    {item.photos.length > 0 && (
                      <ul className="mt-4 grid grid-cols-4 gap-2" aria-label={`Photos: ${item.title}`}>
                        {item.photos.slice(0, 4).map((photo, index) => {
                          const more = index === 3 && item.photos.length > 4 ? item.photos.length - 4 : 0;
                          return (
                            <li key={photo.image}>
                              <button
                                type="button"
                                onClick={() => setViewer({ photos: item.photos, index, title: item.title })}
                                className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                aria-label={`Open photo: ${photo.caption || item.title}${more > 0 ? ` (+${more} more)` : ""}`}
                              >
                                <img src={photo.image} alt={photo.caption || item.title} loading="lazy" className="h-full w-full object-cover transition-transform hover:scale-105" />
                                {more > 0 && (
                                  <span className="absolute inset-0 flex items-center justify-center bg-background/70 text-sm font-semibold">
                                    +{more}
                                  </span>
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {item.tags.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTag(t)}
                          className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary hover:bg-primary/20"
                        >
                          {t}
                        </button>
                      ))}
                      {item.photos.length > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Images className="h-3.5 w-3.5" aria-hidden="true" /> {item.photos.length} photos
                        </span>
                      )}
                      {item.link &&
                        (internal ? (
                          <Link to={item.link} className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4">
                            Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        ) : (
                          <a href={item.link} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4">
                            Details <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ))}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        )}

        {filtered.length > shown && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShown((n) => n + PAGE)}
              className="rounded-full border border-border bg-card/60 px-5 py-2 text-sm font-medium hover:border-primary/50"
            >
              Show more ({filtered.length - shown} left)
            </button>
          </div>
        )}
      </div>

      <Dialog open={viewer !== null} onOpenChange={(open) => { if (!open) setViewer(null); }}>
        <DialogContent className="max-w-4xl p-3 sm:p-4">
          {viewer && (
            <>
              <DialogTitle className="pr-8 text-base">{viewer.title}</DialogTitle>
              <DialogDescription className="sr-only">Photo {viewer.index + 1} of {viewer.photos.length}</DialogDescription>
              <div className="relative">
                <img
                  src={viewer.photos[viewer.index].image}
                  alt={viewer.photos[viewer.index].caption || viewer.title}
                  className="max-h-[70vh] w-full rounded-lg object-contain bg-muted"
                />
                {viewer.photos.length > 1 && (
                  <>
                    <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 hover:bg-background">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 hover:bg-background">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                {viewer.photos[viewer.index].caption} <span className="opacity-70">· {viewer.index + 1} / {viewer.photos.length}</span>
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default ActivityFeed;
