import Link from "next/link";

const navItems = [
  { href: "/ev-cars", label: "EV Cars" },
  { href: "/ev-scooters", label: "Scooters" },
  { href: "/ev-stations/bangalore", label: "Stations" },
  { href: "/dealers", label: "Dealers" },
  { href: "/admin", label: "Admin" }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link className="focus-ring text-xl font-black text-leaf" href="/">
            EVWheelz
          </Link>
          <nav className="hidden items-center gap-5 text-sm font-semibold text-road md:flex">
            {navItems.map((item) => (
              <Link className="focus-ring rounded px-1 py-1 hover:text-leaf" href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Link className="focus-ring rounded bg-leaf px-4 py-2 text-sm font-semibold text-white" href="/dealers">
            List inventory
          </Link>
        </div>
      </header>
      {children}
      <footer className="border-t border-black/5 bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 text-sm text-white/70 md:grid-cols-3 md:px-8">
          <p>EVWheelz is built for EV discovery, dealer leads and charging station visibility.</p>
          <p>Production target: Hostinger VPS, Supabase, Cloudflare, PM2/Nginx.</p>
          <p className="md:text-right">MVP baseline v0.1</p>
        </div>
      </footer>
    </>
  );
}
