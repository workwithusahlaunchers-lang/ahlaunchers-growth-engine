import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, BarChart3, Lightbulb, Shield, Zap } from "lucide-react";

const values = [
  { icon: BarChart3, title: "Data-Driven", desc: "Every decision is backed by analytics and real store data — no guesswork." },
  { icon: Zap, title: "Performance First", desc: "Speed, conversions, and ROI are our north star metrics on every project." },
  { icon: Shield, title: "Proven Frameworks", desc: "We use battle-tested strategies refined across hundreds of Shopify stores." },
  { icon: Lightbulb, title: "Continuous Optimization", desc: "Growth doesn't stop at launch. We iterate, test, and improve constantly." },
];

const About = () => (
  <>
    <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container text-center">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">About Us</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-hero-foreground mt-4 max-w-3xl mx-auto">
            A Performance-Focused <span className="text-gradient">Shopify Growth</span> Team
          </h1>
          <p className="mt-6 text-lg text-hero-muted max-w-2xl mx-auto">
            AHLaunchers exists to help Shopify store owners stop leaving revenue on the table. We combine deep eCommerce expertise with data-driven optimization to deliver measurable results.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Our Approach</h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              Most Shopify agencies focus on making stores look pretty. We focus on making them <strong className="text-foreground">profitable</strong>. Our team brings together conversion rate optimization, UX design, and growth marketing to create stores that don't just attract visitors — they turn them into loyal customers.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We've worked with brands across fashion, health & wellness, home goods, and more. Whether you're doing $1k or $100k per month, our frameworks are designed to identify bottlenecks and unlock your store's true potential.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center">What Drives Us</h2>
        </AnimatedSection>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {values.map((v, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <v.icon size={22} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 md:py-28 bg-hero text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-hero-foreground">Let's Talk Growth</h2>
          <p className="mt-4 text-lg text-hero-muted max-w-xl mx-auto">See how we can help your Shopify store reach its full potential.</p>
          <Button variant="hero" size="lg" className="mt-8 text-base px-10 py-6" asChild>
            <Link to="/contact">Get Free Store Review <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default About;
