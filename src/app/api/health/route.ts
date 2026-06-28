import { NextResponse } from "next/server";
import { getPublicConfigStatus } from "@/lib/env";

export function GET() {
  const config = getPublicConfigStatus();

  return NextResponse.json({
    status: config.ok ? "ok" : "degraded",
    service: "evwheelz-platform",
    environment: process.env.NODE_ENV || "unknown",
    missingConfig: config.missing,
    timestamp: new Date().toISOString()
  }, { status: config.ok ? 200 : 503 });
}
