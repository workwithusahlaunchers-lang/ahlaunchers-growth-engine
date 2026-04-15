import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AnimatedSection from "@/components/AnimatedSection";
import { ArrowRight, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  company: z.string().trim().max(200).optional(),
  website: z.string().trim().max(500).optional(),
  message: z.string().trim().min(1, "Tell us about your project").max(2000),
});

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", company: "", website: "", message: "" });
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
    toast({ title: "Message sent!", description: "We'll get back to you within 24 hours." });
  };

  return (
    <>
      <section className="bg-hero pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="container">
          <AnimatedSection>
            <p className="text-sm font-medium text-hero-muted uppercase tracking-[0.2em] mb-6">Contact</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-hero-foreground tracking-tight max-w-4xl leading-[0.95]">
              Let's start a project together
            </h1>
            <p className="mt-6 text-lg text-hero-muted max-w-2xl">
              Tell us about your goals and we'll get back to you within 24 hours.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-3">
              <AnimatedSection>
                {submitted ? (
                  <div className="bg-muted border border-border rounded-lg p-12 text-center">
                    <div className="w-16 h-16 bg-foreground rounded-full flex items-center justify-center mx-auto mb-6">
                      <Mail className="text-background" size={28} />
                    </div>
                    <h3 className="font-display text-2xl font-bold">Thank you!</h3>
                    <p className="mt-3 text-muted-foreground">We've received your message and will be in touch within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name" className="text-sm font-medium">Name *</Label>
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
                        <Label htmlFor="email" className="text-sm font-medium">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="mt-2"
                        />
                        {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="company" className="text-sm font-medium">Company</Label>
                        <Input
                          id="company"
                          placeholder="Your company"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="website" className="text-sm font-medium">Website</Label>
                        <Input
                          id="website"
                          placeholder="https://yoursite.com"
                          value={form.website}
                          onChange={(e) => setForm({ ...form, website: e.target.value })}
                          className="mt-2"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-sm font-medium">Tell us about your project *</Label>
                      <Textarea
                        id="message"
                        placeholder="What are your goals? What challenges are you facing?"
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="mt-2 min-h-[150px]"
                      />
                      {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                    </div>
                    <Button variant="default" size="lg" className="w-full" type="submit">
                      Send Message <ArrowRight className="ml-1" size={18} />
                    </Button>
                  </form>
                )}
              </AnimatedSection>
            </div>

            <div className="lg:col-span-2">
              <AnimatedSection delay={0.15}>
                <div className="space-y-10">
                  <div>
                    <h3 className="font-display text-lg font-bold mb-4">What happens next?</h3>
                    <div className="space-y-5">
                      {[
                        { num: "1", text: "We review your project details and get back to you within 24 hours." },
                        { num: "2", text: "We schedule a discovery call to dive deeper into your goals." },
                        { num: "3", text: "We deliver a tailored proposal with strategy, timeline, and pricing." },
                      ].map((step) => (
                        <div key={step.num} className="flex gap-4">
                          <span className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-sm font-bold shrink-0">
                            {step.num}
                          </span>
                          <p className="text-sm text-muted-foreground leading-relaxed pt-1">{step.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-border pt-10">
                    <h3 className="font-display text-lg font-bold mb-2">Email us directly</h3>
                    <p className="text-sm text-muted-foreground">workwithus.ahlaunchers@gmail.com</p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
