import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Shell, AuthModal } from "@/components/voxora/shell";
import { pageMeta } from "@/lib/voxora";
import { Link } from "@tanstack/react-router";
export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: pageMeta(
      "Pricing — A plan for every imagination",
      "Explore Voxora Free, Pro, Max and Enterprise plans for your 3D creative workflow.",
    ),
  }),
  component: Pricing,
});
const plans = [
  {
    name: "Free",
    monthly: 0,
    yearly: 0,
    tag: "For your next spark of inspiration.",
    features: [
      "100 monthly credits",
      "10 model previews",
      "Standard generation",
      "Community access",
    ],
  },
  {
    name: "Pro",
    monthly: 20,
    yearly: 16,
    tag: "For creators finding their flow.",
    features: [
      "1,000 monthly credits",
      "High-detail generation",
      "Private models",
      "Commercial license",
      "Priority queue",
    ],
  },
  {
    name: "Max",
    monthly: 60,
    yearly: 48,
    tag: "For big ideas and bigger worlds.",
    features: [
      "4,000 monthly credits",
      "Everything in Pro",
      "Advanced texturing",
      "Auto-rigging & animations",
      "Batch generation",
    ],
  },
  {
    name: "Enterprise",
    monthly: 0,
    yearly: 0,
    tag: "A new dimension for your team.",
    features: [
      "Custom credit volume",
      "Team collaboration",
      "Dedicated account manager",
      "Custom integrations",
      "Priority support",
    ],
  },
];
function Pricing() {
  const [yearly, setYearly] = useState(true),
    [auth, setAuth] = useState(false);
  return (
    <Shell>
      <main>
        <div className="pricing-heading site-container">
          <p className="eyebrow">CREATE WITHOUT LIMITS</p>
          <h1>
            A plan for every <span className="gradient-text">imagination.</span>
          </h1>
          <p className="text-muted-foreground">
            Start free. Find your flow. Build something extraordinary.
          </p>
          <div
            className="inline-flex gap-1 p-1 border rounded-lg mt-8 bg-card"
            role="group"
            aria-label="Billing frequency"
          >
            <Button
              variant={yearly ? "ghost" : "secondary"}
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
            >
              Monthly
            </Button>
            <Button
              variant={yearly ? "secondary" : "ghost"}
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
            >
              Yearly <span className="text-success text-[10px]">Save 20%</span>
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-3">
            Illustrative plans for this theme preview. No purchases are available.
          </p>
        </div>
        <div className="site-container pricing-grid">
          {plans.map((p) => (
            <article key={p.name} className={`price-card ${p.name === "Pro" ? "popular" : ""}`}>
              {p.name === "Pro" && <span className="popular-badge">✦ Most Popular</span>}
              <h2>{p.name}</h2>
              <p className="text-[11px] text-muted-foreground mt-2">{p.tag}</p>
              <div className="price">
                {p.name === "Enterprise" ? "Custom" : `$${yearly ? p.yearly : p.monthly}`}
                {p.name !== "Enterprise" && <small> / month</small>}
              </div>
              {yearly && p.monthly > 0 && (
                <p className="text-[10px] text-muted-foreground -mt-4 mb-5">
                  ${p.yearly * 12} billed annually
                </p>
              )}
              {p.name === "Enterprise" ? (
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/explore/$slug" params={{ slug: "contact-sales" }}>
                    Contact sales
                  </Link>
                </Button>
              ) : (
                <Button
                  variant={p.name === "Pro" ? "premium" : "outline"}
                  className="w-full"
                  onClick={() => setAuth(true)}
                >
                  {p.name === "Free" ? "Get Started Free" : `Choose ${p.name}`}
                  <Sparkles />
                </Button>
              )}
              <ul className="mt-7">
                {p.features.map((f) => (
                  <li key={f}>
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <section className="site-container pb-10">
          <h2 className="text-3xl text-center mb-8">Find your creative fit.</h2>
          <div className="overflow-x-auto">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Features</th>
                  {plans.map((p) => (
                    <th key={p.name}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Monthly credits", "100", "1,000", "4,000", "Custom"],
                  ["Commercial license", "—", "Included", "Included", "Included"],
                  ["Private models", "—", "Included", "Included", "Included"],
                  ["Auto rigging", "—", "Basic", "Advanced", "Custom"],
                  ["Team workspace", "—", "—", "—", "Included"],
                  ["Support", "Community", "Priority", "Priority", "Dedicated"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((v, i) => (
                      <td key={i}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="faq">
            <h2 className="text-3xl mb-7 text-center">A few things you might be wondering.</h2>
            {[
              [
                "Can I try Voxora for free?",
                "The Free plan is designed for trying the creative workflow. This site is a theme preview; live generation and accounts are not connected.",
              ],
              [
                "How does yearly billing work?",
                "The illustrative yearly plans show a 20% discount with payment for 12 months upfront. No billing is connected in this preview.",
              ],
              [
                "Can I use my models commercially?",
                "The sample paid plans include a commercial license. Final licensing terms must be confirmed before offering the real product.",
              ],
              [
                "Which formats can I export?",
                "The proposed workflow supports GLB, FBX, OBJ, STL and 3MF depending on the tool. This preview offers a sample OBJ download.",
              ],
              [
                "Can I change or cancel my plan?",
                "Plan management will be available once account and payment services are connected.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <AuthModal open={auth} onClose={() => setAuth(false)} signup />
    </Shell>
  );
}
