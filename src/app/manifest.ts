import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EVWheelz",
    short_name: "EVWheelz",
    description: "Electric vehicle marketplace and charging station finder for India.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7faf9",
    theme_color: "#167a5b",
    categories: ["shopping", "navigation", "business"],
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml"
      }
    ]
  };
}
