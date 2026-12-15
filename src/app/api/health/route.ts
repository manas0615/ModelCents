import { NextResponse } from "next/server";
import { createHealthPayload } from "@/lib/health";

export const dynamic = "force-dynamic";

export function GET() {
  const payload = createHealthPayload();

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
