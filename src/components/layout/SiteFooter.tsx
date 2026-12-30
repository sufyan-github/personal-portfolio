import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, FileText } from "lucide-react";
import ProfileLinks from "@/components/ProfileLinks";
import { useLanguage } from "@/contexts/LanguageContext";
import { useContent } from "@/lib/contentClient";
import { DEFAULT_MENU } from "@/lib/siteMap";
import contactFallback from "@/data/contactInfo.json";
import heroFallback from "@/data/hero.json";
import translationsFallback from "@/data/translations.json";

export function SiteFooter() {
  const { value: hero } = useContent("hero", heroFallback);
  const { value: contacts } = useContent("contactInfo", contactFallback);
  const { value: translations } = useContent("translations", translationsFallback);
  const { language } = useLanguage();
  const t = translations[language];
  const contact = (icon: string) => contacts.find((item) => item.icon === icon);
  const email = contact("Mail");
  const phone = contact("Phone");
  const location = contact("MapPin");

  return (
    <footer className="relative overflow-hidden border-t border-border pt-14 pb-52 md:pb-64">
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <div className="md:col-span-12 lg:col-span-4">
            <h2 className="text-2xl font-bold mb-4 font-display">{hero.name}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6 text-sm">{t.footer.about}</p>
            <ProfileLinks links={hero.socials ?? []} variant="tile" className="gap-3" />
          </div>

          <nav className="md:col-span-6 lg:col-span-4" aria-label="Footer">
            <h2 className="text-lg font-semibold mb-4 text-foreground">{t.footer.quickNav}</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {DEFAULT_MENU.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="text-muted-foreground hover:text-primary transition-colors py-1 inline-block">
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/resume" className="text-muted-foreground hover:text-primary transition-colors py-1 inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" /> CV (PDF)
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-6 lg:col-span-4">
            <h2 className="text-lg font-semibold mb-4 text-foreground">{t.footer.getInTouch}</h2>
            <div className="space-y-3 text-sm">
              {email?.link && (
                <a href={email.link} className="flex items-start text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-4 w-4 mr-2 mt-0.5 text-primary" aria-hidden="true" />
                  <span className="break-all">{email.value}</span>
                </a>
              )}
              {phone?.link && (
                <a href={phone.link} className="flex items-start text-muted-foreground hover:text-primary transition-colors">
                  <Phone className="h-4 w-4 mr-2 mt-0.5 text-primary" aria-hidden="true" />
                  <span>{phone.value}</span>
                </a>
              )}
              {location?.value && (
                <div className="flex items-start text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-2 mt-0.5 text-primary" aria-hidden="true" />
                  <span>{location.value}</span>
                </div>
              )}
              <div className="pt-4 border-t border-border/50 mt-4">
                <p className="text-xs text-muted-foreground mb-2">{t.footer.openForCollab}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md border border-primary/20">AI Research</span>
                  <span className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md border border-accent/20">ML Education</span>
                  <span className="px-2 py-1 bg-green-500/10 text-green-700 dark:text-green-400 text-xs rounded-md border border-green-500/20">Full-Stack Dev</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {new Date().getFullYear()} {hero.name}. {t.footer.copyright}
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <Link to="/sitemap" className="hover:text-primary transition-colors">Sitemap</Link>
              <span aria-hidden="true">•</span>
              <span>{t.footer.builtWith}</span>
              <span className="hidden sm:inline" aria-hidden="true">•</span>
              <span className="hidden sm:inline">{t.footer.poweredBy}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-hills" aria-hidden="true" />
    </footer>
  );
}

export default SiteFooter;
