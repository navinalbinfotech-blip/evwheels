import { VehicleCard } from "@/components/vehicle-card";
import { getVehiclesByCategory } from "@/lib/catalog";

export const metadata = {
  title: "Electric Cars in India",
  description: "Compare electric cars by range, battery, charging time, price and dealer availability."
};

export default async function EvCarsPage() {
  const cars = await getVehiclesByCategory(["SUV", "Car", "Hatchback"]);

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <h1 className="text-3xl font-bold">Electric cars in India</h1>
      <p className="mt-3 max-w-3xl text-road/70">
        SEO-ready category page for electric cars, SUVs and hatchbacks with filters planned for brand, budget, range and charging.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {cars.length ? cars.map((vehicle) => <VehicleCard key={vehicle.slug} vehicle={vehicle} />) : null}
      </div>
    </main>
  );
}
