import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight } from "lucide-react";

const stats = [
  { num: "50+", label: "Projects Delivered" },
  { num: "180%", label: "Avg. Conversion Lift" },
  { num: "$12M+", label: "Revenue Generated" },
  { num: "98%", label: "Client Retention" },
];

const values = [
  { title: "Strategy First", desc: "We never design or build without a clear strategic foundation. Every pixel serves a business purpose." },
  { title: "Results Obsessed", desc: "Beautiful design means nothing without results. We measure everything and optimize relentlessly." },
  { title: "Radical Transparency", desc: "No black boxes. You'll always know what we're doing, why we're doing it, and how it's performing." },
  { title: "Long-Term Thinking", desc: "We build for scale, not quick fixes. Our solutions grow with your business." },
];

const About = () => (
  <>
    <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-6">About</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-hero-foreground tracking-tight max-w-4xl leading-[0.95]">
            We're a team obsessed with growth
          </h1>
          <p className="mt-6 text-lg text-hero-muted max-w-2xl">
            AHLaunchers is a performance-focused digital agency. We combine strategy, design, and technology to build brands that scale.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Stats */}
    <section className="py-20 border-b border-border">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="text-center">
                <p className="font-display text-4xl md:text-5xl font-bold tracking-tight">{s.num}</p>
                <p className="text-sm text-muted-foreground mt-2">{s.label}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Story */}
    <section className="py-24 md:py-32">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <AnimatedSection>
            <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-4">Our Story</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Built on the belief that great design should drive business results
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                Most agencies focus on making things look pretty. We focus on making them <strong className="text-foreground">profitable</strong>. Every project starts with understanding your business goals, your audience, and the metrics that matter.
              </p>
              <p>
                We've helped brands across e-commerce, SaaS, fintech, and lifestyle verticals transform their digital presence into a genuine growth engine. Our approach is methodical, data-informed, and relentlessly focused on outcomes.
              </p>
              <p>
                Whether you're a startup looking to establish your brand or an established company ready to scale — we bring the strategy, craft, and technical excellence to get you there.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-24 md:py-32 bg-section-alt">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.2em] mb-4">What Drives Us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Our values</h2>
        </AnimatedSection>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-border">
          {values.map((v, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="py-10 md:p-12 border-b border-border md:odd:border-r">
                <h3 className="font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 md:py-32 bg-hero text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-hero-foreground tracking-tight">
            Let's work together
          </h2>
          <p className="mt-6 text-lg text-hero-muted max-w-xl mx-auto">
            Ready to build something great? We'd love to hear about your project.
          </p>
          <Button variant="hero" size="lg" className="mt-10" asChild>
            <Link to="/contact">Start a Conversation <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default About;
