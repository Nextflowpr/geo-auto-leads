import { createFileRoute } from "@tanstack/react-router";
import { Shell } from "@/components/voxora/shell";
import { Hero } from "@/components/voxora/hero";
import {
  AgentFeature,
  FinalCTA,
  GameFeature,
  ImageFeature,
  PrintingFeature,
  Testimonials,
  Trust,
  UsesAndStats,
} from "@/components/voxora/sections";
import { pageMeta } from "@/lib/voxora";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...pageMeta(
        "AI 3D Model Generator",
        "Turn your imagination into extraordinary 3D models. Explore Voxora’s text-to-3D, image-to-3D, printing and game-ready creative tools.",
      ),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Voxora",
          applicationCategory: "DesignApplication",
          operatingSystem: "Web",
          description: "AI 3D model generator theme preview.",
        }),
      },
    ],
  }),
  component: Index,
});
function Index() {
  return (
    <Shell>
      <main>
        <Hero />
        <Trust />
        <ImageFeature />
        <AgentFeature />
        <PrintingFeature />
        <GameFeature />
        <UsesAndStats />
        <Testimonials />
        <FinalCTA />
      </main>
    </Shell>
  );
}
