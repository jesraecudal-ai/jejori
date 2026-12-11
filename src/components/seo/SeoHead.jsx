import { useEffect } from "react";
import { SITE } from "@/data/montevideoSeo";

// Sets title, description, canonical, Open Graph, Twitter and JSON-LD for a page.
export default function SeoHead({ title, description, path = "/", image = SITE.ogImage, jsonLd }) {
  const jsonKey = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const created = [];
    const restore = [];

    const upsert = (attr, key, content) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
        created.push(el);
      } else {
        restore.push({ el, prev: el.getAttribute("content") });
      }
      el.setAttribute("content", content);
    };

    document.title = title;
    document.documentElement.lang = "es-UY";

    upsert("name", "description", description);
    upsert("property", "og:title", title);
    upsert("property", "og:description", description);
    upsert("property", "og:image", image);
    upsert("property", "og:locale", "es_UY");
    upsert("property", "og:type", "restaurant");
    upsert("property", "og:url", `${SITE.url}${path}`);
    upsert("name", "twitter:card", "summary_large_image");
    upsert("name", "twitter:title", title);
    upsert("name", "twitter:description", description);
    upsert("name", "twitter:image", image);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
      created.push(canonical);
    } else {
      restore.push({ el: canonical, prev: canonical.getAttribute("href") });
    }
    canonical.setAttribute("href", `${SITE.url}${path}`);

    let script = null;
    if (jsonKey) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", "page");
      script.textContent = jsonKey;
      document.head.appendChild(script);
    }

    return () => {
      if (script) script.remove();
      created.forEach((el) => el.remove());
      restore.forEach(({ el, prev }) => {
        if (prev === null) el.removeAttribute("content");
        else el.setAttribute("content", prev);
      });
    };
  }, [title, description, path, image, jsonKey]);

  return null;
}