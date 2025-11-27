import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Process } from "@/components/Process";
import { ServiceHighlights } from "@/components/ServiceHighlights";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  return (
    <div id="top" className="min-h-screen bg-zinc-950 text-white">
      <Navigation />
      <main>
        <Hero />
        <div className="relative bg-zinc-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.12),_transparent_55%)]" />
          <div className="relative flex flex-col gap-6">
            <ServiceHighlights />
            <Process />
            <PortfolioGrid />
            <Testimonials />
            <div className="px-6 pb-24 pt-6 sm:px-12 lg:px-0">
              <CallToAction />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
