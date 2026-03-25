import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, Search, TrendingUp, Layout, ShoppingBag, Rocket } from "lucide-react";

const services = [
  {
    icon: Search,
    title: "Store Audit & Optimization",
    desc: "A comprehensive analysis of your Shopify store's performance, UX, and conversion funnel. We identify exactly what's holding your store back and provide a prioritized action plan.",
    outcomes: ["Detailed performance report", "UX & conversion audit", "Prioritized roadmap"],
  },
  {
    icon: TrendingUp,
    title: "Conversion Rate Optimization",
    desc: "Systematic testing and optimization of your store's key touchpoints — from landing pages to checkout — to maximize the percentage of visitors who buy.",
    outcomes: ["A/B testing strategy", "Checkout optimization", "Revenue per visitor increase"],
  },
  {
    icon: Layout,
    title: "Product Page & Funnel Improvements",
    desc: "High-impact redesigns of your product pages, collection pages, and sales funnels built around proven conversion principles.",
    outcomes: ["Optimized product pages", "Sales funnel design", "Higher add-to-cart rates"],
  },
  {
    icon: ShoppingBag,
    title: "Shopify Store Setup / Redesign",
    desc: "Whether you're starting fresh or need a complete overhaul, we build fast, beautiful Shopify stores designed to convert from day one.",
    outcomes: ["Custom theme development", "Mobile-first design", "Performance optimization"],
  },
  {
    icon: Rocket,
    title: "Growth Strategy & Scaling",
    desc: "A holistic growth plan combining paid acquisition, email marketing, retention strategies, and operational systems to scale your revenue predictably.",
    outcomes: ["Growth roadmap", "Channel strategy", "Retention systems"],
  },
];

const Services = () => (
  <>
    <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container text-center">
        <AnimatedSection>
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">Our Services</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-hero-foreground mt-4 max-w-3xl mx-auto">
            Everything to <span className="text-gradient">Grow & Scale</span> Your Store
          </h1>
          <p className="mt-6 text-lg text-hero-muted max-w-2xl mx-auto">
            From audit to scaling — we offer end-to-end Shopify growth services designed to maximize your revenue.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-20 md:py-28">
      <div className="container max-w-4xl">
        <div className="flex flex-col gap-10">
          {services.map((s, i) => (
            <AnimatedSection key={i} delay={0.05 * i}>
              <div className="bg-card border border-border rounded-xl p-8 md:p-10 hover:shadow-card transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <s.icon size={24} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-foreground">{s.title}</h3>
                    <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.outcomes.map((o, j) => (
                        <span key={j} className="inline-flex items-center gap-1.5 bg-primary/5 text-primary text-xs font-medium rounded-full px-3 py-1.5 border border-primary/10">
                          ✓ {o}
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

    <section className="py-20 md:py-28 bg-hero text-center">
      <div className="container">
        <AnimatedSection>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-hero-foreground">Not Sure What You Need?</h2>
          <p className="mt-4 text-lg text-hero-muted max-w-xl mx-auto">Start with a free store review and we'll recommend the best path forward.</p>
          <Button variant="hero" size="lg" className="mt-8 text-base px-10 py-6" asChild>
            <Link to="/contact">Get Free Store Review <ArrowRight className="ml-1" size={18} /></Link>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  </>
);

export default Services;
