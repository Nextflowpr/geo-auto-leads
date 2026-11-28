import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Box,
  Check,
  CheckCheck,
  ChevronRight,
  Code2,
  Copy,
  Cuboid,
  Gamepad2,
  GraduationCap,
  Layers,
  Monitor,
  Printer,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  WandSparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CreateButton, Scene } from "./creator";
import robot from "@/assets/voxora-robot.asset.json";
import hero from "@/assets/voxora-hero.asset.json";
import { slugify } from "@/lib/voxora";
import { CountUp, Marquee, SpotlightCard } from "@/components/motion/primitives";
export function Comparison({ repair = false }: { repair?: boolean }) {
  const [value, setValue] = useState(50);
  return (
    <div className="workspace">
      <div className="workspace-bar">
        <i className="dot" />
        <i className="dot" />
        <i className="dot" />
        <span className="mx-auto">{repair ? "voxora / print studio" : "voxora / image to 3d"}</span>
        <Box className="size-3" />
      </div>
      <div className="workspace-body" style={{ "--comparison": `${value}%` } as CSSProperties}>
        <img src={robot.url} alt="Generated explorer robot" loading="lazy" />
        <img
          className="comparison-overlay"
          src={robot.url}
          alt="Monochrome concept comparison"
          loading="lazy"
        />
        <div className="comparison-rule" />
        <div className="comparison-handle">
          <ArrowLeftRight className="size-4" />
        </div>
        <input
          className="comparison-input"
          type="range"
          min="0"
          max="100"
          value={value}
          aria-label={repair ? "Compare before and after repair" : "Compare concept and 3D model"}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        <span className="absolute left-3 bottom-3 text-[9px] bg-card/80 border rounded px-2 py-1">
          {repair ? "Before repair" : "2D concept"}
        </span>
        <span className="absolute right-3 bottom-3 text-[9px] bg-card/80 border rounded px-2 py-1">
          {repair ? "Print-ready" : "3D model"}
        </span>
      </div>
      <div className="workspace-caption">
        <span className="flex items-center gap-1">
          <Check className="size-3 text-success" />{" "}
          {repair ? "Watertight mesh" : "Generation complete"}
        </span>
        <span>{repair ? "STL · 3MF · OBJ" : "12.4k polygons · PBR ready"}</span>
      </div>
    </div>
  );
}
function More({ name }: { name: string }) {
  return (
    <Button variant="ghost" className="text-xs" asChild>
      <Link to="/explore/$slug" params={{ slug: slugify(name) }}>
        Learn more <ArrowRight />
      </Link>
    </Button>
  );
}
export function Trust() {
  return (
    <section className="trust-band trust-next" id="trusted-by">
      <div className="site-container">
        <p className="trust-copy">FROM FIRST-TIME CREATORS TO WORLD-CLASS TEAMS</p>
        <Marquee>
          <div className="logo-row" aria-label="Compatible creative tools">
            <span>◈ Unity</span>
            <span>
              UNREAL<span className="text-[9px] block">ENGINE</span>
            </span>
            <span>◉ blender</span>
            <span>▱ NVIDIA</span>
            <span>Adobe</span>
            <span>◈ Godot</span>
          </div>
        </Marquee>
        <Marquee reverse>
          <div className="logo-row" aria-label="More compatible creative tools">
            {["Bambu Studio", "Maya", "Creality Print", "OrcaSlicer", "Cura", "Snapmaker", "Elegoo", "Lychee"].map((name) => <span key={name}>{name}</span>)}
          </div>
        </Marquee>
        <div className="ratings">
          <span>
            <b>G2</b> <span className="stars">★★★★★</span> 4.8 / 5
          </span>
          <span>
            <b className="text-success">★</b> Trustpilot <span className="stars">★★★★★</span> 4.8 /
            5
          </span>
        </div>
      </div>
    </section>
  );
}
export function ImageFeature() {
  return (
    <section className="section">
      <div className="site-container feature-grid">
        <div>
          <p className="eyebrow flex gap-2 items-center">
            <ScanLine className="size-3" />
            IMAGE TO 3D
          </p>
          <h2>
            One image.
            <br />
            Infinite <span className="gradient-text">possibilities.</span>
          </h2>
          <p className="section-copy">
            Your sketches, photos, and wildest concepts deserve another dimension. Turn any image
            into a beautifully detailed 3D model — in seconds, not days.
          </p>
          <div className="feature-points">
            <span>
              <Check />
              Incredible detail. Faithful to your vision.
            </span>
            <span>
              <Check />
              Production-ready geometry and PBR textures.
            </span>
            <span>
              <Check />
              From first idea to your favorite 3D tool.
            </span>
          </div>
          <div className="feature-actions">
            <CreateButton />
            <More name="Image to 3D" />
          </div>
        </div>
        <Comparison />
      </div>
    </section>
  );
}
export function AgentFeature() {
  const [copied, setCopied] = useState(false);
  const command = "npx @voxora/mcp@latest setup";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <section className="terminal-section">
      <div className="site-container terminal-grid">
        <div>
          <p className="eyebrow">YOUR WORKFLOW, SUPERCHARGED</p>
          <h2>
            Meet your new <span className="gradient-text">3D co-pilot.</span>
          </h2>
          <p className="section-copy text-xs">
            Use Voxora in your AI agent. Bring 3D creation right into the tools you already love.
          </p>
          <div className="tool-chips">
            {["◈ Claude Code", "⌘ Cursor", "◎ Codex"].map((s) => (
              <span className="tool-chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="terminal">
            <div className="workspace-bar">
              <i className="dot" />
              <i className="dot" />
              <i className="dot" />
              <span className="ml-3">Terminal</span>
              <Button
                variant="ghost"
                size="sm"
                className="ml-auto h-5 text-[9px]"
                onClick={copy}
                aria-label="Copy MCP setup command"
              >
                {copied ? <Check /> : <Copy />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>
            <code>
              <span className="text-muted-foreground"># Bring 3D to your AI workflow</span>
              <br />
              <span className="text-coral">$</span> {command}
            </code>
          </div>
          <div className="flex gap-5 mt-4 text-[10px] text-muted-foreground">
            <Link to="/explore/$slug" params={{ slug: "mcp-agents" }}>
              MCP setup guide <span className="text-primary">↗</span>
            </Link>
            <Link to="/explore/$slug" params={{ slug: "showcase" }}>
              See what agents build <span className="text-primary">↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export function PrintingFeature() {
  const [tab, setTab] = useState(0);
  const tabs = ["Printability Check", "AI Auto-Repair", "Multi-color Printing", "Auto Split"];
  const details = [
    ["Watertight", "Yes ✓", "Volume", "128 cm³", "Holes", "0", "Non-manifold", "0"],
    ["Repair status", "Complete ✓", "Open edges", "0", "Flipped normals", "0", "Disconnected", "0"],
    ["Color regions", "4", "Palette", "CMYK", "Material", "PLA", "Format", "3MF"],
    ["Parts", "4", "Connectors", "Included ✓", "Largest part", "90 mm", "Assembly", "Snap fit"],
  ];
  const values = details[tab] ?? [];
  return (
    <section className="section">
      <div className="site-container">
        <div className="feature-grid reverse">
          <div>
            <Comparison repair />
            <div className="check-grid feature-card">
              {Array.from({ length: 4 }, (_, i) => (
                <span key={i}>
                  {values[i * 2]}
                  <b>{values[i * 2 + 1]}</b>
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow flex gap-2 items-center">
              <Printer className="size-3" />
              MADE FOR THE REAL WORLD
            </p>
            <h2>
              Born printable.
              <br />
              <span className="gradient-text">Not patched.</span>
            </h2>
            <p className="section-copy">
              From a spark of imagination to something you can hold. Create clean, watertight models
              that are ready for your printer, right out of Voxora.
            </p>
            <div className="print-tabs" role="tablist" aria-label="Printing capabilities">
              {tabs.map((t, i) => (
                <Button
                  key={t}
                  role="tab"
                  aria-selected={i === tab}
                  variant="glass"
                  data-active={i === tab}
                  onClick={() => setTab(i)}
                >
                  {t}
                </Button>
              ))}
            </div>
            <div className="tool-chips">
              {["3MF", "STL", "OBJ", "FDM + Resin"].map((s) => (
                <span className="tool-chip" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="feature-actions">
              <CreateButton>Bring Your Ideas to Life</CreateButton>
            </div>
            <p className="text-[10px] text-muted-foreground mt-5">
              Made to share on MakerWorld, Printables & Thingiverse.
            </p>
            <Link
              to="/explore/$slug"
              params={{ slug: "3d-printing" }}
              className="flex items-center gap-3 border-t mt-6 pt-5 text-xs"
            >
              <Box className="text-coral size-6" />
              <span>
                No printer? We’ll bring it to life for you.
                <br />
                <span className="text-muted-foreground text-[10px]">
                  Explore print & ship <span className="text-primary">↗</span>
                </span>
              </span>
            </Link>
          </div>
        </div>
        <div className="slicer-row">
          {[
            "Bambu Studio",
            "Creality Print",
            "OrcaSlicer",
            "Cura",
            "Snapmaker",
            "Elegoo",
            "Lychee",
          ].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
export function GameFeature() {
  const [map, setMap] = useState("Full Quality"),
    [wire, setWire] = useState(false),
    [poly, setPoly] = useState(32),
    [motion, setMotion] = useState("Idle");
  return (
    <section className="section game-section">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">LESS ASSET GRIND. MORE GAME TIME.</p>
          <h2>
            Your next game starts
            <br />
            with <span className="gradient-text">one great idea.</span>
          </h2>
          <p className="section-copy">
            Build worlds, not backlogs. Create game-ready assets with stunning textures, clean
            topology, and a little bit of magic.
          </p>
        </div>
        <div className="game-grid">
          <div className="workspace">
            <div className="workspace-bar">
              <Box className="size-3" />
              <span>Explorer_01.glb</span>
              <span className="ml-auto text-success">● PBR ready</span>
            </div>
            <Scene mode={map} wireframe={wire} detail={poly} />
            <div className="render-controls" role="tablist" aria-label="Render maps">
              {["Full Quality", "Albedo", "Metalness", "Roughness", "Normals"].map((s) => (
                <Button
                  role="tab"
                  aria-selected={map === s}
                  data-active={map === s}
                  key={s}
                  variant="ghost"
                  onClick={() => setMap(s)}
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>
          <div className="game-side">
            <SpotlightCard className="feature-card">
              <div className="flex justify-between">
                <WandSparkles className="text-coral size-6" />
                <span className="tool-chip">600+ motions</span>
              </div>
              <h3>Ready. Rig. Action.</h3>
              <p>
                Give your characters a life of their own with automatic rigging and a world of
                motion presets.
              </p>
              <div className="tool-chips">
                {["Idle", "Walk", "Dance"].map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={motion === s ? "secondary" : "ghost"}
                    className="text-[10px]"
                    onClick={() => setMotion(s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
              <div className="text-[10px] text-primary-glow mt-2">
                {motion} preset selected · sample animation library
              </div>
            </SpotlightCard>
            <SpotlightCard className="feature-card">
              <Layers className="text-cyan size-6" />
              <h3>Less poly. More possibility.</h3>
              <p>
                Keep your style. Lose the weight. Dial in the perfect level of detail for your game.
              </p>
              <label className="flex justify-between text-[10px] mt-4" htmlFor="polycount">
                <span>Mesh detail</span>
                <span className="text-cyan">{(poly * poly * 12).toLocaleString()} polys</span>
              </label>
              <input
                id="polycount"
                type="range"
                min="8"
                max="48"
                step="8"
                value={poly}
                onChange={(e) => setPoly(Number(e.target.value))}
                className="w-full mt-3 accent-primary"
              />
              <Button
                variant="ghost"
                size="sm"
                className="text-[10px] mt-2"
                aria-pressed={wire}
                onClick={() => setWire(!wire)}
              >
                <Cuboid />
                {wire ? "Show solid" : "Show wireframe"}
              </Button>
            </SpotlightCard>
          </div>
        </div>
        <div className="slicer-row">
          {["Unity", "Unreal Engine", "Godot", "Blender", "Maya"].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <div className="flex justify-center tool-chips mt-2">
          {["FBX", "GLB", "OBJ", "USDZ"].map((s) => (
            <span key={s} className="tool-chip">
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
export function UsesAndStats() {
  return (
    <section className="section">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">A NEW DIMENSION FOR EVERY IDEA</p>
          <h2>
            There’s a world of ways <span className="gradient-text">to create.</span>
          </h2>
        </div>
        <div className="use-cases">
          {[
            [Monitor, "Interior Design"],
            [Box, "Industrial Design"],
            [ScanLine, "VR / AR"],
            [GraduationCap, "Education"],
            [Gamepad2, "Film & VFX"],
          ].map(([icon, name]) => {
            const Icon = icon as typeof Monitor;
            return (
              <Link key={String(name)} to="/explore/$slug" params={{ slug: slugify(String(name)) }}>
                <Icon />
                {String(name)}
              </Link>
            );
          })}
        </div>
        <div className="stats-grid">
          {[
            [100, "M+", "Models generated"],
            [15, "M+", "Creative minds"],
            [10, "M+", "Monthly visits"],
          ].map(([n, s, label]) => (
            <div className="stat" key={String(label)}>
              <strong className="gradient-text">
                <CountUp number={Number(n)} suffix={String(s)} />
              </strong>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
const stories = [
  {
    name: "Alex Morgan",
    role: "Indie Game Developer",
    quote:
      "I used to spend weeks searching for the right assets. Now I can build the world I see in my head — and actually get back to making my game.",
    initial: "AM",
  },
  {
    name: "Sofia Chen",
    role: "3D Artist & Designer",
    quote:
      "Voxora doesn’t replace my creativity. It gives it a head start. The detail and textures make it an incredible addition to my workflow.",
    initial: "SC",
  },
  {
    name: "James Wilson",
    role: "Educator & Maker",
    quote:
      "Watching my students turn their first sketches into something they can hold is pure magic. The barrier between an idea and a real object is gone.",
    initial: "JW",
  },
  {
    name: "Maya Patel",
    role: "Tabletop Creator",
    quote:
      "My campaign finally has the creatures and characters I imagined. Making custom miniatures is now my favorite part of game night.",
    initial: "MP",
  },
  {
    name: "Daniel Brooks",
    role: "Non-profit Creative Director",
    quote:
      "We can prototype accessible learning materials in hours instead of weeks. More time for the work that matters, less time waiting for assets.",
    initial: "DB",
  },
];
export function Testimonials() {
  const [index, setIndex] = useState(0),
    [paused, setPaused] = useState(false);
  const touch = useRef(0);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % stories.length), 6500);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <section className="section">
      <div className="site-container">
        <div className="section-heading">
          <p className="eyebrow">BUILT FOR PEOPLE WHO BUILD</p>
          <h2>
            Big ideas. <span className="gradient-text">Real creators.</span>
          </h2>
          <p className="section-copy">A little inspiration from the creative community.</p>
        </div>
        <div
          className="testimonial-grid"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touch.current = e.touches[0]?.clientX ?? 0;
            setPaused(true);
          }}
          onTouchEnd={(e) => {
            const delta = (e.changedTouches[0]?.clientX ?? 0) - touch.current;
            if (Math.abs(delta) > 40) setIndex((i) => (i + (delta < 0 ? 1 : 4)) % 5);
            setPaused(false);
          }}
        >
          {Array.from({ length: 3 }, (_, i) => {
            const s = stories[(index + i) % stories.length];
            if (!s) return null;
            return (
              <article className="testimonial" key={s.name}>
                <div className="flex gap-1 text-primary-glow">
                  {Array.from({ length: 5 }, (_, j) => (
                    <Star key={j} className="size-3 fill-current" />
                  ))}
                </div>
                <blockquote>“{s.quote}”</blockquote>
                <div className="testimonial-person">
                  <span className="avatar">{s.initial}</span>
                  <span>
                    {s.name}
                    <small>{s.role}</small>
                  </span>
                </div>
                <Link
                  to="/explore/$slug"
                  params={{ slug: "user-stories" }}
                  className="text-[10px] text-primary-glow flex items-center gap-1 mt-5"
                >
                  Read full story <ArrowRight className="size-3" />
                </Link>
              </article>
            );
          })}
        </div>
        <div className="carousel-controls">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Previous testimonial"
            onClick={() => setIndex((index + 4) % 5)}
          >
            <ArrowLeft />
          </Button>
          {stories.map((s, i) => (
            <Button
              variant="ghost"
              key={s.name}
              className="indicator"
              data-active={i === index}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
            />
          ))}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Next testimonial"
            onClick={() => setIndex((index + 1) % 5)}
          >
            <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <p className="eyebrow mb-4">YOUR IMAGINATION. WITHOUT LIMITS.</p>
      <h2>Start Creating in 3D.</h2>
      <p>No credit card required. Your first 3D model is just an idea away.</p>
      <CreateButton className="h-12 px-7">Start Creating for Free</CreateButton>
      <div className="flex justify-center gap-5 text-[9px] mt-5 text-primary-glow">
        <span className="flex gap-1 items-center">
          <CheckCheck className="size-3" />
          Free to get started
        </span>
        <span className="flex gap-1 items-center">
          <Zap className="size-3" />
          Ready in under a minute
        </span>
      </div>
    </section>
  );
}
