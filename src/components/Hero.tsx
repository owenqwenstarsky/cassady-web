import { motion } from "motion/react";
import { ArrowRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { InstallCommand } from "@/components/InstallCommand";
import { LINKS } from "@/lib/links";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-fade opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-line-soft) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line-soft) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-12rem] h-[32rem] w-[32rem] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--color-accent-glow), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mb-8 inline-flex items-center gap-2 border border-[var(--color-line)] bg-[var(--color-bg-soft)]/60 px-3 py-1.5 font-mono text-xs text-[var(--color-fg-muted)] backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent)] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
            </span>
            <span>v0.3.5 — now in public beta</span>
          </motion.div>

          <motion.h1
            custom={1}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="text-balance font-mono text-4xl font-medium leading-[1.08] tracking-tight text-[var(--color-fg)] sm:text-5xl md:text-6xl"
          >
            A coding agent that
            <br className="hidden sm:block" />{" "}
            <span className="text-[var(--color-accent)] text-glow">lives in your terminal.</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mx-auto mt-6 max-w-xl text-balance font-sans text-base text-[var(--color-fg-muted)] sm:text-lg"
          >
            Cassady is a clean, simple terminal coding agent written in Rust.
            No editor lock-in, no bloat — just a fast agent that gets work done.
          </motion.p>

          <motion.div
            custom={3}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mx-auto mt-10 grid max-w-xl gap-3 sm:grid-cols-2"
          >
            <InstallCommand command="npm install -g cassady" label="install" />
            <InstallCommand command="cass" label="run" />
          </motion.div>

          <motion.div
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Button asChild size="lg">
              <a href="#how">
                Get started <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={LINKS.docs}>
                <BookOpen className="h-4 w-4" /> Read the docs
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
