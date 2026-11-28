import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  Box,
  ChevronDown,
  Github,
  Instagram,
  Menu,
  Moon,
  Sun,
  X,
  Youtube,
  Sparkles,
  Mail,
  Send,
  Check,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Toaster, toast } from "sonner";
import { groups, slugify } from "@/lib/voxora";
import { Logo } from "@/components/Logo";
import { MotionExperience } from "@/components/motion/experience";
import { Navbar } from "./navbar";
export { Logo } from "@/components/Logo";
export function AuthModal({
  open,
  onClose,
  signup = false,
}: {
  open: boolean;
  onClose: () => void;
  signup?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => setSent(false), [open]);
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-sm">
        <div className="flex justify-center my-3">
          <Box className="size-9 text-primary" />
        </div>
        <DialogTitle className="text-center text-2xl">
          {signup ? "Your imagination starts here" : "Welcome back to Voxora"}
        </DialogTitle>
        <DialogDescription className="text-center">
          {signup ? "Create your free Voxora account." : "Sign in to your creative workspace."}
        </DialogDescription>
        <div className="flex flex-col gap-3 mt-3">
          {["Google", "GitHub", "Discord"].map((p) => (
            <Button
              key={p}
              variant="outline"
              onClick={() => toast.info(`${p} sign-in is not connected in this theme.`)}
            >
              {p === "GitHub" ? <Github /> : <Box />}Continue with {p}
            </Button>
          ))}
        </div>
        <div className="text-center text-xs text-muted-foreground">or continue with email</div>
        <form
          className="grid gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="text-xs" htmlFor="auth-email">
            Email address
          </label>
          <input
            className="rounded-md border bg-card p-3 text-sm"
            id="auth-email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button variant="premium" type="submit">
            Continue <ArrowRight />
          </Button>
        </form>
        {sent && (
          <p role="status" className="text-xs text-cyan leading-relaxed">
            This is a theme preview. No account was created or email sent; live sign-in is not
            connected.
          </p>
        )}
        <p className="text-center text-[10px] text-muted-foreground">
          By continuing, you agree to our{" "}
          <Link to="/explore/$slug" params={{ slug: "terms" }}>
            Terms
          </Link>{" "}
          and{" "}
          <Link to="/explore/$slug" params={{ slug: "privacy" }}>
            Privacy Policy
          </Link>
          .
        </p>
      </DialogContent>
    </Dialog>
  );
}
const footerGroups: Record<string, string[]> = {
  Features: ["Image to 3D", "Text to 3D", "AI Texturing", "Animation", "Auto Rigging"],
  Tools: ["3D Agent", "API", "MCP & Agents", "CLI"],
  Compare: ["Voxora vs. Meshy", "Voxora vs. Tripo", "Voxora vs. Spline"],
  Learn: ["Blog", "Tutorials", "3D Glossary", "Customer Stories"],
  Plugins: ["Blender", "Unity", "Unreal Engine", "Godot"],
  Programs: ["Education", "Affiliate Program", "Creator Program"],
  "Use Cases": ["3D Printing", "Game Development", "Product Design", "Film & VFX"],
  Business: ["Enterprise", "Pricing", "Contact Sales", "Trust Center"],
};
export function Shell({ children }: { children: ReactNode }) {
  const [light, setLight] = useState(false),
    [auth, setAuth] = useState<"login" | "signup" | null>(null),
    [progress, setProgress] = useState(0),
    [newsletter, setNewsletter] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    return () => document.documentElement.classList.remove("light");
  }, [light]);
  useEffect(() => {
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max > 0 ? scrollY / max : 0);
    };
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, []);
  const resource = (name: string) => (
    <Link
      to="/explore/$slug"
      params={{ slug: slugify(name) }}
    >
      {name}
    </Link>
  );
  return (
    <>
      <MotionExperience />
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <Navbar light={light} onTheme={() => setLight(!light)} onAuth={setAuth} />
      {children}
      <footer className="footer">
        <div className="site-container">
          <div className="footer-top">
            <div className="footer-brand">
              <Logo />
              <p>
                A new dimension for your imagination.
                <br />
                Create something extraordinary.
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="text-[9px]" asChild>
                  <Link to="/explore/$slug" params={{ slug: "mobile-app" }}>
                    <Download />
                    App Store
                  </Link>
                </Button>
                <Button variant="outline" size="sm" className="text-[9px]" asChild>
                  <Link to="/explore/$slug" params={{ slug: "mobile-app" }}>
                    <Download />
                    Google Play
                  </Link>
                </Button>
              </div>
            </div>
            <form
              className="newsletter"
              onSubmit={(e) => {
                e.preventDefault();
                setNewsletter(true);
              }}
            >
              <label htmlFor="newsletter">A little inspiration. Straight to your inbox.</label>
              <div>
                <input
                  id="newsletter"
                  type="email"
                  required
                  placeholder="Your email address"
                  aria-label="Newsletter email"
                />
                <Button
                  variant="premium"
                  type="submit"
                  size="icon"
                  aria-label="Subscribe to newsletter"
                >
                  {newsletter ? <Check /> : <ArrowRight />}
                </Button>
              </div>
              {newsletter && (
                <p className="text-xs text-muted-foreground mt-3" role="status">
                  Preview only — newsletter delivery is not connected.
                </p>
              )}
            </form>
          </div>
          <div className="footer-grid">
            {Object.entries(footerGroups).map(([g, items]) => (
              <div key={g}>
                <h4>{g}</h4>
                {items.map((n) =>
                  n === "Pricing" ? (
                    <Link to="/pricing" key={n}>
                      {n}
                    </Link>
                  ) : (
                    <div key={n}>{resource(n)}</div>
                  ),
                )}
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span>© 2026 Voxora. All rights reserved.</span>
            {["Terms", "Privacy", "Acceptable Use", "Cookie Policy", "Trust Center"].map((n) => (
              <span key={n}>{resource(n)}</span>
            ))}
            <div className="socials">
              {[
                [Instagram, "Instagram"],
                [Youtube, "YouTube"],
                [Github, "GitHub"],
                [Send, "Discord"],
                [Mail, "Email"],
              ].map(([Icon, name]) => {
                const I = Icon as typeof Instagram;
                return (
                  <Link
                    key={String(name)}
                    to="/explore/$slug"
                    params={{ slug: slugify(String(name)) }}
                    aria-label={String(name)}
                  >
                    <I />
                  </Link>
                );
              })}
            </div>
          </div>
          <p className="mt-4 text-[9px] text-muted-foreground">
            Voxora theme preview. Community numbers, ratings, testimonials and plans are
            illustrative; no certifications or partnerships are claimed.
          </p>
        </div>
      </footer>
      <AuthModal open={auth !== null} onClose={() => setAuth(null)} signup={auth === "signup"} />
      <Toaster theme={light ? "light" : "dark"} position="bottom-right" />
    </>
  );
}
