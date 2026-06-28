import Link from "next/link";
import { formatInr } from "@/lib/format";
import type { Vehicle } from "@/lib/data";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="rounded border border-black/10 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-leaf">{vehicle.brand}</p>
          <h3 className="mt-1 text-xl font-bold">{vehicle.model}</h3>
        </div>
        <span className="rounded bg-mint px-3 py-1 text-xs font-bold text-leaf">{vehicle.category}</span>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="text-road/60">Range</dt>
          <dd className="font-bold">{vehicle.rangeKm} km</dd>
        </div>
        <div>
          <dt className="text-road/60">Battery</dt>
          <dd className="font-bold">{vehicle.batteryKwh} kWh</dd>
        </div>
        <div>
          <dt className="text-road/60">Price</dt>
          <dd className="font-bold">{formatInr(vehicle.price)}</dd>
        </div>
        <div>
          <dt className="text-road/60">Charge</dt>
          <dd className="font-bold">{vehicle.dcChargeMin} min</dd>
        </div>
      </dl>
      <Link className="focus-ring mt-5 inline-flex rounded bg-ink px-4 py-2 text-sm font-semibold text-white" href={`/ev-cars/${vehicle.slug}`}>
        View details
      </Link>
    </article>
  );
}
