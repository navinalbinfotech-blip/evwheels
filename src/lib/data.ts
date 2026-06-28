export type Vehicle = {
  brand: string;
  model: string;
  slug: string;
  category: string;
  price: number;
  rangeKm: number;
  batteryKwh: number;
  dcChargeMin: number;
};

export type Station = {
  name: string;
  slug: string;
  network: string;
  address: string;
  status: "Open" | "Busy" | "Maintenance";
  connectors: string[];
};

export const launchMetrics = [
  { label: "MVP modules", value: "7", note: "Listings, stations, accounts, dealer portal, admin, reviews and leads." },
  { label: "Break-even target", value: "6 mo", note: "Dealer subscriptions, sponsored listings and lead packages." },
  { label: "Infra target", value: "Hostinger", note: "Ubuntu VPS with Supabase as the managed PostgreSQL backend." }
];

export const featuredVehicles: Vehicle[] = [
  {
    brand: "Tata",
    model: "Nexon EV Long Range",
    slug: "tata-nexon-ev-long-range",
    category: "SUV",
    price: 1499000,
    rangeKm: 465,
    batteryKwh: 40.5,
    dcChargeMin: 56
  },
  {
    brand: "MG",
    model: "ZS EV",
    slug: "mg-zs-ev",
    category: "SUV",
    price: 1898000,
    rangeKm: 461,
    batteryKwh: 50.3,
    dcChargeMin: 60
  },
  {
    brand: "Ather",
    model: "Rizta Z",
    slug: "ather-rizta-z",
    category: "Scooter",
    price: 144999,
    rangeKm: 160,
    batteryKwh: 3.7,
    dcChargeMin: 0
  }
];

export const featuredStations: Station[] = [
  {
    name: "Ather Grid Indiranagar",
    slug: "ather-grid-indiranagar",
    network: "Ather Grid",
    address: "Indiranagar, Bengaluru, Karnataka",
    status: "Open",
    connectors: ["Type2", "Fast AC"]
  },
  {
    name: "Tata Power Koramangala",
    slug: "tata-power-koramangala",
    network: "Tata Power EZ Charge",
    address: "Koramangala, Bengaluru, Karnataka",
    status: "Busy",
    connectors: ["CCS2", "Bharat DC"]
  },
  {
    name: "ChargeZone HSR Layout",
    slug: "chargezone-hsr-layout",
    network: "ChargeZone",
    address: "HSR Layout, Bengaluru, Karnataka",
    status: "Open",
    connectors: ["CCS2", "Type2"]
  }
];
