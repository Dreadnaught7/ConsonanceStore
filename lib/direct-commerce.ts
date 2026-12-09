export const CONSONANCE_COMMERCE_BASE =
  "https://consonance-commerce.ericjfinkley.workers.dev";

const DIRECT_COMMERCE_SLUGS = new Set([
  "who-are-we-book-one-the-record",
  "who-are-we-book-two-the-human-ledger",
  "before-the-bullet-a-dream-observed",
  "before-the-bullet-the-means-they-feared",
  "the-resonance-method-second-edition",
  "grounds-harlem",
  "the-air-was-safe",
]);

export function hasDirectCommerce(slug: string) {
  const launchReady = true;
  return launchReady && DIRECT_COMMERCE_SLUGS.has(slug);
}

export function directCommerceUrl(slug: string) {
  return `${CONSONANCE_COMMERCE_BASE}/book/${encodeURIComponent(slug)}`;
}

// Temporary sales-continuity hold: commerce worker redirects all seven existing book routes to Lulu.
// Preserve hasDirectCommerce for legacy referral URLs; restore preference only after print-source qualification.
export function preferDirectCommerce(slug: string) {
  const printSourcesQualified = false;
  return printSourcesQualified && hasDirectCommerce(slug);
}
