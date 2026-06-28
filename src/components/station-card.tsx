import type { Station } from "@/lib/data";

export function StationCard({ station }: { station: Station }) {
  return (
    <article className="rounded border border-black/10 bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-leaf">{station.network}</p>
          <h3 className="mt-1 text-xl font-bold">{station.name}</h3>
        </div>
        <span className="rounded bg-sky px-3 py-1 text-xs font-bold text-road">{station.status}</span>
      </div>
      <p className="mt-3 text-sm leading-6 text-road/70">{station.address}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {station.connectors.map((connector) => (
          <span className="rounded border border-black/10 px-3 py-1 text-xs font-semibold" key={connector}>
            {connector}
          </span>
        ))}
      </div>
    </article>
  );
}
