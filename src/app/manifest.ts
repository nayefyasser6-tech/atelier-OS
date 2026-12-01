import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Atelier OS",
    short_name: "Atelier OS",
    description: "نظام إدارة مشاغل ومعامل الخياطة",
    start_url: "/workspace",
    display: "standalone",
    background_color: "#FEFAF3",
    theme_color: "#84A282",
    orientation: "portrait",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-192.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}