import { ArrowRight, Zap, Radio, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-hero pt-32 pb-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium animate-fade-in">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse-glow" />
              Industry Leaders in Infrastructure Transformation
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Transforming{" "}
              <span className="text-primary">Telecom</span>,{" "}
              <span className="text-secondary">Electricity</span> &{" "}
              <span className="text-accent">City Gas</span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
              TRANSTEG LIFECYCLE PVT. LTD delivers comprehensive infrastructure solutions 
              with cutting-edge technology and unmatched expertise across India's growing utility sectors.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="xl">
                Explore Services
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="heroOutline" size="xl">
                Contact Us
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div>
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary">15+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">20+</div>
                <div className="text-sm text-muted-foreground">States Covered</div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative hidden lg:block animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full aspect-square">
              {/* Central Circle */}
              <div className="absolute inset-1/4 bg-card rounded-full shadow-elevated flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-5xl font-bold text-primary">TLS</div>
                  <div className="text-sm text-muted-foreground mt-2">Lifecycle Solutions</div>
                </div>
              </div>

              {/* Orbiting Icons */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="w-20 h-20 bg-primary rounded-2xl shadow-card flex items-center justify-center animate-pulse-glow">
                  <Radio className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4">
                <div className="w-20 h-20 bg-secondary rounded-2xl shadow-card flex items-center justify-center animate-pulse-glow" style={{ animationDelay: "0.5s" }}>
                  <Zap className="w-10 h-10 text-secondary-foreground" />
                </div>
              </div>
              <div className="absolute bottom-0 right-0 translate-y-1/4 translate-x-1/4">
                <div className="w-20 h-20 bg-accent rounded-2xl shadow-card flex items-center justify-center animate-pulse-glow" style={{ animationDelay: "1s" }}>
                  <Flame className="w-10 h-10 text-accent-foreground" />
                </div>
              </div>

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                <circle cx="200" cy="200" r="150" fill="none" stroke="hsl(var(--border))" strokeWidth="2" strokeDasharray="10 5" className="animate-spin" style={{ animationDuration: "30s" }} />
                <circle cx="200" cy="200" r="100" fill="none" stroke="hsl(var(--muted))" strokeWidth="1" strokeDasharray="5 5" className="animate-spin" style={{ animationDuration: "20s", animationDirection: "reverse" }} />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
