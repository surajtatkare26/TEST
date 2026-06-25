import { useEffect } from "react";

/**
 * Lightweight SEO hook — updates document title and meta tags per route.
 * Used in place of react-helmet to avoid extra dependencies.
 */
export default function useSEO({ title, description, canonicalPath }) {
  useEffect(() => {
    if (title) document.title = title;

    const setMeta = (selector, attrs) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        Object.entries(attrs.create || {}).forEach(([k, v]) => el.setAttribute(k, v));
        document.head.appendChild(el);
      }
      Object.entries(attrs.set).forEach(([k, v]) => el.setAttribute(k, v));
    };

    if (description) {
      setMeta('meta[name="description"]', {
        create: { name: "description" },
        set: { content: description },
      });
      setMeta('meta[property="og:description"]', {
        create: { property: "og:description" },
        set: { content: description },
      });
    }
    if (title) {
      setMeta('meta[property="og:title"]', {
        create: { property: "og:title" },
        set: { content: title },
      });
    }
    if (canonicalPath) {
      let link = document.head.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      link.setAttribute("href", `${origin}${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);
}
