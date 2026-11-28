import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Moon, Rocket, Sparkles, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Logo } from "@/components/Logo";
import { MagneticButton } from "@/components/motion/primitives";
import { navigationScrollState } from "@/components/motion/rules";
import { slugify } from "@/lib/voxora";
import { navigation, primaryGroups } from "./navigation-data";
type MenuName = keyof typeof navigation;
export function Navbar({ light, onTheme, onAuth }: { light: boolean; onTheme: () => void; onAuth: (mode: "login" | "signup") => void }) {
  const [announcement, setAnnouncement] = useState(true);
  const [menu, setMenu] = useState<MenuName | null>(null);
  const [mobile, setMobile] = useState(false);
  const [accordion, setAccordion] = useState<MenuName | null>(null);
  const [scroll, setScroll] = useState({ scrolled: false, hidden: false });
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    let previous = scrollY;
    const update = () => {
      const current = Math.max(0, scrollY);
      if (Math.abs(current - previous) < 5 && current > 40) return;
      setScroll(navigationScrollState(current, previous, Boolean(menu || mobile)));
      previous = current;
    };
    update(); addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, [menu, mobile]);
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (e.target instanceof Node && !header.current?.contains(e.target)) setMenu(null); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus(); } };
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, []);
  const close = () => { setMenu(null); setMobile(false); setAccordion(null); };
  const menuButton = (name: MenuName) => <Button key={name} variant="ghost" className="nav-item" aria-expanded={menu === name} aria-controls={`mega-${name.toLowerCase()}`} onClick={() => setMenu(menu === name ? null : name)}>{name}<ChevronDown className="nav-chevron" /></Button>;
  return <>
    {announcement && <div className="announcement navbar-announcement"><Rocket className="size-3" /><span>New: Voxora Agent for Desktop is here</span><span className="announcement-dash">—</span><Link to="/explore/$slug" params={{ slug: "3d-agent" }}>Download now <ArrowRight className="size-3" /></Link><Button variant="ghost" size="icon" aria-label="Dismiss announcement" onClick={() => setAnnouncement(false)}><X className="size-3" /></Button></div>}
    <header ref={header} className="site-nav navbar-next" data-scrolled={scroll.scrolled} data-hidden={scroll.hidden && !menu && !mobile}>
      <div className="site-container nav-inner">
        <Logo variant="full" />
        <nav className="nav-menu" aria-label="Main navigation">
          {primaryGroups.map(menuButton)}
          <Link className="nav-item" to="/explore/$slug" params={{ slug: "enterprise" }} onClick={close}>Enterprise</Link>
          {menuButton("Shop")}
          <Link className="nav-item games-link" to="/explore/$slug" params={{ slug: "games" }} onClick={close}>Games<span className="new-badge">NEW</span></Link>
          <Link className="nav-item" to="/pricing" onClick={close}>Pricing</Link>
        </nav>
        <div className="nav-actions">
          <Button variant="ghost" size="sm" className="sales-button" asChild><Link to="/explore/$slug" params={{ slug: "contact-sales" }}>Contact Sales</Link></Button>
          <MagneticButton variant="premium" size="sm" className="signup-button shimmer-button" onClick={() => onAuth("signup")}>Sign Up Free<ArrowRight /></MagneticButton>
          <Button variant="ghost" size="sm" className="login-button" onClick={() => onAuth("login")}>Log In</Button>
          <Button variant="ghost" size="icon" aria-label={light ? "Switch to dark theme" : "Switch to light theme"} title={light ? "Switch to dark theme" : "Switch to light theme"} onClick={onTheme}>{light ? <Moon /> : <Sun />}</Button>
          <Button ref={trigger} variant="ghost" size="icon" className="mobile-nav-toggle" aria-label="Open navigation" aria-expanded={mobile} onClick={() => { setMobile(true); setMenu(null); }}><span className="hamburger" data-open={mobile}><i /><i /><i /></span></Button>
        </div>
      </div>
      <AnimatePresence>
        {menu && <motion.div key={menu} id={`mega-${menu.toLowerCase()}`} className="mega-menu mega-next" initial={reduced ? false : { y: -12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 27 }}>
          <div className="site-container mega-layout">
            <div className="mega-intro"><span className="eyebrow">{menu}</span><h2>{menu === "Products" ? "A new dimension\nfor every idea." : menu === "Shop" ? "Find your next\ncreative spark." : "Make something\nextraordinary."}</h2><p>{menu === "Shop" ? "Explore the sample collection and print-and-ship concept." : "Your next creation starts with a little curiosity."}</p><Sparkles /></div>
            <div className="mega-grid">{navigation[menu].map((item, i) => <motion.div key={item.title} initial={reduced ? false : { y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : i * 0.035 }}><Link className="mega-link" to="/explore/$slug" params={{ slug: slugify(item.title) }} onClick={close}><span className="mega-icon"><item.icon /></span><div><strong>{item.title}</strong><p>{item.description}</p></div><ArrowRight className="mega-arrow" /></Link></motion.div>)}</div>
          </div>
        </motion.div>}
      </AnimatePresence>
    </header>
    <Dialog open={mobile} onOpenChange={setMobile}>
      <DialogContent className="mobile-overlay" onCloseAutoFocus={(e) => { e.preventDefault(); trigger.current?.focus(); }}>
        <DialogTitle className="sr-only">Voxora navigation</DialogTitle><DialogDescription className="sr-only">Explore Voxora products, solutions, community and resources.</DialogDescription>
        <div className="mobile-overlay-top"><Logo /><Button variant="ghost" size="icon" aria-label="Close navigation" onClick={close}><span className="hamburger" data-open="true"><i /><i /><i /></span></Button></div>
        <nav aria-label="Mobile navigation" className="mobile-overlay-links" data-lenis-prevent>
          {([...primaryGroups, "Shop"] as MenuName[]).map((group) => <div className="mobile-accordion" key={group}><Button variant="ghost" aria-expanded={accordion === group} aria-controls={`mobile-${group}`} onClick={() => setAccordion(accordion === group ? null : group)}>{group}<ChevronDown className={accordion === group ? "chevron-open" : ""} /></Button><AnimatePresence>{accordion === group && <motion.div id={`mobile-${group}`} initial={reduced ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2 }}>{navigation[group].map((item, i) => <motion.div key={item.title} initial={reduced ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reduced ? 0 : i * 0.035 }}><Link to="/explore/$slug" params={{ slug: slugify(item.title) }} onClick={close}><item.icon /><span>{item.title}<small>{item.description}</small></span><ArrowRight /></Link></motion.div>)}</motion.div>}</AnimatePresence></div>)}
          <Link className="mobile-direct" to="/explore/$slug" params={{ slug: "enterprise" }} onClick={close}>Enterprise<ArrowRight /></Link>
          <Link className="mobile-direct" to="/explore/$slug" params={{ slug: "games" }} onClick={close}>Games<span className="new-badge">NEW</span><ArrowRight /></Link>
          <Link className="mobile-direct" to="/pricing" onClick={close}>Pricing<ArrowRight /></Link>
          <div className="mobile-account-actions"><Button variant="premium" onClick={() => { close(); onAuth("signup"); }}>Sign Up Free<ArrowRight /></Button><Button variant="outline" onClick={() => { close(); onAuth("login"); }}>Log In</Button><Button variant="ghost" asChild><Link to="/explore/$slug" params={{ slug: "contact-sales" }} onClick={close}>Contact Sales</Link></Button></div>
        </nav>
      </DialogContent>
    </Dialog>
  </>;
}
