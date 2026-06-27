import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Github, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/links";
import { cn } from "@/lib/utils";

const links = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-300",
        scrolled
          ? "border-b border-[var(--color-line)] bg-[var(--color-bg)]/85"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-2.5">
          <img
            src="/cass-logo-transparent.png"
            alt="Cassady"
            className="h-7 w-7 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-mono text-base font-medium tracking-tight text-[var(--color-fg)]">
            cassady
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 font-mono text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-accent)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" size="sm">
            <a href={LINKS.github} aria-label="GitHub">
              <Github className="h-4 w-4" />
              <span>0.1k</span>
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={LINKS.npm}>npm</a>
          </Button>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center text-[var(--color-fg)] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[var(--color-line)] bg-[var(--color-bg)]/95 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-2 py-2.5 font-mono text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-accent)]"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex gap-3">
              <Button asChild variant="outline" size="sm" className="flex-1">
                <a href={LINKS.github}>GitHub</a>
              </Button>
              <Button asChild variant="default" size="sm" className="flex-1">
                <a href={LINKS.npm}>npm</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
