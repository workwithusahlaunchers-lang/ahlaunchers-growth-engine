import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const logos = ["Stripe", "Shopify", "Webflow", "Notion", "Figma", "Vercel"];

const services = [
  { num: "01", title: "Web Design", desc: "Pixel-perfect interfaces that captivate users and drive action. Every element serves a purpose." },
  { num: "02", title: "Web Development", desc: "High-performance websites built with modern tech stacks. Fast, scalable, and conversion-optimized." },
  { num: "03", title: "CRO", desc: "Data-driven optimization that turns more visitors into customers. A/B testing, analytics, and continuous improvement." },
  { num: "04", title: "Branding", desc: "Strategic brand identities that differentiate and resonate. From positioning to visual systems." },
];

const caseStudies = [
  { title: "Lumière Fashion", category: "E-Commerce Redesign", result: "+180% Conversion Rate", desc: "Complete brand overhaul and storefront redesign that tripled online revenue in 4 months.", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop" },
  { title: "Novatech SaaS", category: "Web Design & Development", result: "+240% Lead Generation", desc: "A conversion-focused marketing site that positioned Novatech as the category leader.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop" },
  { title: "Verde Organics", category: "Branding & CRO", result: "$2.4M Revenue Growth", desc: "End-to-end brand strategy and conversion optimization for a DTC wellness brand.", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop" },
  { title: "Atlas Fitness", category: "Full-Stack Build", result: "+320% Online Sales", desc: "Digital transformation from brick-and-mortar to a thriving e-commerce ecosystem.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop" },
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
                Results that speak
              </h2>
            </div>
            <Button variant="hero-outline" size="lg" asChild>
              <Link to="/work">View All <ArrowUpRight size={16} /></Link>
            </Button>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((cs, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <Link to="/work" className="group block">
                <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-xs font-medium text-white/60 uppercase tracking-wider">{cs.category}</span>
                    <h3 className="font-display text-xl md:text-2xl font-bold text-white mt-2">{cs.title}</h3>
                    <p className="text-sm text-white/70 mt-2 max-w-sm">{cs.desc}</p>
                    <span className="inline-block mt-4 text-sm font-semibold text-white border-b border-white/30 pb-0.5">
                      {cs.result}
                    </span>
                  </div>
                </div>
              </Link>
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
