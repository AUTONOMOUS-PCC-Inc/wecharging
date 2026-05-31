// Shared SEO helper. Pages set their own title / description / og:title /
// og:description / og:type / og:url / og:locale inside their updateMetaTags
// (using VITE_SITE_URL). applySeoExtras adds the cross-cutting tags that are
// identical in shape across every page: canonical, hreflang alternates,
// og:image, and the Twitter card. Called from each page's SEO effect.

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://wecharging.com').replace(/\/$/, '');
const OG_IMAGE = `${SITE_URL}/og-image.png`;

function upsertMeta(attr, key, content) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, hreflang) {
  const selector = hreflang
    ? `link[rel="alternate"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

// `path` is the English route (e.g. '/', '/product'); the KO variant is /ko + path.
export function applySeoExtras(locale, path) {
  const enUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const koUrl = `${SITE_URL}/ko${path === '/' ? '' : path}`;
  const currentUrl = locale === 'ko' ? koUrl : enUrl;

  // Canonical + hreflang cluster
  upsertLink('canonical', currentUrl);
  upsertLink('alternate', enUrl, 'en');
  upsertLink('alternate', koUrl, 'ko');
  upsertLink('alternate', enUrl, 'x-default');

  // og:image + Twitter card (reuse the title/description the page already set)
  const desc = document.querySelector('meta[name="description"]');
  upsertMeta('property', 'og:image', OG_IMAGE);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', document.title);
  upsertMeta('name', 'twitter:description', desc ? desc.getAttribute('content') : '');
  upsertMeta('name', 'twitter:image', OG_IMAGE);
}
