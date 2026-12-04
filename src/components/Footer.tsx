import { Link } from "react-router-dom";
import logoAsset from "@/assets/ahlaunchers-logo.png.asset.json";

const Footer = () => (
  <footer className="bg-hero border-t border-hero-foreground/5">
    <div className="container py-16 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-3 font-display text-2xl font-bold text-hero-foreground">
            <img src={logoAsset.url} alt="" className="h-12 w-12 shrink-0 rounded-sm object-cover" />
            <span>AHLaunchers</span>
          </Link>
          <p className="mt-4 text-sm text-hero-muted max-w-sm leading-relaxed">
            We build high-converting websites that scale brands. Strategy-first design, development, and growth for modern businesses.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold text-hero-foreground mb-4 text-sm uppercase tracking-wider">Pages</h4>
          <div className="flex flex-col gap-3">
            {[
              { to: "/", label: "Home" },
              { to: "/services", label: "Services" },
              { to: "/work", label: "Work" },
              { to: "/about", label: "About" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-sm text-hero-muted hover:text-hero-foreground transition-colors duration-300">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-semibold text-hero-foreground mb-4 text-sm uppercase tracking-wider">Connect</h4>
          <div className="flex flex-col gap-3">
            <Link to="/contact" className="text-sm text-hero-muted hover:text-hero-foreground transition-colors duration-300">
              Start a Project
            </Link>
            <span className="text-sm text-hero-muted">workwithus.ahlaunchers@gmail.com</span>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-hero-foreground/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-hero-muted">© {new Date().getFullYear()} AHLaunchers. All rights reserved.</p>
        <p className="text-sm text-hero-muted">Crafted with precision.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
