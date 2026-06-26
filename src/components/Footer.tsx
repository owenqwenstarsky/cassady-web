import { Github, Twitter, FileText } from "lucide-react";

const columns = [
  {
    heading: "product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how" },
      { label: "FAQ", href: "#faq" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    heading: "resources",
    links: [
      { label: "Docs", href: "#" },
      { label: "npm package", href: "#" },
      { label: "GitHub", href: "#" },
      { label: "Report a bug", href: "#" },
    ],
  },
  {
    heading: "connect",
    links: [
      { label: "Twitter / X", href: "#" },
      { label: "Discord", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5">
              <img
                src="/cass-logo-transparent.png"
                alt="Cassady"
                className="h-7 w-7"
              />
              <span className="font-mono text-base font-medium tracking-tight text-[var(--color-fg)]">
                cassady
              </span>
            </a>
            <p className="mt-4 max-w-xs font-sans text-sm text-[var(--color-fg-muted)]">
              A clean, simple terminal coding agent. Written in Rust, installed
              with npm.
            </p>
            <div className="mt-5 flex gap-2">
              <a
                href="#"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center border border-[var(--color-line)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-8 w-8 items-center justify-center border border-[var(--color-line)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Docs"
                className="flex h-8 w-8 items-center justify-center border border-[var(--color-line)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
              >
                <FileText className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-fg-dim)]">
                {col.heading}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="font-sans text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-accent)]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-line)] pt-6 sm:flex-row">
          <p className="font-mono text-xs text-[var(--color-fg-dim)]">
            © {new Date().getFullYear()} cassady — MIT license
          </p>
          <p className="font-mono text-xs text-[var(--color-fg-dim)]">
            built in rust · shipped with npm
          </p>
        </div>
      </div>
    </footer>
  );
}
