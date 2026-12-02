import { useEffect } from "react";

const SITE = "https://abusufyan.online";
const NAME = "Md. Abu Sufyan";

function setMeta(selector: string, attribute: "content" | "href", value: string) {
  const element = document.head.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

/** Sets the browser title, description and canonical address for a page. */
export function usePageMeta(title: string | null, description: string, path: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${NAME}` : `${NAME} — Software Engineer · AI Instructor & Researcher | Portfolio`;
    const url = `${SITE}${path === "/" ? "/" : path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
  }, [title, description, path]);
}
