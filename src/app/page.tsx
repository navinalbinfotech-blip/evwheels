import Link from "next/link";
import { StatCard } from "@/components/stat-card";
import { VehicleCard } from "@/components/vehicle-card";
import { StationCard } from "@/components/station-card";
import { getFeaturedVehicles, getStationsByCity } from "@/lib/catalog";
import { launchMetrics } from "@/lib/data";

export default async function HomePage() {
  const [vehicles, stations] = await Promise.all([getFeaturedVehicles(), getStationsByCity("bangalore")]);

  return (
    <main>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-16">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-signal">
              EV marketplace for India
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
              Compare EVs, find charging stations, and connect with verified dealers.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">
              EVWheelz brings electric cars, scooters, charging locations, dealer leads,
              EMI tools and ownership guides into one SEO-ready platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="focus-ring rounded bg-signal px-5 py-3 font-semibold text-ink" href="/ev-cars">
                Browse EV cars
              </Link>
              <Link className="focus-ring rounded border border-white/30 px-5 py-3 font-semibold" href="/ev-stations/bangalore">
                Find stations
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
            {launchMetrics.map((metric) => (
              <StatCard key={metric.label} {...metric} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">Featured electric vehicles</h2>
            <p className="mt-2 text-road/70">Launch data placeholders ready for Supabase content.</p>
          </div>
          <Link className="font-semibold text-leaf" href="/compare">
            Compare models
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {vehicles.slice(0, 3).map((vehicle) => (
            <VehicleCard key={vehicle.slug} vehicle={vehicle} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Charging stations</h2>
              <p className="mt-2 text-road/70">City and map views are structured for Google Maps integration.</p>
            </div>
            <Link className="font-semibold text-leaf" href="/ev-stations/bangalore">
              Open map
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {stations.slice(0, 3).map((station) => (
              <StationCard key={station.slug} station={station} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
