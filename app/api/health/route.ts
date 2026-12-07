import { NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const health = await checkDatabaseHealth();
  return NextResponse.json(health, {
    status: health.status === "ok" ? 200 : 500,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
