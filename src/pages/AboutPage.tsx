import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Users, 
  Cpu, 
  Network, 
  Clock, 
  FileWarning, 
  Shield, 
  MapPin, 
  AlertTriangle, 
  TrendingDown,
  Building2,
  Zap,
  Target,
  Award,
  Briefcase
} from "lucide-react";
import ceoImage from "@/assets/ceo-anuj-kumar.png";

const AboutPage = () => {
  const leadershipHighlights = [
    "Bharat Electronics",
    "Indian Railways", 
    "Hughes Telecom",
    "Reliance Infocomm",
    "Nokia"
  ];

  const keyChallenges = [
    {
      icon: MapPin,
      title: "Crowded Right-of-Way",
      description: "Urban areas often have overlapping infrastructure, leading to conflicts during deployment or maintenance and increasing the risk of delays and errors."
    },
    {
      icon: FileWarning,
      title: "Meticulous Documentation Needs",
      description: "Accurate records of asset locations, specifications, and maintenance history are critical but difficult to maintain across vast geographies. Instant updates are essential and cannot be reliably achieved through manual documentation."
    },
    {
      icon: Shield,
      title: "Lifecycle Accountability",
      description: "Ensuring long-term asset integrity requires continuous monitoring, made complex by diverse teams and evolving technologies."
    }
  ];

  const operationalImpacts = [
    {
      icon: Clock,
      title: "Prolonged MTTR",
      description: "Outages lead to abnormally long mean time to repair (MTTR) due to difficulties in locating and accessing underground assets, disrupting service delivery."
    },
    {
      icon: AlertTriangle,
      title: "Accidental Damage",
      description: "Maintenance or new deployments often damage existing assets (e.g., fiber cuts during excavation), leading to costly repairs and downtime."
    },
    {
      icon: MapPin,
      title: "Loss of Asset Location",
      description: "In severe cases, poor documentation results in lost asset locations, rendering infrastructure unusable and requiring expensive rediscovery efforts."
    }
  ];

  const businessConsequences = [
    {
      icon: Building2,
      title: "Brand and Image Damage",
      description: "Service disruptions erode customer trust, damaging the reputation of utility companies in competitive markets."
    },
    {
      icon: TrendingDown,
      title: "Revenue Loss",
      description: "Prolonged outages and delays reduce service uptime, directly impacting revenue streams and customer retention."
    },
    {
      icon: Target,
      title: "Competitive Disadvantage",
      description: "Inefficient operations weaken market positioning, allowing competitors with better-managed infrastructure to gain market share."
    },
    {
      icon: TrendingDown,
      title: "Shareholder Wealth Erosion",
      description: "For private entities, operational inefficiencies and outages depress stock value and investor confidence."
    },
    {
      icon: Zap,
      title: "Public Sector Losses",
      description: "In government-run utilities, mismanaged TEG deployments waste public funds, delay service delivery, and hinder economic growth."
    }
  ];

  return (
    <>
      <Helmet>
        <title>About Us | TRANSTEG LIFECYCLE PVT. LTD</title>
        <meta 
          name="description" 
          content="Learn about TRANSTEG's leadership expertise, the T-TEG platform, and how we're solving TEG utility infrastructure challenges." 
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-32">
          {/* Hero Section */}
          <section className="py-16 bg-gradient-hero">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
                  <Users className="w-4 h-4" />
                  About TRANSTEG
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
                  Transforming <span className="text-primary">TEG Infrastructure</span> Through Innovation
                </h1>
                <p className="text-lg text-muted-foreground animate-fade-in" style={{ animationDelay: "0.2s" }}>
                  Born from decades of telecommunications expertise, we're building India's first 
                  aggregation platform for Telecom, Electricity, and City Gas infrastructure.
                </p>
              </div>
            </div>
          </section>

          {/* Leadership Expertise */}
          <section className="py-20 bg-card">
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium">
                    <Briefcase className="w-4 h-4" />
                    Leadership Expertise
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                    Decades of Telecom Excellence
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    <span className="font-semibold text-foreground">Anuj Kumar, CEO</span>, and his team bring decades of experience 
                    in public telecommunications, spanning terrestrial microwave, 2G, 3G, 4G, 5G, and beyond.
                  </p>
                  <p className="text-muted-foreground">
                    Their expertise has transformed customer experiences while optimizing network evolution through 
                    innovative centralization models, overcoming challenges of geographically dispersed networks 
                    and diverse skill sets.
                  </p>
                  
                  {/* Leadership Companies */}
                  <div className="pt-4">
                    <p className="text-sm text-muted-foreground mb-4">Leadership roles at:</p>
                    <div className="flex flex-wrap gap-3">
                      {leadershipHighlights.map((company) => (
                        <span 
                          key={company}
                          className="px-4 py-2 bg-background rounded-lg border border-border text-sm font-medium text-foreground"
                        >
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CEO Image Section */}
                <div className="flex flex-col items-center gap-6">
                  <div className="relative">
                    <div className="w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-elevated border-4 border-primary/20">
                      <img 
                        src={ceoImage} 
                        alt="Anuj Kumar - CEO, TRANSTEG" 
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground px-6 py-3 rounded-xl shadow-card">
                      <div className="text-lg font-bold">Anuj Kumar</div>
                      <div className="text-sm opacity-90">CEO & Founder</div>
                    </div>
                  </div>
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-sm">
                    <div className="text-center p-4 bg-background rounded-xl border border-border">
                      <div className="text-3xl font-bold text-primary">25+</div>
                      <div className="text-xs text-muted-foreground mt-1">Years Experience</div>
                    </div>
                    <div className="text-center p-4 bg-background rounded-xl border border-border">
                      <div className="text-3xl font-bold text-secondary">5G+</div>
                      <div className="text-xs text-muted-foreground mt-1">Tech Expertise</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Technological Evolution */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                    <Cpu className="w-4 h-4" />
                    Technological Evolution
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    25 Years of Digital Transformation
                  </h2>
                </div>

                <div className="bg-card p-8 md:p-12 rounded-2xl border border-border shadow-soft">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-4">
                      <p className="text-muted-foreground">
                        Over the past 25 years, software and IT advancements, coupled with smartphone and IoT 
                        proliferation, have reshaped infrastructure management.
                      </p>
                      <p className="text-muted-foreground">
                        Traditional computer terminals for data entry in large systems have given way to smartphones, 
                        creating a <span className="text-foreground font-semibold">robust ecosystem for real-time control</span> of 
                        complex operations, enabling seamless integration and scalability.
                      </p>
                    </div>
                    <div className="flex justify-center">
                      <div className="relative">
                        <div className="w-48 h-48 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                          <div className="w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-elevated">
                            <Cpu className="w-16 h-16 text-primary-foreground" />
                          </div>
                        </div>
                        <div className="absolute -top-4 -right-4 w-12 h-12 bg-accent rounded-lg flex items-center justify-center shadow-card animate-pulse-glow">
                          <span className="text-accent-foreground font-bold text-xs">IoT</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* T-TEG Platform */}
          <section className="py-20 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Network className="w-4 h-4" />
                  T-TEG Platform
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Revolutionizing Field Asset Deployments
                </h2>
                <p className="text-lg opacity-90 mb-8">
                  Born from deep telecommunications expertise, the T-TEG platform revolutionizes field asset 
                  deployments such as optical fiber, electrical lines, and gas pipelines.
                </p>
                <div className="bg-primary-foreground/10 p-8 rounded-2xl backdrop-blur-sm">
                  <p className="text-lg">
                    It integrates <span className="font-semibold">field-level entrepreneurs (FLEs)</span> and vendors, 
                    ensuring efficient, verified, and transparent execution of infrastructure projects while leveraging 
                    cutting-edge technology to bridge demand and supply.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-12">
                  <div className="bg-primary-foreground/10 p-6 rounded-xl">
                    <Award className="w-10 h-10 mb-4 mx-auto" />
                    <h3 className="font-semibold mb-2">Verified Execution</h3>
                    <p className="text-sm opacity-80">Ensuring quality through verified vendors and FLEs</p>
                  </div>
                  <div className="bg-primary-foreground/10 p-6 rounded-xl">
                    <Network className="w-10 h-10 mb-4 mx-auto" />
                    <h3 className="font-semibold mb-2">Transparent Process</h3>
                    <p className="text-sm opacity-80">Complete visibility across the project lifecycle</p>
                  </div>
                  <div className="bg-primary-foreground/10 p-6 rounded-xl">
                    <Zap className="w-10 h-10 mb-4 mx-auto" />
                    <h3 className="font-semibold mb-2">Efficient Delivery</h3>
                    <p className="text-sm opacity-80">Technology-driven optimization for faster results</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* TEG Utility Challenges */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <AlertTriangle className="w-4 h-4" />
                  The TEG Utility Challenges
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Understanding the Problem We Solve
                </h2>
              </div>

              {/* Asset Lifecycle & Service Delivery */}
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                <div className="bg-card p-8 rounded-2xl border border-border shadow-soft">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Clock className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Utility Asset Lifecycle</h3>
                  <p className="text-muted-foreground">
                    The typical lifecycle for utility assets exceeds <span className="text-foreground font-semibold">20–25 years</span>. 
                    These assets must operate <span className="text-foreground font-semibold">24×7×365</span> to generate revenue 
                    and sustain a viable business case. This requires extensive effort to maintain tightly controlled operations.
                  </p>
                </div>

                <div className="bg-card p-8 rounded-2xl border border-border shadow-soft">
                  <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                    <Network className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Service Delivery Chain</h3>
                  <p className="text-muted-foreground">
                    Delivering utility services typically requires a <span className="text-foreground font-semibold">complete end-to-end chain</span>—from 
                    source to destination—to meet instant service demand reliably.
                  </p>
                </div>
              </div>

              {/* Underground Asset Complexities */}
              <div className="bg-gradient-to-br from-muted/50 to-muted/30 p-8 md:p-12 rounded-2xl mb-16">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-foreground mb-4">Underground Asset Complexities</h3>
                  <p className="text-muted-foreground max-w-3xl mx-auto">
                    Telecom, electricity, and city gas (TEG) deployments involve underground assets such as optical fiber cables, 
                    electrical lines, and gas pipelines that are <span className="text-foreground font-semibold">inherently invisible</span>. 
                    This lack of visibility creates significant challenges.
                  </p>
                </div>

                {/* Key Challenges */}
                <h4 className="text-lg font-semibold text-foreground mb-6 text-center">Key Challenges</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  {keyChallenges.map((challenge) => (
                    <div key={challenge.title} className="bg-background p-6 rounded-xl shadow-soft">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <challenge.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h5 className="font-semibold text-foreground mb-2">{challenge.title}</h5>
                      <p className="text-sm text-muted-foreground">{challenge.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operational Impacts */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Operational Impacts</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {operationalImpacts.map((impact) => (
                    <div key={impact.title} className="bg-card p-6 rounded-xl border border-border shadow-soft hover:shadow-card transition-shadow">
                      <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4">
                        <impact.icon className="w-6 h-6 text-destructive" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">{impact.title}</h4>
                      <p className="text-sm text-muted-foreground">{impact.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business Consequences */}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Business Consequences</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {businessConsequences.map((consequence, index) => (
                    <div 
                      key={consequence.title} 
                      className="bg-card p-6 rounded-xl border border-border shadow-soft animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                        <consequence.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">{consequence.title}</h4>
                      <p className="text-sm text-muted-foreground">{consequence.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Transform Your TEG Operations?
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join the platform that's revolutionizing how utility infrastructure is deployed and managed across India.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="/contact" 
                  className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  Get Started
                </a>
                <a 
                  href="/#services" 
                  className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:bg-primary-foreground/20 transition-colors"
                >
                  Explore Services
                </a>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutPage;
