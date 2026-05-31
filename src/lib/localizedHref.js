// Localized href helper: EN paths stay as-is, KO paths are prefixed with /ko.
// e.g. localizedHref('/product', 'ko') -> '/ko/product'
export function localizedHref(path, locale) {
  return locale === 'ko' ? `/ko${path}` : path;
}
