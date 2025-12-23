import { useState, useRef, useEffect } from "react";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import BrandLogo from "@/components/BrandLogo";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const aboutLinks = [
    { label: "About Us", href: "/about" },
    { label: "About BharatNet", href: "/about-bharatnet" },
  ];

  const platformLinks = [
    { label: "T-TEG Platform", href: "/t-teg-platform" },
    { label: "T-TEG Details", href: "/t-teg-details" },
  ];

  const servicesLinks = [
    { label: "All Services", href: "/#services" },
    { label: "TEG Expert Analysis", href: "/teg-expert-analysis" },
  ];

  const projectsLinks = [
    { label: "All Projects", href: "/#projects" },
    { label: "C-SIP (Shared Infrastructure)", href: "/csip" },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const DesktopDropdown = ({
    name,
    label,
    links,
    width = "w-48",
  }: {
    name: string;
    label: string;
    links: { label: string; href: string }[];
    width?: string;
  }) => (
    <div className="relative">
      <button
        onClick={() => toggleDropdown(name)}
        className="flex items-center gap-1 text-foreground/80 hover:text-primary font-medium transition-colors"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${openDropdown === name ? "rotate-180" : ""}`}
        />
      </button>

      {openDropdown === name && (
        <div className={`absolute top-full left-0 mt-2 ${width} bg-card border border-border rounded-lg shadow-elevated py-2 animate-fade-in z-50`}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
              onClick={() => setOpenDropdown(null)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );

  const MobileDropdown = ({
    name,
    label,
    links,
  }: {
    name: string;
    label: string;
    links: { label: string; href: string }[];
  }) => (
    <div>
      <button
        onClick={() => toggleDropdown(name)}
        className="flex items-center justify-between w-full text-foreground/80 hover:text-primary font-medium transition-colors py-2"
      >
        {label}
        <ChevronDown
          className={`w-4 h-4 transition-transform ${openDropdown === name ? "rotate-180" : ""}`}
        />
      </button>
      {openDropdown === name && (
        <div className="pl-4 space-y-1">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-foreground/70 hover:text-primary transition-colors py-2 text-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919910376192" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">+91 99103 76192</span>
            </a>
            <a href="mailto:info@transteg.com" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">info@transteg.com</span>
            </a>
          </div>
          <div className="text-xs opacity-90">
            Transforming Infrastructure Since 2010
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto px-4" ref={dropdownRef}>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <BrandLogo className="h-12 md:h-14 w-auto object-contain" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="/"
              className="text-foreground/80 hover:text-primary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              Home
            </a>

            <DesktopDropdown name="about" label="About" links={aboutLinks} />
            <DesktopDropdown name="platform" label="T-TEG Platform" links={platformLinks} />
            <DesktopDropdown name="services" label="Services" links={servicesLinks} width="w-52" />
            <DesktopDropdown name="projects" label="Projects" links={projectsLinks} width="w-60" />

            <a
              href="/#gallery"
              className="text-foreground/80 hover:text-primary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              Gallery
            </a>

            <a
              href="/use-cases"
              className="text-foreground/80 hover:text-primary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              Use Cases
            </a>

            <a
              href="/contact"
              className="text-foreground/80 hover:text-primary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button variant="hero" size="lg">
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              <a
                href="/"
                className="text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>

              <MobileDropdown name="about" label="About" links={aboutLinks} />
              <MobileDropdown name="platform" label="T-TEG Platform" links={platformLinks} />
              <MobileDropdown name="services" label="Services" links={servicesLinks} />
              <MobileDropdown name="projects" label="Projects" links={projectsLinks} />

              <a
                href="/#gallery"
                className="text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Gallery
              </a>

              <a
                href="/use-cases"
                className="text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Use Cases
              </a>

              <a
                href="/contact"
                className="text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>

              <Button variant="hero" className="mt-2">
                Get Quote
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
