import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Github } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export interface Detail {
  title: string;
  meta?: string;
  image?: string | null;
  /** Show the whole picture on white instead of cropping it to fill. */
  imageContain?: boolean;
  body: string;
  points?: string[];
  tags?: string[];
  links?: { label: string; href: string; kind?: "live" | "code" }[];
}

interface Props {
  detail: Detail | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  extra?: ReactNode;
}

/** One dialog for every "tell me more" on the site, so readers stay on the page. */
export function DetailDialog({ detail, onClose, onPrev, onNext, extra }: Props) {
  return (
    <Dialog open={!!detail} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="block w-[calc(100%-1.5rem)] max-w-3xl overflow-hidden rounded-3xl p-0 sm:rounded-3xl"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") onPrev?.();
          if (event.key === "ArrowRight") onNext?.();
        }}
      >
        {detail && (
          <>
            <div key={detail.title} className="max-h-[calc(88dvh-68px)] overflow-y-auto overscroll-contain">
              {detail.image && (
                <img
                  src={detail.image}
                  alt=""
                  className={`h-48 w-full sm:h-[min(18rem,36dvh)] ${detail.imageContain ? "bg-white object-contain p-5" : "object-cover"}`}
                />
              )}
              <div className="grid gap-4 p-5 sm:p-8">
                <div className="grid gap-1 pr-10">
                  <DialogTitle className="text-2xl font-bold leading-tight tracking-normal sm:text-3xl">{detail.title}</DialogTitle>
                  {detail.meta && <p className="font-semibold text-primary">{detail.meta}</p>}
                </div>
                <DialogDescription className="text-base leading-relaxed text-foreground/85">{detail.body}</DialogDescription>
                {!!detail.points?.length && (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {detail.points.map((point) => (
                      <li key={point} className="rounded-2xl bg-muted px-4 py-3 text-[15px] leading-snug">{point}</li>
                    ))}
                  </ul>
                )}
                {!!detail.tags?.length && (
                  <ul className="flex flex-wrap gap-2" aria-label="Tools and topics">
                    {detail.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-border px-3 py-1 text-sm">{tag}</li>
                    ))}
                  </ul>
                )}
                {extra}
              </div>
            </div>
            <div className="flex min-h-[68px] items-center justify-between gap-3 border-t border-border bg-card px-4 py-3 sm:px-8">
              <div className="flex flex-wrap gap-2">
                {detail.links?.map((link) => (
                  <Button key={link.href} asChild size="sm" variant={link.kind === "code" ? "outline" : "default"}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.kind === "code" ? <Github className="mr-1.5 h-4 w-4" /> : <ExternalLink className="mr-1.5 h-4 w-4" />}
                      {link.label}
                    </a>
                  </Button>
                ))}
              </div>
              {(onPrev || onNext) && (
                <div className="flex shrink-0 gap-2">
                  <Button size="icon" variant="outline" onClick={onPrev} aria-label="Previous project"><ChevronLeft className="h-5 w-5" /></Button>
                  <Button size="icon" variant="outline" onClick={onNext} aria-label="Next project"><ChevronRight className="h-5 w-5" /></Button>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default DetailDialog;
