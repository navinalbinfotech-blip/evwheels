import { NextResponse } from "next/server";
import { getPublicConfigStatus } from "@/lib/env";

export function GET() {
  const config = getPublicConfigStatus();

  return NextResponse.json({
    ok: config.ok,
    missing: config.missing,
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || null,
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
    supabaseUrlConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    supabaseAnonKeyConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    googleMapsConfigured: Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY)
  });
}
