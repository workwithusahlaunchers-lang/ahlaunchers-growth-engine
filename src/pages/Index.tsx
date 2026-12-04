import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioStores } from "@/data/portfolio";

const logos = ["Stripe", "Shopify", "Webflow", "Notion", "Figma", "Vercel"];

const services = [
  { num: "01", title: "Web Design", desc: "Pixel-perfect interfaces that captivate users and drive action. Every element serves a purpose." },
  { num: "02", title: "Web Development", desc: "High-performance websites built with modern tech stacks. Fast, scalable, and conversion-optimized." },
  { num: "03", title: "CRO", desc: "Data-driven optimization that turns more visitors into customers. A/B testing, analytics, and continuous improvement." },
  { num: "04", title: "Branding", desc: "Strategic brand identities that differentiate and resonate. From positioning to visual systems." },
];

const steps = [
  { num: "01", title: "Strategy", desc: "Deep-dive into your business, audience, and goals to build the right foundation." },
  { num: "02", title: "Design", desc: "Crafting visual experiences that align with your brand and convert visitors." },
  { num: "03", title: "Development", desc: "Building with clean code, performance-first architecture, and scalability in mind." },
  { num: "04", title: "Optimization", desc: "Continuous testing, iteration, and refinement to maximize results." },
];

const testimonials = [
  { name: "Sarah Mitchell", role: "CEO, Lumière Fashion", text: "AHLaunchers transformed our entire digital presence. The results speak for themselves — our conversion rate tripled within months." },
  { name: "James Park", role: "Founder, Novatech", text: "The team's strategic approach to design and development set them apart. They didn't just build a website — they built a growth engine." },
  { name: "Lisa Torres", role: "CMO, Verde Organics", text: "Working with AHLaunchers was a game-changer. Their obsession with performance and detail is unmatched." },
];

const Index = () => (
  <>
    {/* Hero */}
    <section className="bg-hero relative min-h-screen flex items-center">
      <div className="container pt-20 pb-20 md:pt-32 md:pb-32">
        <div className="max-w-5xl">
          <AnimatedSection>
            <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-6">
              Digital Agency
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-hero-foreground leading-[0.95] tracking-tight">
              We Build High-Converting Websites That Scale Brands
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-8 text-lg md:text-xl text-hero-muted max-w-2xl leading-relaxed">
              Strategy-first design, development, and growth for modern businesses.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">Get Started <ArrowRight className="ml-1" size={18} /></Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/work">View Work</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Logos */}
    <section className="py-16 border-b border-border">
      <div className="container">
        <AnimatedSection>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-[0.2em] text-center mb-10">
            Trusted by forward-thinking brands
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {logos.map((logo) => (
              <span key={logo} className="text-lg font-display font-semibold text-muted-foreground/40 tracking-tight">
                {logo}
              </span>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Services */}
    <section className="py-24 md:py-32">
      <div className="container">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-4">What We Do</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                Services built for growth
              </h2>
            </div>
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">All Services <ArrowUpRight size={16} /></Link>
            </Button>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-border">
          {services.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="group p-8 md:p-12 border-b border-border md:even:border-l hover:bg-muted/50 transition-colors duration-500 cursor-pointer">
                <span className="text-sm font-medium text-muted-foreground">{s.num}</span>
                <h3 className="font-display text-2xl md:text-3xl font-bold mt-4 group-hover:translate-x-2 transition-transform duration-500">{s.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Case Studies */}
    <section className="py-24 md:py-32 bg-hero">
      <div className="container">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-4">Selected Work</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-hero-foreground tracking-tight">
                Storefronts we’ve worked on
              </h2>
            </div>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/work">View Portfolio <ArrowUpRight size={16} /></Link>
            </Button>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {portfolioStores.slice(0, 4).map((store, i) => (
            <AnimatedSection key={store.name} delay={i * 0.08}>
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${store.name}`}
                className="group flex min-h-44 flex-col justify-between border border-hero-foreground/20 p-6 md:p-8 transition-colors duration-300 hover:bg-hero-foreground/10"
              >
                <div className="flex items-start justify-between">
                  <span className="text-xs font-medium text-hero-muted">{String(i + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={18} className="text-hero-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-hero-foreground" />
                </div>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-hero-foreground">{store.name}</h3>
                  <p className="mt-2 text-sm text-hero-muted">{new URL(store.url).hostname.replace(/^www\./, "")}</p>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-24 md:py-32">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-4">Our Process</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight max-w-2xl">
            A proven path from concept to results
          </h2>
        </AnimatedSection>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-border">
          {steps.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="py-10 md:px-8 md:first:pl-0 md:last:pr-0 border-b md:border-b-0 md:border-r md:last:border-r-0 border-border">
                <span className="text-5xl font-display font-bold text-muted-foreground/20">{s.num}</span>
                <h3 className="font-display text-xl font-bold mt-4">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-24 md:py-32 bg-section-alt">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-4">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Client voices
          </h2>
        </AnimatedSection>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-background border border-border rounded-lg p-8 md:p-10 h-full flex flex-col">
                <p className="text-foreground leading-relaxed flex-1">"{t.text}"</p>
                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-24 md:py-40 bg-hero">
      <div className="container text-center">
        <AnimatedSection>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-hero-foreground tracking-tight max-w-4xl mx-auto leading-[0.95]">
            Let's build something that grows your business
          </h2>
          <p className="mt-8 text-lg text-hero-muted max-w-xl mx-auto">
            Ready to take your digital presence to the next level? Let's talk.
          </p>
          <Button variant="hero" size="lg" className="mt-10" asChild>
            <Link to="/contact">Get Started <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Index;
