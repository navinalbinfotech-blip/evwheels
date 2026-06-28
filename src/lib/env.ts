const requiredPublicEnv = ["NEXT_PUBLIC_SITE_URL", "NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY"] as const;

export function getMissingPublicEnv() {
  return requiredPublicEnv.filter((key) => !process.env[key]);
}

export function getPublicConfigStatus() {
  const missing = getMissingPublicEnv();

  return {
    ok: missing.length === 0,
    missing
  };
}
