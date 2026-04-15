import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Web Design",
    desc: "Pixel-perfect, conversion-focused design that communicates your brand's value and drives user action. We create interfaces that are both beautiful and functional.",
    outcomes: ["UI/UX Design", "Design Systems", "Responsive Design", "Prototyping"],
  },
  {
    num: "02",
    title: "Web Development",
    desc: "High-performance websites and web applications built with modern tech stacks. Clean code, fast load times, and seamless user experiences.",
    outcomes: ["Custom Development", "CMS Integration", "E-Commerce", "API Development"],
  },
  {
    num: "03",
    title: "Conversion Rate Optimization",
    desc: "Data-driven strategies to maximize the percentage of visitors who take action. A/B testing, analytics, and continuous iteration for measurable growth.",
    outcomes: ["A/B Testing", "Analytics Setup", "Funnel Optimization", "Landing Pages"],
  },
  {
    num: "04",
    title: "Branding",
    desc: "Strategic brand development that positions you for growth. From brand strategy to visual identity, we create brands that resonate and differentiate.",
    outcomes: ["Brand Strategy", "Visual Identity", "Brand Guidelines", "Messaging"],
  },
  {
    num: "05",
    title: "Growth Strategy",
    desc: "Holistic growth planning that combines digital marketing, content strategy, and performance optimization to scale your business predictably.",
    outcomes: ["Growth Roadmap", "Content Strategy", "SEO", "Paid Acquisition"],
  },
];

const Services = () => (
  <>
    <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-6">Services</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-hero-foreground tracking-tight max-w-4xl leading-[0.95]">
            Everything you need to grow
          </h1>
          <p className="mt-6 text-lg text-hero-muted max-w-2xl">
            End-to-end services designed to build, optimize, and scale your digital presence.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="container max-w-5xl">
        <div className="space-y-0 border-t border-border">
          {services.map((s, i) => (
            <AnimatedSection key={i} delay={0.05 * i}>
              <div className="py-12 md:py-16 border-b border-border group">
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-16">
                  <span className="text-sm font-medium text-muted-foreground shrink-0 md:w-16">{s.num}</span>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight group-hover:translate-x-2 transition-transform duration-500">{s.title}</h3>
                    <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">{s.desc}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {s.outcomes.map((o, j) => (
                        <span key={j} className="text-xs font-medium text-muted-foreground bg-muted rounded-full px-3 py-1.5">
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-24 md:py-32 bg-hero text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-hero-foreground tracking-tight">
            Not sure what you need?
          </h2>
          <p className="mt-6 text-lg text-hero-muted max-w-xl mx-auto">
            Let's talk about your goals and we'll recommend the right approach.
          </p>
          <Button variant="hero" size="lg" className="mt-10" asChild>
            <Link to="/contact">Get Started <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Services;
