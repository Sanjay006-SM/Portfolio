import { useEffect, useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div
          className={`glass-card flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 ${
            scrolled ? "shadow-soft" : "border-transparent bg-transparent backdrop-blur-0"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-block size-2 rounded-full bg-foreground" />
            S.M. Sanjay
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-muted-foreground">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center rounded-full bg-foreground text-background px-4 py-1.5 text-sm font-medium hover:opacity-90 transition"
          >
            Let's talk
          </a>
          <button
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex flex-col gap-1.5 p-2"
          >
            <span className={`block h-px w-5 bg-foreground transition ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-foreground transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5 bg-foreground transition ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </button>
        </div>
        {open && (
          <div className="md:hidden mt-2 glass-card rounded-2xl p-4 flex flex-col gap-3 shadow-soft">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground hover:text-foreground">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
