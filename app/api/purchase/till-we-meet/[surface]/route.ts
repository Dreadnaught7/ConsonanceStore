import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const CHECKOUT = "https://svc.lulu.com/?items=8a7ec2ff-de67-484f-854c-d03e7cb9cdd5";

export function GET(_request: NextRequest, { params }: { params: { surface: string } }) {
  if (!["catalog", "book"].includes(params.surface)) {
    return new NextResponse(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  return new NextResponse(null, {
    status: 302,
    headers: { Location: CHECKOUT, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" },
  });
}
