import { motion } from "motion/react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading, SectionLabel } from "@/components/Features";

const faqs = [
  {
    q: "Is Cassady free and open source?",
    a: "Yes. Cassady is open source under the MIT license. The source lives on GitHub — link above. The npm package is and will stay free.",
  },
  {
    q: "Do I need Rust installed?",
    a: "No. The npm package ships a prebuilt Rust binary for your platform, so `npm install -g cassady` is all you need. You never touch a Rust toolchain.",
  },
  {
    q: "Which models does Cassady support?",
    a: "Cassady works with any OpenAI-compatible endpoint. Point it at GPT, Claude, or a local model via your API key. Defaults are sane; you can override everything.",
  },
  {
    q: "Does it modify my files without asking?",
    a: "Cassady plans before it edits and shows you the diff. For destructive or ambiguous changes it asks for confirmation. You're always one keystroke from saying no.",
  },
  {
    q: "What systems does it run on?",
    a: "macOS, Linux, and Windows. Anywhere your shell runs and Node can install an npm package — tmux, iTerm, kitty, Alacritty, Windows Terminal, SSH sessions.",
  },
  {
    q: "How is it different from other coding agents?",
    a: "Cassady is deliberately small. One binary, one job, no editor to learn. If you want a 200MB IDE with an agent bolted on, this isn't it.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-20">
      <SectionLabel>faq</SectionLabel>
      <SectionHeading>Questions, answered.</SectionHeading>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mt-10"
      >
        <Accordion type="single" collapsible className="border-t border-[var(--color-line)]">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}
