export default function manifest() {
  return {
    name: "Grimoire – Local-First Personal Device Mesh",
    short_name: "Grimoire",
    description:
      "Local-first personal device mesh for secure file transfer, clipboard sync, and local media streaming without cloud dependency.",

    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0f0f12",
    theme_color: "#0f0f12",
    lang: "en",
    dir: "ltr",

    categories: [
      "productivity",
      "utilities",
      "security",
      "networking"
    ],

    icons: [
      {
        src: "/icon-256.png",
        sizes: "256x256",
        type: "image/png",
        purpose: "any"
      }
    ]
  };
}

