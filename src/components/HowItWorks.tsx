import { motion } from "motion/react";

import { SectionHeading, SectionLabel } from "@/components/Features";

const steps = [
  {
    n: "01",
    title: "Install",
    code: "npm install -g cassady",
    body: "One command. The Rust binary lands in your PATH via npm — no Rust toolchain, no brew, no fuss.",
  },
  {
    n: "02",
    title: "Run",
    code: "cass \"refactor the auth module\"",
    body: "Describe what you want in plain English. Cassady reads your code, plans the change, and applies it — asking only when it must.",
  },
  {
    n: "03",
    title: "Ship",
    code: "git diff && git commit",
    body: "Review the diff, run your tests, and commit. You stay in control of the repo; Cassady just gets you there faster.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative mx-auto max-w-6xl px-6 py-20">
      <SectionLabel>how it works</SectionLabel>
      <SectionHeading>From zero to shipped in three steps.</SectionHeading>

      <div className="mt-12 grid gap-px overflow-hidden rounded-md border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-3">
        {steps.map((s, i) => (
          <motion.div
            key={s.n}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[var(--color-bg-soft)]/60 p-7"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-3xl font-medium text-[var(--color-accent)] text-glow">
                {s.n}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-dim)]">
                step
              </span>
            </div>
            <h3 className="mt-6 font-mono text-lg font-medium text-[var(--color-fg)]">
              {s.title}
            </h3>
            <div className="mt-3 border border-[var(--color-line)] bg-[var(--color-bg)] px-3 py-2 font-mono text-xs text-[var(--color-fg-muted)]">
              <span className="text-[var(--color-accent)]">▸ </span>
              {s.code}
            </div>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[var(--color-fg-muted)]">
              {s.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
