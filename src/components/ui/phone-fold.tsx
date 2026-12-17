import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Phone-only folding. From the md breakpoint up the content always shows;
 * on phones it starts folded behind a "Show more" button so long pages
 * stay scannable.
 */

function Toggle({ open, onClick, controls, more, less }: { open: boolean; onClick: () => void; controls: string; more: string; less: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      className="md:hidden mt-1 inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
    >
      {open ? less : more}
      <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
    </button>
  );
}

/** Hides a block (e.g. a bullet list) on phones until the visitor asks for it. */
export function PhoneFold({
  children,
  className,
  more = "Show details",
  less = "Hide details",
  enabled = true,
}: {
  children: ReactNode;
  className?: string;
  more?: string;
  less?: string;
  /** Pass false when the content is short enough to show as is. */
  enabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (!enabled) return <div className={className}>{children}</div>;
  return (
    <>
      <div id={id} className={cn(!open && "max-md:hidden", className)}>
        {children}
      </div>
      <Toggle open={open} onClick={() => setOpen((v) => !v)} controls={id} more={more} less={less} />
    </>
  );
}

/** Clamps a paragraph to a few lines on phones, with a button to read the rest. */
export function PhoneClamp({
  text,
  className,
  lines = 3,
  minLength = 180,
}: {
  text: string;
  className?: string;
  lines?: 2 | 3 | 4;
  minLength?: number;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const long = (text ?? "").length > minLength;
  const clamp = { 2: "max-md:line-clamp-2", 3: "max-md:line-clamp-3", 4: "max-md:line-clamp-4" }[lines];
  return (
    <>
      <p id={id} className={cn(className, long && !open && clamp)}>
        {text}
      </p>
      {long && <Toggle open={open} onClick={() => setOpen((v) => !v)} controls={id} more="Read more" less="Show less" />}
    </>
  );
}
