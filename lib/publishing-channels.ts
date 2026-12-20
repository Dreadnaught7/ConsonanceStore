// Fixed, title-specific destinations; no user-supplied redirect URL.
export const verifiedIngramSlug = "before-the-bullet-target-black-messiah";
const ingramDestination = "https://shop.ingramspark.com/b/084?params=RKYnzt5QU60MkKeAdl2VGUzQxClHzxYGly81oVqQnLS";
export function verifiedIngramDestination(slug: string): string | null {
  return slug === verifiedIngramSlug ? ingramDestination : null;
}
export function ingramReferral(slug: string, surface: "book" | "catalog"): string | null {
  return verifiedIngramDestination(slug) ? "/store/api/purchase/" + encodeURIComponent(slug) + "/" + surface + "-ingram" : null;
}

export const amazonListings = [
  {
    "slug": "a-world-awake-amazon",
    "title": "A World Awake",
    "format": "Paperback",
    "asin": "B0HJ9XMJLV",
    "dashboard_price_cents": 999,
    "kdp_select": null,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-awake-second-edition"
  },
  {
    "slug": "vnari-codex",
    "title": "The V\u2019Nari Codex",
    "format": "Kindle eBook",
    "asin": "B0HJMCP9JL",
    "dashboard_price_cents": 1299,
    "kdp_select": null,
    "related_store_slug": null
  },
  {
    "slug": "a-world-remembered-amazon",
    "title": "A World Remembered",
    "format": "Kindle eBook",
    "asin": "B0HJLY3JHX",
    "dashboard_price_cents": 1299,
    "kdp_select": true,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-remembered-second-edition"
  },
  {
    "slug": "a-world-remembered-amazon",
    "title": "A World Remembered",
    "format": "Paperback",
    "asin": "B0HJBXTRCZ",
    "dashboard_price_cents": 1899,
    "kdp_select": null,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-remembered-second-edition"
  },
  {
    "slug": "the-air-was-safe",
    "title": "The Air Was Safe",
    "format": "Kindle eBook",
    "asin": "B0HJF1R4YZ",
    "dashboard_price_cents": 1299,
    "kdp_select": true,
    "related_store_slug": "the-air-was-safe"
  },
  {
    "slug": "the-hra-loop",
    "title": "The HRA Loop",
    "format": "Kindle eBook",
    "asin": "B0HJFCQBRW",
    "dashboard_price_cents": 1299,
    "kdp_select": true,
    "related_store_slug": null
  },
  {
    "slug": "nyc-emergency-response-integrity-audit",
    "title": "NYC Emergency Response Integrity Audit",
    "format": "Kindle eBook",
    "asin": "B0HJDQQDDF",
    "dashboard_price_cents": 1299,
    "kdp_select": true,
    "related_store_slug": null
  },
  {
    "slug": "nyc-emergency-response-integrity-audit",
    "title": "NYC Emergency Response Integrity Audit",
    "format": "Paperback",
    "asin": "B0HJGQ22PW",
    "dashboard_price_cents": 1499,
    "kdp_select": null,
    "related_store_slug": null
  },
  {
    "slug": "a-world-awake-amazon",
    "title": "A World Awake",
    "format": "Kindle eBook",
    "asin": "B0HJB6Y9C9",
    "dashboard_price_cents": 1299,
    "kdp_select": true,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-awake-second-edition"
  },
  {
    "slug": "a-world-awake-amazon",
    "title": "A World Awake",
    "format": "Paperback",
    "asin": "B0HJJY8L87",
    "dashboard_price_cents": 999,
    "kdp_select": null,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-awake-second-edition"
  },
  {
    "slug": "a-world-remembered-amazon",
    "title": "A World Remembered",
    "format": "Kindle eBook",
    "asin": "B0HJBGQ5CC",
    "dashboard_price_cents": 1299,
    "kdp_select": true,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-remembered-second-edition"
  },
  {
    "slug": "a-world-remembered-amazon",
    "title": "A World Remembered",
    "format": "Paperback",
    "asin": "B0HJBPWCN7",
    "dashboard_price_cents": 1899,
    "kdp_select": null,
    "related_store_slug": "the-seven-suns-of-the-vnari-a-world-remembered-second-edition"
  }
];
export function amazonDestination(slug: string, surface: string): string | null {
  const match = /^(?:book|catalog)-amazon-([A-Z0-9]{10})$/.exec(surface);
  if (!match) return null;
  const item = amazonListings.find(x => x.asin === match[1] && x.slug === slug);
  return item ? "https://www.amazon.com/dp/" + item.asin : null;
}
export function amazonReferral(slug: string, asin: string): string {
  return "/store/api/purchase/" + encodeURIComponent(slug) + "/book-amazon-" + encodeURIComponent(asin);
}
export function hasAmazonRelated(slug: string): boolean {
  return amazonListings.some(x => x.related_store_slug === slug);
}
