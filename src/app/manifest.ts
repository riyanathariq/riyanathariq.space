import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Muhammad Riyan Athariq",
    short_name: "Riyan Athariq",
    description:
      "Official site of Muhammad Riyan Athariq (Riyan) — Backend Engineer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    lang: "en",
  };
}
