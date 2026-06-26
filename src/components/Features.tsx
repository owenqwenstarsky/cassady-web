import { motion } from "motion/react";
import { Boxes, Feather, TerminalSquare, Package } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Boxes,
    title: "Written in Rust",
    body: "A single fast binary. Low memory, instant startup, and rock-solid reliability — no Node runtime required to run the agent itself.",
    glyph: "[rs]",
  },
  {
    icon: Feather,
    title: "Clean & simple UX",
    body: "Opinionated defaults, minimal friction. Cassady asks only what it needs and gets out of your way. No dashboards, no config sprawl.",
    glyph: "[ux]",
  },
  {
    icon: TerminalSquare,
    title: "Runs in your terminal",
    body: "No editor lock-in. Works wherever your shell works — tmux, iTerm, kitty, SSH. Your workflow, your keybindings, your theme.",
    glyph: "[tm]",
  },
  {
    icon: Package,
    title: "npm-installable",
    body: "One command to install, one to run. Ship it through npm and the Rust binary lands in your PATH without a toolchain to manage.",
    glyph: "[np]",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <SectionLabel>features</SectionLabel>
      <SectionHeading>What you get out of the box.</SectionHeading>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/40 hover:bg-[var(--color-bg-elev)]/50">
              <CardHeader>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center border border-[var(--color-line)] bg-[var(--color-bg)] text-[var(--color-accent)] transition-colors group-hover:border-[var(--color-accent)]/50">
                    <f.icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-fg-dim)]">
                    {f.glyph}
                  </span>
                </div>
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-sm leading-relaxed text-[var(--color-fg-muted)]">
                  {f.body}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[var(--color-fg-dim)]">
      <span className="text-[var(--color-accent)]">//</span>
      <span>{children}</span>
    </div>
  );
}

export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="max-w-2xl text-balance font-mono text-3xl font-medium leading-tight tracking-tight text-[var(--color-fg)] sm:text-4xl">
      {children}
    </h2>
  );
}
