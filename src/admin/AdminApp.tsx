import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@cloudflare/kumo/components/button";
import { Input } from "@cloudflare/kumo/components/input";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Sidebar } from "@cloudflare/kumo/components/sidebar";
import { Toasty } from "@cloudflare/kumo/components/toast";
import { TooltipProvider } from "@cloudflare/kumo/components/tooltip";
import {
  ArrowSquareOutIcon,
  BriefcaseIcon,
  CertificateIcon,
  ChatsCircleIcon,
  CodeIcon,
  EnvelopeSimpleIcon,
  EyeIcon,
  EyeSlashIcon,
  FilePdfIcon,
  FlaskIcon,
  GearIcon,
  HouseIcon,
  ImagesIcon,
  LockKeyIcon,
  MoonIcon,
  NotePencilIcon,
  QuotesIcon,
  SignOutIcon,
  SunIcon,
  UserFocusIcon,
  UsersThreeIcon,
  type Icon,
} from "@phosphor-icons/react";
import { adminLogin, getAdminToken, setAdminToken } from "@/lib/contentClient";
import { ConfirmProvider, notify, toastManager, useConfirm } from "./feedback";
import { GROUPS, SECTIONS, sectionByKey } from "./sections";
import { ContentView } from "./views/ContentView";
import { InboxView } from "./views/InboxView";
import { OverviewView } from "./views/OverviewView";
import { PhotosView } from "./views/PhotosView";
import { RecordsView } from "./views/RecordsView";
import { ResumeView } from "./views/ResumeView";

// ─── Routing (hash based, so the page works as a single static file) ───────
const readRoute = () => window.location.hash.replace(/^#\/?/, "") || "overview";

// ─── Sidebar menu: one folding group per area ──────────────────────────────
interface NavItem { route: string; label: string; icon: Icon; sectionKey?: string }
interface NavGroup { name: string; icon: Icon; items: NavItem[] }

const GROUP_ICONS: Record<string, Icon> = {
  Profile: UserFocusIcon,
  Career: BriefcaseIcon,
  Work: CodeIcon,
  Research: FlaskIcon,
  Credentials: CertificateIcon,
  Community: UsersThreeIcon,
  Site: GearIcon,
};

const NAV_GROUPS: NavGroup[] = [
  ...GROUPS.map((group) => ({
    name: group as string,
    icon: GROUP_ICONS[group] ?? GearIcon,
    items: SECTIONS.filter((section) => section.group === group).map((section) => ({
      route: `content/${section.key}`,
      label: section.label,
      icon: section.icon,
      sectionKey: section.key,
    })),
  })),
  {
    name: "Media",
    icon: ImagesIcon,
    items: [
      { route: "photos", label: "Photos", icon: ImagesIcon },
      { route: "resume", label: "CV / Resume", icon: FilePdfIcon },
    ],
  },
  {
    name: "Engagement",
    icon: ChatsCircleIcon,
    items: [
      { route: "inbox", label: "Inbox", icon: EnvelopeSimpleIcon },
      { route: "blog", label: "Blog", icon: NotePencilIcon },
      { route: "testimonials", label: "Recommendations", icon: QuotesIcon },
    ],
  },
].filter((group) => group.items.length > 0);

/** The menu group that holds a route, or null (Overview belongs to none). */
const groupOfRoute = (route: string) => NAV_GROUPS.find((group) => group.items.some((item) => item.route === route))?.name ?? null;

const ROUTE_TITLES: Record<string, string> = {
  overview: "Overview",
  photos: "Photos",
  resume: "CV / Resume",
  inbox: "Inbox",
  blog: "Blog",
  testimonials: "Recommendations",
};

// ─── Color mode ────────────────────────────────────────────────────────────
type Mode = "light" | "dark";
const currentMode = (): Mode => (document.documentElement.getAttribute("data-mode") === "dark" ? "dark" : "light");

function useMode(): [Mode, () => void] {
  const [mode, setMode] = useState<Mode>(currentMode);
  const toggle = () => {
    const next: Mode = mode === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-mode", next);
    try {
      localStorage.setItem("admin-theme", next);
    } catch {
      /* private browsing: the choice lasts for this visit only */
    }
    setMode(next);
  };
  return [mode, toggle];
}

// ─── Sign in ───────────────────────────────────────────────────────────────
function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const [passphrase, setPassphrase] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await adminLogin(passphrase);
      setPassphrase("");
      onSignedIn();
    } catch (e) {
      setError((e as Error).message || "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-signin">
      <LayerCard className="adm-signin-card">
        <div className="adm-signin-mark"><LockKeyIcon size={22} weight="fill" /></div>
        <h1 className="adm-h1">Portfolio Admin</h1>
        <p className="adm-muted">Enter your passphrase to manage the site.</p>
        <form onSubmit={submit} className="adm-signin-form">
          <div className="adm-signin-field">
            <Input
              label="Passphrase"
              type={show ? "text" : "password"}
              autoComplete="current-password"
              autoFocus
              required
              value={passphrase}
              error={error || undefined}
              onChange={(event) => setPassphrase(event.target.value)}
            />
            <button type="button" className="adm-signin-eye" aria-label={show ? "Hide passphrase" : "Show passphrase"} onClick={() => setShow((value) => !value)}>
              {show ? <EyeSlashIcon size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
          <Button type="submit" variant="primary" loading={busy} disabled={!passphrase}>Sign in</Button>
        </form>
        <a className="adm-muted adm-small adm-signin-back" href="/">← Back to the public site</a>
      </LayerCard>
    </div>
  );
}

// ─── Dashboard shell ───────────────────────────────────────────────────────
function Dashboard({ onSignOut }: { onSignOut: () => void }) {
  const confirm = useConfirm();
  const [route, setRoute] = useState(readRoute);
  const [edited, setEdited] = useState<Set<string>>(new Set());
  // Only one menu group is open at a time: opening one folds the rest.
  const [openGroup, setOpenGroup] = useState<string | null>(() => groupOfRoute(readRoute()));
  const [mode, toggleMode] = useMode();
  const dirty = useRef(false);
  const setDirty = useCallback((value: boolean) => {
    dirty.current = value;
  }, []);

  // Leaving a section with unsaved edits always asks first.
  const leaveOk = useCallback(async () => {
    if (!dirty.current) return true;
    return confirm({
      title: "Discard unsaved changes?",
      description: "You have changes that are not saved yet. If you leave now they are lost.",
      confirmLabel: "Discard changes",
    });
  }, [confirm]);

  const go = useCallback(async (next: string) => {
    if (next === readRoute()) return;
    if (!(await leaveOk())) return;
    dirty.current = false;
    window.location.hash = `/${next}`;
  }, [leaveOk]);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    const onUnload = (event: BeforeUnloadEvent) => {
      if (dirty.current) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("hashchange", onHash);
    window.addEventListener("beforeunload", onUnload);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("beforeunload", onUnload);
    };
  }, []);

  useEffect(() => {
    document.querySelector(".adm-main")?.scrollTo({ top: 0 });
  }, [route]);

  const signOut = async () => {
    if (!(await leaveOk())) return;
    setAdminToken(null);
    onSignOut();
  };

  // Keep the group of the page being edited open, e.g. after choosing a
  // section from the overview.
  useEffect(() => {
    const group = groupOfRoute(route);
    if (group) setOpenGroup(group);
  }, [route]);

  const sectionKey = route.startsWith("content/") ? route.slice("content/".length) : null;
  const section = sectionKey ? sectionByKey(sectionKey) : undefined;
  const title = section?.label ?? ROUTE_TITLES[route] ?? "Overview";

  let view: JSX.Element;
  if (sectionKey && section) {
    view = <ContentView key={sectionKey} sectionKey={sectionKey} onDirtyChange={setDirty} onSaved={(key) => setEdited((set) => new Set(set).add(key))} />;
  } else if (route === "photos") view = <PhotosView />;
  else if (route === "resume") view = <ResumeView />;
  else if (route === "inbox") view = <InboxView />;
  else if (route === "blog") view = <RecordsView key="blog" table="blog_posts" onDirtyChange={setDirty} />;
  else if (route === "testimonials") view = <RecordsView key="testimonials" table="testimonials" onDirtyChange={setDirty} />;
  else view = <OverviewView go={go} />;

  return (
    <Sidebar.Provider defaultOpen className="adm-shell">
      <Sidebar>
        <Sidebar.Header>
          <div className="adm-brand">
            <span className="adm-brand-mark">AS</span>
            <span className="adm-brand-text">
              <span className="adm-strong">Portfolio Admin</span>
              <span className="adm-muted adm-small">abusufyan.online</span>
            </span>
          </div>
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.Menu>
              <Sidebar.MenuButton icon={HouseIcon} tooltip="Overview" active={route === "overview"} onClick={() => go("overview")}>Overview</Sidebar.MenuButton>
            </Sidebar.Menu>
          </Sidebar.Group>

          <Sidebar.Group>
            <Sidebar.Menu>
              {NAV_GROUPS.map((group) => {
                const open = openGroup === group.name;
                const holdsCurrent = group.items.some((item) => item.route === route);
                return (
                  <Sidebar.MenuItem key={group.name}>
                    <Sidebar.Collapsible open={open} onOpenChange={(next: boolean) => setOpenGroup(next ? group.name : null)}>
                      <Sidebar.CollapsibleTrigger
                        render={
                          <Sidebar.MenuButton icon={group.icon} tooltip={group.name} active={!open && holdsCurrent}>
                            {group.name}
                            <Sidebar.MenuChevron />
                          </Sidebar.MenuButton>
                        }
                      />
                      <Sidebar.CollapsibleContent>
                        <Sidebar.MenuSub>
                          {group.items.map((item) => (
                            <Sidebar.MenuSubButton key={item.route} active={route === item.route} onClick={() => go(item.route)}>
                              {item.label}
                              {item.sectionKey && edited.has(item.sectionKey) && <span className="adm-dot" title="Saved in this session" />}
                            </Sidebar.MenuSubButton>
                          ))}
                        </Sidebar.MenuSub>
                      </Sidebar.CollapsibleContent>
                    </Sidebar.Collapsible>
                  </Sidebar.MenuItem>
                );
              })}
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Menu>
            <Sidebar.MenuButton icon={SignOutIcon} tooltip="Sign out" onClick={signOut}>Sign out</Sidebar.MenuButton>
          </Sidebar.Menu>
        </Sidebar.Footer>
      </Sidebar>

      <div className="adm-main">
        <header className="adm-topbar">
          <Sidebar.Trigger />
          <span className="adm-crumb">
            <span className="adm-muted">{section ? section.group : "Admin"}</span>
            <span className="adm-muted">/</span>
            <span className="adm-strong">{title}</span>
          </span>
          <span className="adm-grow" />
          <a className="adm-button-link" href="/" target="_blank" rel="noreferrer">
            <ArrowSquareOutIcon size={16} /> <span className="adm-hide-narrow">View site</span>
          </a>
          <Button
            variant="ghost"
            shape="square"
            aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={mode === "dark" ? "Light mode" : "Dark mode"}
            icon={mode === "dark" ? <SunIcon /> : <MoonIcon />}
            onClick={toggleMode}
          />
        </header>
        <main className="adm-content">{view}</main>
      </div>
    </Sidebar.Provider>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────
export function AdminApp() {
  const [signedIn, setSignedIn] = useState(() => !!getAdminToken());

  useEffect(() => {
    const expire = () => {
      setSignedIn(false);
      notify.info("Session ended", "Please sign in again.");
    };
    window.addEventListener("admin-session-expired", expire);
    return () => window.removeEventListener("admin-session-expired", expire);
  }, []);

  return (
    <TooltipProvider>
      <Toasty toastManager={toastManager}>
        <ConfirmProvider>
          {signedIn ? (
            <Dashboard onSignOut={() => setSignedIn(false)} />
          ) : (
            <SignIn
              onSignedIn={() => {
                setSignedIn(true);
                notify.success("Signed in");
              }}
            />
          )}
        </ConfirmProvider>
      </Toasty>
    </TooltipProvider>
  );
}
