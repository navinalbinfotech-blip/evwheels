import { featuredStations, featuredVehicles, type Station, type Vehicle } from "@/lib/data";
import { createSupabaseServerClient } from "@/lib/supabase-server";

type VehicleRow = {
  slug: string;
  model_name: string;
  variant_name: string | null;
  category: string;
  ex_showroom_price: number | string;
  battery_kwh: number | string | null;
  range_arai_km: number | null;
  range_realworld_km: number | null;
  dc_charge_time_min: number | null;
  vehicle_brands: {
    name: string;
  } | null;
};

type StationRow = {
  name: string;
  slug: string;
  address: string;
  status: string;
  charge_networks: {
    name: string;
  } | null;
  station_connectors: Array<{
    connector_type: string;
  }> | null;
};

export async function getFeaturedVehicles(): Promise<Vehicle[]> {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return featuredVehicles;
  }

  const { data, error } = await supabase
    .from("vehicles")
    .select("slug, model_name, variant_name, category, ex_showroom_price, battery_kwh, range_arai_km, range_realworld_km, dc_charge_time_min, vehicle_brands(name)")
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(6)
    .returns<VehicleRow[]>();

  if (error || !data?.length) {
    return featuredVehicles;
  }

  return data.map(mapVehicleRow);
}

export async function getVehiclesByCategory(categories: string[]): Promise<Vehicle[]> {
  const vehicles = await getFeaturedVehicles();
  const allowed = new Set(categories.map((category) => category.toLowerCase()));

  return vehicles.filter((vehicle) => allowed.has(vehicle.category.toLowerCase()));
}

export async function getStationsByCity(citySlug: string): Promise<Station[]> {
  const supabase = createSupabaseServerClient();

  if (!supabase) {
    return featuredStations;
  }

  const { data, error } = await supabase
    .from("ev_stations")
    .select("name, slug, address, status, charge_networks(name), station_connectors(connector_type), cities!inner(slug)")
    .eq("status", "active")
    .eq("cities.slug", citySlug)
    .order("created_at", { ascending: false })
    .limit(12)
    .returns<StationRow[]>();

  if (error || !data?.length) {
    return featuredStations;
  }

  return data.map(mapStationRow);
}

function mapVehicleRow(row: VehicleRow): Vehicle {
  const model = [row.model_name, row.variant_name].filter(Boolean).join(" ");

  return {
    brand: row.vehicle_brands?.name || "EV",
    model,
    slug: row.slug,
    category: row.category,
    price: Number(row.ex_showroom_price),
    rangeKm: row.range_realworld_km || row.range_arai_km || 0,
    batteryKwh: Number(row.battery_kwh || 0),
    dcChargeMin: row.dc_charge_time_min || 0
  };
}

function mapStationRow(row: StationRow): Station {
  return {
    name: row.name,
    slug: row.slug,
    network: row.charge_networks?.name || "Charging Network",
    address: row.address,
    status: row.status === "active" ? "Open" : "Maintenance",
    connectors: row.station_connectors?.map((connector) => connector.connector_type) || []
  };
}
