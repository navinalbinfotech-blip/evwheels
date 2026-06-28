import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: {
    default: "EVWheelz | Electric Vehicles, Charging Stations and EV Dealers",
    template: "%s | EVWheelz"
  },
  description:
    "EVWheelz helps Indian buyers compare electric cars, scooters, bikes, batteries, accessories and charging stations.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://evwheelz.in")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
