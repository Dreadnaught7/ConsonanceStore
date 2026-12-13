import { verifiedIngramDestination, amazonDestination } from "@/lib/publishing-channels";
// Qualified Lulu product identities, 2026-12-09. Do not accept user-provided destinations.
import { directCommerceUrl, hasDirectCommerce } from "@/lib/direct-commerce";
import { getStoreProduct } from "@/lib/store-products";

const LULU_IDS: Record<string, string> = {
  "matriarch-bf1": "358275e0-e5a7-467d-8052-2aa72a9853d9",
  "uncrossed": "202b723a-3291-4cac-89a7-c461febf3125",
  "till-we-meet": "8a7ec2ff-de67-484f-854c-d03e7cb9cdd5",
  "who-are-we-book-one-the-record": "d8b832c3-6f2e-44e3-890f-1bd0777d6731",
  "the-seven-suns-of-the-vnari-a-world-awake-second-edition": "1da2d5a9-71ba-4d78-bd35-7db2d8ed7dab",
  "the-seven-suns-of-the-vnari-a-world-revealed-second-edition": "e191b418-a66a-48e4-a311-a2f05aa6be7c",
  "the-seven-suns-of-the-vnari-a-world-remembered-second-edition": "e3905c5c-07e3-4c96-903c-dbdb988ae65c",
  "who-are-we-book-two-the-human-ledger": "04519192-4cf0-464a-9a41-863e6db8dbea",
  "before-the-bullet-a-dream-observed": "13ddeb0c-1c42-4a02-9f4d-ce20520b6ad8",
  "the-resonance-method-second-edition": "c36f44ae-dc16-451e-86ad-99929d9c2186",
  "grounds-bed-stuy": "1fd61b1a-4d5b-48d2-bfc2-a32601be269b",
  "grounds-harlem": "2e105102-6127-43b3-a019-9d0d2dbf9bf1",
  "the-air-was-safe": "2fc771d6-ffc7-4421-b062-93f85aea265b",
  "what-we-keep": "ad1af7f6-f5b9-4bc4-858f-29c66efa43be",
  "before-the-bullet-the-means-they-feared": "4571577e-afab-488d-9a02-3fcfc68b4d54",
  "before-the-bullet-target-black-messiah": "86177b14-2b3c-45eb-bccd-774f925f1911",
  "among-the-reeds": "d8f6368d-8b30-47b0-a1c5-2fd2f3cc1572"
};
const DIRECT_SLUGS = new Set(["who-are-we-book-one-the-record", "who-are-we-book-two-the-human-ledger", "before-the-bullet-a-dream-observed", "before-the-bullet-the-means-they-feared", "the-resonance-method-second-edition", "grounds-harlem", "the-air-was-safe"]);

export function qualifiedPurchaseDestination(slug: string, surface: string): string | null {
  if (surface.includes("-amazon-")) return amazonDestination(slug, surface);
  if (!Object.prototype.hasOwnProperty.call(LULU_IDS, slug)) return null;
  if (surface === "book-ingram" || surface === "catalog-ingram") return verifiedIngramDestination(slug);
  if (surface === "book-direct" || surface === "catalog-direct") {
    return DIRECT_SLUGS.has(slug) && hasDirectCommerce(slug) ? directCommerceUrl(slug) : null;
  }
  if (surface !== "book" && surface !== "catalog") return null;
  const target = "https://svc.lulu.com/?items=" + LULU_IDS[slug];
  return getStoreProduct(slug)?.checkoutUrl === target ? target : null;
}

export function purchaseReferralUrl(slug: string, surface: "book" | "catalog", direct = false): string {
  const channel = surface + (direct ? "-direct" : "");
  const target = qualifiedPurchaseDestination(slug, channel);
  if (!target) return direct ? directCommerceUrl(slug) : getStoreProduct(slug)?.checkoutUrl || "/store/books/" + encodeURIComponent(slug);
  return "/store/api/purchase/" + encodeURIComponent(slug) + "/" + channel;
}
