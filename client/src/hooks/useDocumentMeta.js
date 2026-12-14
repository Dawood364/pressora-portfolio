import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

/** Per-route title, description, OG tags and canonical URL. */
export default function useDocumentMeta({ title, description, path = "/", image, enabled = true }) {
  useEffect(() => {
    if (!enabled) return;
    const t = title || siteConfig.seo.title;
    const d = description || siteConfig.seo.description;
    const url = siteConfig.siteUrl.replace(/\/$/, '') + path;
    document.title = t;
    setMeta('name', 'description', d);
    setMeta('property', 'og:title', t);
    setMeta('property', 'og:description', d);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', siteConfig.siteUrl.replace(/\/$/, '') + (image || '/og-image.png'));
    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = url;
  }, [title, description, path, image, enabled]);
}
