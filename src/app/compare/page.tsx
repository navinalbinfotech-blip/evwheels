import { getFeaturedVehicles } from "@/lib/catalog";
import { formatInr } from "@/lib/format";

export const metadata = {
  title: "Compare Electric Vehicles",
  description: "Compare EV models side by side by price, range, battery and charging time."
};

export default async function ComparePage() {
  const vehicles = await getFeaturedVehicles();

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 md:px-8">
      <h1 className="text-3xl font-bold">Compare electric vehicles</h1>
      <div className="mt-8 overflow-x-auto rounded border border-black/10 bg-white">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-mint">
            <tr>
              <th className="p-4">Model</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Range</th>
              <th className="p-4">Battery</th>
              <th className="p-4">DC charge</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((vehicle) => (
              <tr className="border-t border-black/10" key={vehicle.slug}>
                <td className="p-4 font-bold">{vehicle.brand} {vehicle.model}</td>
                <td className="p-4">{vehicle.category}</td>
                <td className="p-4">{formatInr(vehicle.price)}</td>
                <td className="p-4">{vehicle.rangeKm} km</td>
                <td className="p-4">{vehicle.batteryKwh} kWh</td>
                <td className="p-4">{vehicle.dcChargeMin || "NA"} min</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
