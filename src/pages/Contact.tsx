import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, Mail, MessageSquare } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  storeUrl: z.string().trim().max(500).optional(),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", storeUrl: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = formSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as string] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast({ title: "Request submitted!", description: "We'll get back to you within 24 hours." });
  };

  return (
    <>
      <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="container text-center">
          <AnimatedSection>
            <p className="text-sm font-semibold text-primary uppercase tracking-widest">Contact Us</p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-hero-foreground mt-4">
              Get Your <span className="text-gradient">Free Store Review</span>
            </h1>
            <p className="mt-6 text-lg text-hero-muted max-w-xl mx-auto">
              Fill out the form below and our team will review your store and get back to you within 24 hours.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <AnimatedSection>
              {submitted ? (
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-10 text-center">
                  <div className="w-16 h-16 bg-gradient-blue rounded-full flex items-center justify-center mx-auto mb-6">
                    <Mail className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground">Thank You!</h3>
                  <p className="mt-3 text-muted-foreground">We've received your request and will be in touch within 24 hours with your free store review.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-2"
                    />
                    {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="mt-2"
                    />
                    {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <Label htmlFor="storeUrl" className="text-sm font-medium text-foreground">Store URL (optional)</Label>
                    <Input
                      id="storeUrl"
                      placeholder="https://yourstore.myshopify.com"
                      value={form.storeUrl}
                      onChange={(e) => setForm({ ...form, storeUrl: e.target.value })}
                      className="mt-2"
                    />
                  </div>
                  <Button variant="hero" size="lg" className="w-full text-base py-6" type="submit">
                    Request Your Free Store Review <ArrowRight className="ml-1" size={18} />
                  </Button>
                </form>
              )}
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground">What happens next?</h3>
                  <div className="mt-6 space-y-5">
                    {[
                      { num: "1", text: "We review your store's performance, UX, and conversion funnel." },
                      { num: "2", text: "You receive a personalized audit report with actionable insights." },
                      { num: "3", text: "We hop on a call to walk you through the findings and next steps." },
                    ].map((step) => (
                      <div key={step.num} className="flex gap-4">
                        <span className="w-8 h-8 rounded-full bg-gradient-blue flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
                          {step.num}
                        </span>
                        <p className="text-sm text-muted-foreground leading-relaxed pt-1">{step.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-section-alt rounded-xl p-6 border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageSquare size={20} className="text-primary" />
                    <h4 className="font-display font-semibold text-foreground">Prefer to talk?</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Want to skip the form? Reach out directly and we'll schedule a discovery call at a time that works for you.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
