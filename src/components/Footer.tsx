import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-hero border-t border-hero-foreground/10">
    <div className="container py-12 md:py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link to="/" className="font-display text-xl font-bold text-hero-foreground">
            AH<span className="text-gradient">Launchers</span>
          </Link>
          <p className="mt-3 text-sm text-hero-muted max-w-xs">
            Helping Shopify store owners increase conversions and scale sustainably.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-hero-foreground mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[{ to: "/", label: "Home" }, { to: "/about", label: "About" }, { to: "/services", label: "Services" }, { to: "/contact", label: "Contact" }].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-hero-muted hover:text-hero-foreground transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-hero-foreground mb-4">Get In Touch</h4>
          <p className="text-sm text-hero-muted">Ready to grow your Shopify store?</p>
          <Link to="/contact" className="text-sm text-primary hover:underline mt-2 inline-block">
            Request a Free Store Review →
          </Link>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-hero-foreground/10 text-center text-sm text-hero-muted">
        © {new Date().getFullYear()} AHLaunchers. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
