import { VehicleCard } from "@/components/vehicle-card";
import { getVehiclesByCategory } from "@/lib/catalog";

export const metadata = {
  title: "Electric Scooters in India",
  description: "Find and compare electric scooters by price, range, battery capacity and charging time."
};

export default async function EvScootersPage() {
  const scooters = await getVehiclesByCategory(["Scooter", "Motorcycle"]);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <h1 className="text-3xl font-bold">Electric scooters in India</h1>
      <p className="mt-3 max-w-3xl text-road/70">
        Scooter listings will support price bands, range filters, dealer leads and comparison pages.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {scooters.length ? scooters.map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} />) : null}
      </div>
    </main>
  );
}
