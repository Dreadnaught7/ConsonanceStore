import { NextRequest, NextResponse } from "next/server";
import { qualifiedPurchaseDestination } from "@/lib/purchase-referrals";

export const dynamic = "force-dynamic";
export function GET(_request: NextRequest, { params }: { params: { slug: string; surface: string } }) {
  const target = qualifiedPurchaseDestination(params.slug, params.surface);
  if (!target) return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  return new NextResponse(null, { status: 302, headers: {
    Location: target, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer"
  } });
}
