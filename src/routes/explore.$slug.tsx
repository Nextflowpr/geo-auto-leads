import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Box, Code2, Mail, Printer, Sparkles } from "lucide-react";
import { Shell } from "@/components/voxora/shell";
import { Scene, CreateButton } from "@/components/voxora/creator";
import { Button } from "@/components/ui/button";
import { groups, pageMeta, slugify } from "@/lib/voxora";
const extras = [
  "Enterprise",
  "Games",
  "Contact Sales",
  "Voxora vs. Meshy",
  "Voxora vs. Tripo",
  "Voxora vs. Spline",
  "Blender",
  "Unity",
  "Unreal Engine",
  "Godot",
  "Education",
  "Affiliate Program",
  "Creator Program",
  "Film & VFX",
  "Interior Design",
  "Industrial Design",
  "VR / AR",
  "Trust Center",
  "Terms",
  "Privacy",
  "Acceptable Use",
  "Cookie Policy",
  "Instagram",
  "YouTube",
  "GitHub",
  "Discord",
  "Email",
];
const all = [...Object.values(groups).flat(), ...extras];
const descriptions: Record<string, string> = {
  "image-to-3d": "Give your sketches, photos, and concepts a whole new dimension.",
  "text-to-3d": "A few words. A whole new world. Bring the ideas in your head to life.",
  "3d-agent": "Your creative co-pilot, right at home on your desktop.",
  "3d-printing": "Turn your next great idea into something you can hold.",
  "game-development": "Build worlds, not backlogs. Create assets for your next great game.",
  "contact-sales": "Tell us what you want to build. Let’s find your next dimension.",
  enterprise: "Bring a new dimension of creativity to your entire team.",
  "mcp-agents": "Bring 3D creation into the AI tools you already use.",
  tutorials: "From your first prompt to your next masterpiece.",
  showcase: "A collection of possibilities, made for your imagination.",
  "free-3d-models": "Find a spark of inspiration in the sample model collection.",
};
export const Route = createFileRoute("/explore/$slug")({
  loader: ({ params }) => {
    const name = all.find((n) => slugify(n) === params.slug);
    if (!name) throw notFound();
    return {
      name,
      description:
        descriptions[params.slug] ??
        `Explore ${name.toLowerCase()} with Voxora’s 3D creative workflow.`,
    };
  },
  head: ({ loaderData }) => ({
    meta: pageMeta(
      loaderData?.name ?? "Page unavailable",
      loaderData?.description ?? "This Voxora page is unavailable.",
    ),
  }),
  component: Explore,
});
function Explore() {
  const { name, description } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const [submitted, setSubmitted] = useState(false);
  const legal = ["terms", "privacy", "acceptable-use", "cookie-policy", "trust-center"].includes(
    slug,
  );
  const agent = ["mcp-agents", "cli", "api", "3d-agent"].includes(slug);
  return (
    <Shell>
      <main className="resource-page">
        <div className="site-container">
          <Link to="/" className="text-xs text-muted-foreground">
            Voxora <span className="mx-2">/</span> {name}
          </Link>
          <p className="eyebrow mt-10">A NEW DIMENSION OF POSSIBILITY</p>
          <h1>
            {name}
            <span className="text-primary-glow">.</span>
          </h1>
          <p className="section-copy text-base">{description}</p>
          {slug === "contact-sales" ? (
            <form
              className="grid gap-4 max-w-xl mt-10"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <label className="grid gap-2 text-xs">
                Your name
                <input required className="border bg-card rounded-md p-3" autoComplete="name" />
              </label>
              <label className="grid gap-2 text-xs">
                Work email
                <input
                  required
                  type="email"
                  className="border bg-card rounded-md p-3"
                  autoComplete="email"
                />
              </label>
              <label className="grid gap-2 text-xs">
                What would you like to create?
                <textarea required className="border bg-card rounded-md p-3 min-h-32" />
              </label>
              <Button type="submit" variant="premium">
                Contact the Voxora team <ArrowRight />
              </Button>
              {submitted && (
                <p role="status" className="text-cyan text-xs">
                  Your form is ready. This theme is not connected to email delivery; no message has
                  been sent.
                </p>
              )}
            </form>
          ) : legal ? (
            <div className="max-w-2xl mt-10 space-y-7">
              <h2 className="text-2xl">{name} information</h2>
              <p className="section-copy">
                Voxora is currently a design theme preview. No AI service, account creation, paid
                subscription or newsletter service is active.
              </p>
              <h3 className="text-lg">Your information in this preview</h3>
              <p className="section-copy">
                Selected images remain in your browser and are not uploaded to a generation service.
                Form submissions are previews only. Uploaded images are released when you leave the
                page.
              </p>
              <h3 className="text-lg">Before a real launch</h3>
              <p className="section-copy">
                Final product terms, privacy notices and acceptable-use policies must be reviewed
                and published before enabling a live service. ISO 27001 and SOC 2 certification are
                not claimed.
              </p>
              <Button variant="outline" asChild>
                <Link to="/explore/$slug" params={{ slug: "contact-sales" }}>
                  Contact us <Mail />
                </Link>
              </Button>
            </div>
          ) : agent ? (
            <div className="feature-grid mt-12">
              <div>
                <div className="terminal">
                  <div className="workspace-bar">
                    <Code2 className="size-4" />
                    Voxora agent setup · sample command
                  </div>
                  <code>npx @voxora/mcp@latest setup</code>
                </div>
                <div className="feature-points">
                  <span>
                    <Sparkles />
                    Text-to-3D in your creative workflow
                  </span>
                  <span>
                    <Box />
                    Model and texture exploration
                  </span>
                  <span>
                    <Code2 />
                    Agent-friendly creation tools
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  The command and desktop app are illustrative. No package, API or desktop download
                  is available from this theme.
                </p>
              </div>
              <Scene />
            </div>
          ) : (
            <>
              <div className="resource-grid">
                {[
                  {
                    title: "Imagine something new",
                    text: "Start with a simple idea, a sketch, or a photo. Give your imagination a new dimension.",
                    icon: Sparkles,
                  },
                  {
                    title: "Make it your own",
                    text: "Explore materials, inspect geometry, and find the perfect style for your creative project.",
                    icon: Box,
                  },
                  {
                    title: "Take it into your world",
                    text: "Build for games, design, learning, or 3D printing. Your next creation starts with you.",
                    icon: Printer,
                  },
                ].map((item) => (
                  <article className="feature-card" key={item.title}>
                    <item.icon className="text-primary-glow size-6" />
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
              <div className="feature-grid mt-14">
                <div>
                  <h2 className="text-3xl mb-5">See your ideas from a new angle.</h2>
                  <p className="section-copy">
                    Explore our interactive sample model, then return to the creator to try an image
                    or describe your idea.
                  </p>
                  <div className="mt-7">
                    <CreateButton />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-5">
                    This is a theme preview. Live product services and integrations are not
                    connected.
                  </p>
                </div>
                <Scene />
              </div>
            </>
          )}
        </div>
      </main>
    </Shell>
  );
}
