import { useState } from "react";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/transteg-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);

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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">+91 98765 43210</span>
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
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <img src={logo} alt="TRANSTEG LIFECYCLE PVT. LTD" className="h-12 md:h-14" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="/"
              className="text-foreground/80 hover:text-primary font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
            >
              Home
            </a>
            
            {/* About Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsAboutOpen(true)}
              onMouseLeave={() => setIsAboutOpen(false)}
            >
              <button className="flex items-center gap-1 text-foreground/80 hover:text-primary font-medium transition-colors">
                About
                <ChevronDown className={`w-4 h-4 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isAboutOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-elevated py-2 animate-fade-in">
                  {aboutLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            
            {/* T-TEG Platform Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsPlatformOpen(true)}
              onMouseLeave={() => setIsPlatformOpen(false)}
            >
              <button className="flex items-center gap-1 text-foreground/80 hover:text-primary font-medium transition-colors">
                T-TEG Platform
                <ChevronDown className={`w-4 h-4 transition-transform ${isPlatformOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isPlatformOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-elevated py-2 animate-fade-in">
                  {platformLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsServicesOpen(true)}
              onMouseLeave={() => setIsServicesOpen(false)}
            >
              <button className="flex items-center gap-1 text-foreground/80 hover:text-primary font-medium transition-colors">
                Services
                <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-52 bg-card border border-border rounded-lg shadow-elevated py-2 animate-fade-in">
                  {servicesLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Projects Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsProjectsOpen(true)}
              onMouseLeave={() => setIsProjectsOpen(false)}
            >
              <button className="flex items-center gap-1 text-foreground/80 hover:text-primary font-medium transition-colors">
                Projects
                <ChevronDown className={`w-4 h-4 transition-transform ${isProjectsOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isProjectsOpen && (
                <div className="absolute top-full left-0 mt-2 w-60 bg-card border border-border rounded-lg shadow-elevated py-2 animate-fade-in">
                  {projectsLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="block px-4 py-2 text-foreground/80 hover:text-primary hover:bg-muted/50 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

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
              
              {/* Mobile About Dropdown */}
              <div>
                <button 
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  className="flex items-center justify-between w-full text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                >
                  About
                  <ChevronDown className={`w-4 h-4 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`} />
                </button>
                {isAboutOpen && (
                  <div className="pl-4 space-y-1">
                    {aboutLinks.map((link) => (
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
              
              {/* Mobile Platform Dropdown */}
              <div>
                <button 
                  onClick={() => setIsPlatformOpen(!isPlatformOpen)}
                  className="flex items-center justify-between w-full text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                >
                  T-TEG Platform
                  <ChevronDown className={`w-4 h-4 transition-transform ${isPlatformOpen ? 'rotate-180' : ''}`} />
                </button>
                {isPlatformOpen && (
                  <div className="pl-4 space-y-1">
                    {platformLinks.map((link) => (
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

              {/* Mobile Services Dropdown */}
              <div>
                <button 
                  onClick={() => setIsServicesOpen(!isServicesOpen)}
                  className="flex items-center justify-between w-full text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                >
                  Services
                  <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                {isServicesOpen && (
                  <div className="pl-4 space-y-1">
                    {servicesLinks.map((link) => (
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

              {/* Mobile Projects Dropdown */}
              <div>
                <button 
                  onClick={() => setIsProjectsOpen(!isProjectsOpen)}
                  className="flex items-center justify-between w-full text-foreground/80 hover:text-primary font-medium transition-colors py-2"
                >
                  Projects
                  <ChevronDown className={`w-4 h-4 transition-transform ${isProjectsOpen ? 'rotate-180' : ''}`} />
                </button>
                {isProjectsOpen && (
                  <div className="pl-4 space-y-1">
                    {projectsLinks.map((link) => (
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
