// Fixed, title-specific destinations; no user-supplied redirect URL.
export const verifiedIngramSlug = "before-the-bullet-target-black-messiah";
const ingramDestination = "https://shop.ingramspark.com/b/084?params=RKYnzt5QU60MkKeAdl2VGUzQxClHzxYGly81oVqQnLS";
export function verifiedIngramDestination(slug: string): string | null {
  return slug === verifiedIngramSlug ? ingramDestination : null;
}
export function ingramReferral(slug: string, surface: "book" | "catalog"): string | null {
  return verifiedIngramDestination(slug) ? "/store/api/purchase/" + encodeURIComponent(slug) + "/" + surface + "-ingram" : null;
}
