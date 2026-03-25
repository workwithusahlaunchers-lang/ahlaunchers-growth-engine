import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, BarChart3, Paintbrush, Rocket, Target, ShoppingCart, TrendingDown, Users } from "lucide-react";

const benefits = [
  { icon: Target, title: "Conversion Optimization", desc: "Data-driven strategies to turn more visitors into paying customers." },
  { icon: Paintbrush, title: "Store Redesign", desc: "Modern, high-converting Shopify stores built for performance." },
  { icon: BarChart3, title: "Marketing Strategy", desc: "Targeted campaigns that drive qualified traffic to your store." },
  { icon: Rocket, title: "Scaling Systems", desc: "Automated processes and systems to grow without the chaos." },
];

const steps = [
  { num: "01", title: "Audit", desc: "We analyze your store, traffic, and conversion funnel to find what's holding you back." },
  { num: "02", title: "Optimize", desc: "We implement proven strategies to fix leaks and boost your store's performance." },
  { num: "03", title: "Scale", desc: "With a solid foundation, we help you scale revenue sustainably." },
];

const problems = [
  { icon: TrendingDown, title: "Low Conversion Rates", desc: "Visitors aren't buying. Your store looks great but doesn't convert." },
  { icon: ShoppingCart, title: "No Consistent Sales", desc: "Sales are unpredictable and you can't figure out what's working." },
  { icon: Users, title: "Poor Traffic Quality", desc: "You're spending on ads but attracting the wrong audience." },
];

const testimonials = [
  { name: "Sarah M.", role: "Fashion Store Owner", text: "AHLaunchers doubled our conversion rate in just 6 weeks. The audit alone was worth 10x the investment." },
  { name: "James K.", role: "Supplements Brand", text: "They completely redesigned our product pages and our average order value jumped 40%. Incredible team." },
  { name: "Lisa T.", role: "Home Decor Store", text: "Finally a team that understands Shopify inside and out. Our store went from $5k to $25k/month." },
];

const Index = () => (
  <>
    {/* Hero */}
    <section className="bg-hero relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-dark opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="container relative pt-32 pb-20 md:pt-44 md:pb-32 text-center">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs font-medium text-primary">Trusted by growing eCommerce brands</span>
          </div>
        </AnimatedSection>
        <AnimatedSection delay={0.1}>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-hero-foreground leading-tight max-w-4xl mx-auto">
            Turn Your Shopify Store Into a{" "}
            <span className="text-gradient">Sales Machine</span>
          </h1>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <p className="mt-6 text-lg md:text-xl text-hero-muted max-w-2xl mx-auto">
            We help Shopify store owners increase conversions, improve performance, and scale sustainably.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.3}>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" className="text-base px-8 py-6" asChild>
              <Link to="/contact">Get Free Store Review <ArrowRight className="ml-1" size={18} /></Link>
            </Button>
            <Button variant="hero-outline" size="lg" className="text-base px-8 py-6" asChild>
              <Link to="/services">Our Services</Link>
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Problems */}
    <section className="py-20 md:py-28 bg-section-alt">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest text-center">Sound familiar?</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mt-3 max-w-2xl mx-auto">
            Common Problems Shopify Owners Face
          </h2>
        </AnimatedSection>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((p, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-card rounded-xl p-8 shadow-card border border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-5">
                  <p.icon className="text-destructive" size={24} />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* What We Do */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest text-center">What We Do</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mt-3 max-w-2xl mx-auto">
            Everything You Need to Grow Your Shopify Store
          </h2>
        </AnimatedSection>
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((b, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="group rounded-xl border border-border p-6 hover:border-primary/30 hover:shadow-glow/20 transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-gradient-blue group-hover:text-primary-foreground transition-colors">
                  <b.icon size={22} className="text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-foreground">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Process */}
    <section className="py-20 md:py-28 bg-hero">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest text-center">Our Process</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mt-3 text-hero-foreground">
            Simple. Proven. Effective.
          </h2>
        </AnimatedSection>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="text-center">
                <span className="text-5xl font-display font-bold text-gradient">{s.num}</span>
                <h3 className="font-display text-xl font-semibold text-hero-foreground mt-4">{s.title}</h3>
                <p className="mt-3 text-sm text-hero-muted leading-relaxed max-w-xs mx-auto">{s.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 md:py-28">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest text-center">Testimonials</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-center mt-3">
            What Our Clients Say
          </h2>
        </AnimatedSection>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="bg-section-alt rounded-xl p-8 border border-border">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-primary text-lg">★</span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed italic">"{t.text}"</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-blue flex items-center justify-center text-primary-foreground font-semibold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-20 md:py-28 bg-hero">
      <div className="container text-center">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-hero-foreground max-w-3xl mx-auto">
            Ready to <span className="text-gradient">Scale Your Store</span>?
          </h2>
          <p className="mt-5 text-lg text-hero-muted max-w-xl mx-auto">
            Get a free, no-obligation store review and see exactly where you're leaving money on the table.
          </p>
          <Button variant="hero" size="lg" className="mt-8 text-base px-10 py-6" asChild>
            <Link to="/contact">Get Free Store Review <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Index;
