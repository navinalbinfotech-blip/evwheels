import { StationCard } from "@/components/station-card";
import { getStationsByCity } from "@/lib/catalog";

type StationCityPageProps = {
  params: {
    city: string;
  };
};

export function generateMetadata({ params }: StationCityPageProps) {
  const city = titleCase(params.city);
  return {
    title: `EV Charging Stations in ${city}`,
    description: `Find EV charging stations in ${city} by connector type, network, availability and amenities.`
  };
}

export default async function StationCityPage({ params }: StationCityPageProps) {
  const city = titleCase(params.city);
  const stations = await getStationsByCity(params.city);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <h1 className="text-3xl font-bold">EV charging stations in {city}</h1>
      <p className="mt-3 max-w-3xl text-road/70">
        Map integration will load here after the Google Maps key is configured. The data model already supports connector filters,
        availability, network and amenities.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {stations.map((station) => (
          <StationCard key={station.slug} station={station} />
        ))}
      </div>
    </main>
  );
}

function titleCase(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(" ");
}
