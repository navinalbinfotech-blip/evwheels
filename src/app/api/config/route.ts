import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || null,
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
    supabaseUrlConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
    supabaseAnonKeyConfigured: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY),
    googleMapsConfigured: Boolean(process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY)
  });
}
