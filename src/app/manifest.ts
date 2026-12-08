import type { MetadataRoute } from "next";
import { person } from "@/data/profile";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${person.name} — ${person.title}`,
    short_name: person.name,
    description: person.description,
    start_url: "/",
    display: "standalone",
    background_color: "#040a12",
    theme_color: "#040a12",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
