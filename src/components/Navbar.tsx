import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-hero/95 backdrop-blur-md border-b border-hero-foreground/10">
      <div className="container flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="font-display text-xl md:text-2xl font-bold text-hero-foreground tracking-tight">
          AH<span className="text-gradient">Launchers</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === l.to ? "text-primary" : "text-hero-muted hover:text-hero-foreground"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Button variant="hero" size="lg" asChild>
            <Link to="/contact">Get Free Store Review</Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-hero-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-hero border-t border-hero-foreground/10 pb-6">
          <div className="container flex flex-col gap-4 pt-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium py-2 ${
                  location.pathname === l.to ? "text-primary" : "text-hero-muted"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Button variant="hero" asChild>
              <Link to="/contact" onClick={() => setOpen(false)}>Get Free Store Review</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
