import { ArrowRight, Radio, Zap, Flame, Network, Shield, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const platformLogos = [
    { name: "Zomato", desc: "Food Delivery" },
    { name: "Uber", desc: "Transportation" },
    { name: "OYO", desc: "Hospitality" },
    { name: "WheelsEye", desc: "Logistics" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-hero pt-32 pb-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium animate-fade-in">
              <Network className="w-4 h-4" />
              India's First TEG Aggregation Platform
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight animate-fade-in" style={{ animationDelay: "0.1s" }}>
              The <span className="text-primary">Uber</span> of{" "}
              <span className="text-secondary">Telecom</span>,{" "}
              <span className="text-accent">Electricity</span> &{" "}
              City Gas Infrastructure
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl animate-fade-in" style={{ animationDelay: "0.2s" }}>
              A technology-based aggregation platform connecting utility companies with verified vendors 
              for efficient, data-driven infrastructure deployment. Like Uber revolutionized transportation, 
              we're transforming TEG infrastructure development.
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Button variant="hero" size="xl">
                Explore Platform
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="heroOutline" size="xl">
                Request Demo
              </Button>
            </div>

            {/* Platform Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Verified Vendors</div>
                  <div className="text-xs text-muted-foreground">Credential & Performance Tracking</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border">
                <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Smart Matching</div>
                  <div className="text-xs text-muted-foreground">Algorithmic Project Allocation</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Project Management</div>
                  <div className="text-xs text-muted-foreground">Timeline & Resource Tracking</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-card/50 rounded-lg border border-border">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Network className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Risk Mitigation</div>
                  <div className="text-xs text-muted-foreground">Trust-Building Ecosystem</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element - Platform Concept */}
          <div className="relative hidden lg:block animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-full aspect-square">
              {/* Central Platform */}
              <div className="absolute inset-[20%] bg-card rounded-3xl shadow-elevated flex flex-col items-center justify-center border border-border">
                <div className="text-center p-6">
                  <div className="text-4xl font-bold text-primary mb-1">TEG</div>
                  <div className="text-lg font-semibold text-foreground">Platform</div>
                  <div className="text-xs text-muted-foreground mt-2 max-w-[150px]">
                    Connecting Demand & Supply
                  </div>
                </div>
              </div>

              {/* Demand Side - Top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4">
                <div className="bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-card text-center">
                  <div className="font-semibold">Utility Companies</div>
                  <div className="text-xs opacity-80">Demand Side</div>
                </div>
              </div>

              {/* Supply Side - Bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/4">
                <div className="bg-secondary text-secondary-foreground px-6 py-3 rounded-xl shadow-card text-center">
                  <div className="font-semibold">Verified Vendors</div>
                  <div className="text-xs opacity-80">Supply Side</div>
                </div>
              </div>

              {/* Telecom Icon - Left */}
              <div className="absolute left-0 top-1/4 -translate-x-1/4">
                <div className="w-16 h-16 bg-primary rounded-2xl shadow-card flex items-center justify-center animate-pulse-glow">
                  <Radio className="w-8 h-8 text-primary-foreground" />
                </div>
                <div className="text-center mt-2 text-xs font-medium text-foreground">Telecom</div>
              </div>

              {/* Electricity Icon - Right Top */}
              <div className="absolute right-0 top-1/4 translate-x-1/4">
                <div className="w-16 h-16 bg-secondary rounded-2xl shadow-card flex items-center justify-center animate-pulse-glow" style={{ animationDelay: "0.5s" }}>
                  <Zap className="w-8 h-8 text-secondary-foreground" />
                </div>
                <div className="text-center mt-2 text-xs font-medium text-foreground">Electricity</div>
              </div>

              {/* City Gas Icon - Right Bottom */}
              <div className="absolute right-0 bottom-1/4 translate-x-1/4">
                <div className="w-16 h-16 bg-accent rounded-2xl shadow-card flex items-center justify-center animate-pulse-glow" style={{ animationDelay: "1s" }}>
                  <Flame className="w-8 h-8 text-accent-foreground" />
                </div>
                <div className="text-center mt-2 text-xs font-medium text-foreground">City Gas</div>
              </div>

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                {/* Animated connection lines */}
                <circle cx="200" cy="200" r="140" fill="none" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="10 5" className="animate-spin" style={{ animationDuration: "30s" }} />
                <circle cx="200" cy="200" r="100" fill="none" stroke="hsl(var(--muted))" strokeWidth="1" strokeDasharray="5 5" className="animate-spin" style={{ animationDuration: "20s", animationDirection: "reverse" }} />
              </svg>
            </div>
          </div>
        </div>

        {/* Success Stories Bar */}
        <div className="mt-16 pt-8 border-t border-border animate-fade-in" style={{ animationDelay: "0.5s" }}>
          <div className="text-center mb-6">
            <span className="text-sm text-muted-foreground">Inspired by platforms that transformed industries</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {platformLogos.map((platform, index) => (
              <div key={platform.name} className="text-center opacity-60 hover:opacity-100 transition-opacity">
                <div className="text-lg font-bold text-foreground">{platform.name}</div>
                <div className="text-xs text-muted-foreground">{platform.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
