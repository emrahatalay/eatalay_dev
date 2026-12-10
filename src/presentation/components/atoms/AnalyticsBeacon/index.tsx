import Script from "next/script";

const BEACON_SRC = "https://static.cloudflareinsights.com/beacon.min.js";

/**
 * Cloudflare Web Analytics: visitors, page views, referrers, countries, devices
 * and Core Web Vitals. Cookieless and stores no personal data, so no consent
 * banner is needed. `spa: true` also counts client-side navigations.
 * Renders nothing without a token.
 */
export function AnalyticsBeacon({ token }: { readonly token?: string }) {
  if (!token) return null;
  return (
    <Script
      src={BEACON_SRC}
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token, spa: true })}
    />
  );
}
