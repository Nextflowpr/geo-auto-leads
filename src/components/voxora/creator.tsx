import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ClientOnly } from "@tanstack/react-router";
import {
  ArrowRight,
  Box,
  Check,
  ImagePlus,
  LoaderCircle,
  Sparkles,
  Upload,
  WandSparkles,
  Download,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import robot from "@/assets/voxora-robot.asset.json";
import { imageUploadError } from "@/lib/voxora";
import hero from "@/assets/voxora-hero.asset.json";
const ModelScene = lazy(() => import("./model-scene"));
export function Scene({
  mode,
  wireframe,
  detail,
}: {
  mode?: string;
  wireframe?: boolean;
  detail?: number;
}) {
  return (
    <ClientOnly
      fallback={
        <div className="scene-loading">
          <Box className="size-8 animate-pulse" />
        </div>
      }
    >
      <Suspense
        fallback={
          <div className="scene-loading">
            <LoaderCircle className="animate-spin" />
          </div>
        }
      >
        <ModelScene
          {...(mode ? { mode } : {})}
          {...(wireframe !== undefined ? { wireframe } : {})}
          {...(detail ? { detail } : {})}
        />
      </Suspense>
    </ClientOnly>
  );
}
export function Creator() {
  const [tab, setTab] = useState<"image" | "text">("image"),
    [prompt, setPrompt] = useState(""),
    [image, setImage] = useState<string | null>(null),
    [filename, setFilename] = useState(""),
    [sample, setSample] = useState(false),
    [error, setError] = useState(""),
    [phase, setPhase] = useState<"idle" | "loading" | "ready">("idle"),
    [placeholder, setPlaceholder] = useState("a cyberpunk fox in neon armor"),
    [dragging, setDragging] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || tab !== "text") return;
    const prompts = [
      "a cyberpunk fox in neon armor",
      "a marble bust with a tiny city inside",
      "a low-poly castle",
    ];
    let i = 0;
    let character = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;
    const type = () => {
      const text = prompts[i] ?? "Describe your idea";
      character += deleting ? -1 : 1;
      setPlaceholder(text.slice(0, character));
      let wait = deleting ? 35 : 75;
      if (!deleting && character === text.length) { deleting = true; wait = 1800; }
      else if (deleting && character === 0) { deleting = false; i = (i + 1) % prompts.length; wait = 300; }
      timeout = setTimeout(type, wait);
    };
    timeout = setTimeout(type, 300);
    return () => clearTimeout(timeout);
  }, [tab]);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  useEffect(
    () => () => {
      if (image?.startsWith("blob:")) URL.revokeObjectURL(image);
    },
    [image],
  );
  const upload = (file: File | undefined) => {
    if (!file) return;
    const issue = imageUploadError(file.type, file.size);
    if (issue) {
      setError(issue);
      return;
    }
    setImage(URL.createObjectURL(file));
    setFilename(file.name);
    setSample(false);
    setError("");
  };
  const create = () => {
    if (tab === "text" && !prompt.trim()) {
      setError("Describe the model you would like to create.");
      return;
    }
    if (tab === "image" && !image) {
      setError("Choose an image or try one of the examples.");
      return;
    }
    setError("");
    setPhase("loading");
    timer.current = setTimeout(() => setPhase("ready"), 1800);
  };
  const download = () => {
    const content =
      "# Voxora sample robot mesh\no VoxoraSample\nv -1 -1 -1\nv 1 -1 -1\nv 1 1 -1\nv -1 1 -1\nv -1 -1 1\nv 1 -1 1\nv 1 1 1\nv -1 1 1\nf 1 2 3 4\nf 5 8 7 6\nf 1 5 6 2\nf 2 6 7 3\nf 3 7 8 4\nf 5 1 4 8\n";
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "voxora-sample-cube.obj";
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <>
      <div className="creator-box" id="creator">
        <div className="creator-tabs" data-tab={tab} role="tablist" aria-label="Creation method" onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          const next = tab === "image" ? "text" : "image";
          setTab(next); setError("");
          e.currentTarget.querySelector<HTMLButtonElement>(`[id="creator-tab-${next}"]`)?.focus();
        }}>
          <span className="creator-tab-indicator" aria-hidden="true" />
          <Button
            variant="ghost"
            role="tab"
            aria-selected={tab === "image"}
            data-active={tab === "image"}
            className="creator-tab"
            id="creator-tab-image"
            aria-controls="creator-panel"
            tabIndex={tab === "image" ? 0 : -1}
            onClick={() => {
              setTab("image");
              setError("");
            }}
          >
            <ImagePlus className="!size-3.5" />
            Upload a photo or sketch
          </Button>
          <Button
            variant="ghost"
            role="tab"
            aria-selected={tab === "text"}
            data-active={tab === "text"}
            className="creator-tab"
            id="creator-tab-text"
            aria-controls="creator-panel"
            tabIndex={tab === "text" ? 0 : -1}
            onClick={() => {
              setTab("text");
              setError("");
            }}
          >
            <WandSparkles className="!size-3.5" />
            Describe your idea
          </Button>
        </div>
        <div id="creator-panel" role="tabpanel" aria-labelledby={`creator-tab-${tab}`}>
        {tab === "image" ? (
          <label
            className="upload-zone"
            data-dragging={dragging}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false); }}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              upload(e.dataTransfer.files[0]);
            }}
          >
            {image ? (
              <>
                <img src={image} className="upload-preview" alt="Selected concept" />
                <span>{sample ? "Sample concept selected" : filename}</span>
              </>
            ) : (
              <>
                <Upload />
                <strong>
                  Drop an image here, or <span className="text-primary-glow">browse files</span>
                </strong>
                <span className="text-[9px]">PNG, JPG, WebP · Up to 20 MB</span>
              </>
            )}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              aria-label="Upload a photo or sketch"
              onChange={(e) => upload(e.target.files?.[0])}
            />
          </label>
        ) : (
          <textarea
            className="prompt-input"
            aria-label="Describe your 3D model"
            placeholder={placeholder}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
        )}
        </div>
        {image && tab === "image" && <Button variant="ghost" size="sm" className="remove-concept" aria-label="Remove selected image" onClick={() => { setImage(null); setFilename(""); setError(""); }}><X />Remove image</Button>}
        <div className="samples">
          <span>Try {tab === "image" ? "images" : "an idea"}</span>
          {["Explorer robot", "Fantasy fox", "Floating castle"].map((s, i) => (
            <Button
              variant="ghost"
              key={s}
              className="sample-thumb"
              aria-label={`Try ${s.toLowerCase()}`}
              onClick={() => {
                setError("");
                if (tab === "text")
                  setPrompt(`A detailed ${s.toLowerCase()}, stylized game-ready 3D asset`);
                else {
                  setImage(i === 0 ? robot.url : hero.url);
                  setFilename(s);
                  setSample(true);
                }
              }}
            >
              <img
                src={i === 0 ? robot.url : hero.url}
                alt={s}
                style={i > 0 ? { objectPosition: i === 1 ? "left" : "right" } : undefined}
              />
            </Button>
          ))}
          <span className="ml-auto text-[9px] flex items-center gap-1">
            <Sparkles className="size-3 text-primary" />
            Your imagination, upgraded
          </span>
        </div>
        {error && (
          <p className="text-coral text-[10px] mb-2" role="alert">
            {error}
          </p>
        )}
        <Button
          variant="premium"
          className="w-full h-10 text-xs creator-submit shimmer-button"
          onClick={create}
          disabled={phase === "loading"}
        >
          {phase === "loading" ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
          {phase === "loading" ? "Preparing your preview…" : "Start Creating"}
          <ArrowRight className="ml-1" />
        </Button>
      </div>
      <Dialog open={phase === "ready"} onOpenChange={(v) => !v && setPhase("idle")}>
        <DialogContent className="max-w-xl">
          <DialogTitle className="text-xl">Meet your next dimension</DialogTitle>
          <DialogDescription>
            Interactive sample preview · live AI generation is not connected.
          </DialogDescription>
          <Scene />
          <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Check className="size-3 text-success" />
              PBR preview
            </span>
            <span>•</span>
            <span>{tab === "text" ? prompt : filename}</span>
          </div>
          <Button variant="premium" onClick={download}>
            <Download />
            Download sample OBJ
          </Button>
          <p className="text-[10px] text-muted-foreground">
            The download is a sample cube mesh, not an AI-generated model.
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function CreateButton({
  children = "Start Creating",
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Button variant="premium" className={className} asChild>
      <a href="/#creator">
        {children}
        <ArrowRight />
      </a>
    </Button>
  );
}
