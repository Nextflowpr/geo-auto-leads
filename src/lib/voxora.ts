export const brand = {
  name: "Voxora",
  description: "Turn text and images into extraordinary, ready-to-use 3D models.",
};
export const groups: Record<string, string[]> = {
  Products: [
    "3D Agent",
    "Mobile App",
    "Image to 3D",
    "Text to 3D",
    "AI Texturing",
    "AI Image Generator",
    "Animation",
    "Auto Rigging",
    "API",
    "MCP & Agents",
    "CLI",
  ],
  Solutions: ["3D Printing", "Game Development", "Product Design", "3D Animation", "Interior Design", "Film & VFX"],
  Community: ["Free 3D Models", "Showcase", "User Stories"],
  Resources: ["Blog", "Tutorials", "3D Glossary", "Customer Stories", "Docs", "Help Center", "Programs"],
  Shop: ["Free 3D Models", "3D Printing"],
};
export const slugify = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
export const pageMeta = (title: string, description: string) => [
  { title: `${title} | Voxora` },
  { name: "description", content: description },
  { property: "og:title", content: `${title} | Voxora` },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];
export function imageUploadError(type: string, size: number): string | null {
  if (!["image/png", "image/jpeg", "image/webp"].includes(type))
    return "Please choose a PNG, JPG or WebP image.";
  if (size > 20 * 1024 * 1024) return "Please choose an image smaller than 20 MB.";
  return null;
}
