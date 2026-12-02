import { isExternal, socialHref, socialIcon, type Social } from "@/lib/socials";
import { cn } from "@/lib/utils";

interface Props {
  links: Social[];
  /**
   * icon: round icon buttons (hero).
   * tile: square icon tiles (footer).
   * labeled: icon plus visible text (research section).
   */
  variant: "icon" | "tile" | "labeled";
  className?: string;
}

const STYLES: Record<Props["variant"], { item: string; icon: string }> = {
  icon: {
    item:
      "inline-flex h-10 w-10 items-center justify-center rounded-full border border-input bg-background text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    icon: "h-4 w-4",
  },
  tile: {
    item:
      "inline-flex items-center justify-center p-3 rounded-lg bg-muted border border-border transition-all hover:bg-primary/20 hover:border-primary/50 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    icon: "h-5 w-5",
  },
  labeled: {
    item:
      "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    icon: "h-4 w-4",
  },
};

export function ProfileLinks({ links, variant, className }: Props) {
  const style = STYLES[variant];
  const usable = links.filter((link) => link.href && link.href.trim());
  if (usable.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Profiles">
      {usable.map((link) => {
        const Icon = socialIcon(link.type);
        const external = isExternal(link);
        return (
          <li key={`${link.type}-${link.label}`}>
            <a
              href={socialHref(link)}
              className={style.item}
              aria-label={variant === "labeled" ? undefined : link.label}
              title={variant === "labeled" ? undefined : link.label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              <Icon className={style.icon} aria-hidden="true" />
              {variant === "labeled" && <span>{link.label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default ProfileLinks;
