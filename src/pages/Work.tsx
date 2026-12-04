import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioStores } from "@/data/portfolio";

const Work = () => (
  <>
    <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-6">Our Work</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-hero-foreground tracking-tight max-w-4xl leading-[0.95]">
            Selected ecommerce portfolio
          </h1>
          <p className="mt-6 text-lg text-hero-muted max-w-2xl">
            A selection of live storefronts from our portfolio. Explore each brand's website.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {portfolioStores.map((store, i) => (
            <AnimatedSection key={store.name} delay={(i % 3) * 0.06}>
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${store.name}`}
                className="group flex min-h-56 flex-col justify-between border border-border p-7 transition-colors duration-300 hover:bg-muted/50"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-medium text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={18} className="text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight">{store.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{new URL(store.url).hostname.replace(/^www\./, "")}</p>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 md:py-32 bg-hero text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-hero-foreground tracking-tight">
            Ready to grow your store?
          </h2>
          <p className="mt-6 text-lg text-hero-muted max-w-xl mx-auto">
            Let's talk about building a storefront that works harder for your business.
          </p>
          <Button variant="hero" size="lg" className="mt-10" asChild>
            <Link to="/contact">Start a Project <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Work;
