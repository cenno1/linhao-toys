export function canTrackAnalytics() {
  try {
    return (
      typeof window !== "undefined" &&
      typeof window.gtag === "function" &&
      window.localStorage.getItem("linhao_analytics_consent") === "accepted"
    );
  } catch {
    return false;
  }
}

export function trackEvent(name: string, parameters?: Record<string, unknown>) {
  if (!canTrackAnalytics()) return false;
  try {
    window.gtag("event", name, parameters);
    return true;
  } catch {
    // Analytics must never interrupt an inquiry.
    return false;
  }
}

// Keep only the last consented, same-page CTA for each mounted form.
const quoteEntries = new WeakMap<HTMLFormElement, string>();

export function rememberQuoteEntry(link: HTMLAnchorElement, location: string) {
  if (!link.hash || link.origin !== window.location.origin ||
    link.pathname !== window.location.pathname || link.search !== window.location.search) return;
  const target = document.getElementById(link.hash.slice(1));
  const form = target?.closest("form") ?? target?.querySelector("form");
  if (form) quoteEntries.set(form, location);
}

export function getQuoteEntry(form: HTMLFormElement | null) {
  return form ? quoteEntries.get(form) : undefined;
}
