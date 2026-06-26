import { TooltipProvider } from "@/components/ui/tooltip";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TerminalDemo } from "@/components/TerminalDemo";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <TooltipProvider delayDuration={150}>
      <div className="vignette scanlines grain relative min-h-screen bg-[var(--color-bg)]">
        <Nav />
        <main className="relative z-10">
          <Hero />
          <TerminalDemo />
          <Features />
          <HowItWorks />
          <Faq />
        </main>
        <Footer />
      </div>
    </TooltipProvider>
  );
}
