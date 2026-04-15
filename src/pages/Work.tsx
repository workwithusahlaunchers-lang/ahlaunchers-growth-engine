import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight } from "lucide-react";

const caseStudies = [
  { title: "Lumière Fashion", category: "E-Commerce Redesign", result: "+180% Conversion Rate", desc: "Complete brand overhaul and storefront redesign that tripled online revenue in 4 months.", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop" },
  { title: "Novatech SaaS", category: "Web Design & Development", result: "+240% Lead Generation", desc: "A conversion-focused marketing site that positioned Novatech as the category leader.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop" },
  { title: "Verde Organics", category: "Branding & CRO", result: "$2.4M Revenue Growth", desc: "End-to-end brand strategy and conversion optimization for a DTC wellness brand.", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop" },
  { title: "Atlas Fitness", category: "Full-Stack Build", result: "+320% Online Sales", desc: "Digital transformation from brick-and-mortar to a thriving e-commerce ecosystem.", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop" },
  { title: "Meridian Finance", category: "Web Design & CRO", result: "+150% Qualified Leads", desc: "A trust-building digital presence for a modern fintech company entering new markets.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop" },
];

const Work = () => (
  <>
    <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="container">
        <AnimatedSection>
          <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-6">Our Work</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-hero-foreground tracking-tight max-w-4xl leading-[0.95]">
            Case studies & selected projects
          </h1>
          <p className="mt-6 text-lg text-hero-muted max-w-2xl">
            Every project starts with strategy and ends with measurable results. Here's a look at the work that drives growth.
          </p>
        </AnimatedSection>
      </div>
    </section>

    <section className="py-24 md:py-32">
      <div className="container">
        <div className="space-y-20">
          {caseStudies.map((cs, i) => (
            <AnimatedSection key={i}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{cs.category}</span>
                  <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 tracking-tight">{cs.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{cs.desc}</p>
                  <div className="mt-6 inline-block bg-muted rounded-md px-4 py-2">
                    <span className="text-sm font-semibold">{cs.result}</span>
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
            Ready for results like these?
          </h2>
          <p className="mt-6 text-lg text-hero-muted max-w-xl mx-auto">
            Let's discuss how we can drive similar growth for your business.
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
