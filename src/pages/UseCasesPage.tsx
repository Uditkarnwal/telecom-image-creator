import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Briefcase, 
  Target, 
  TrendingUp, 
  Users,
  CheckCircle,
  Clock,
  Shield,
  Zap,
  Globe,
  IndianRupee,
  Building,
  Wifi,
  HardDrive,
  MapPin,
  FileCheck,
  Wrench
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import usecaseHero from "@/assets/usecase-hero.jpg";
import usecaseTelco from "@/assets/usecase-telco.jpg";
import usecaseIsp from "@/assets/usecase-isp.jpg";

const UseCasesPage = () => {
  const deploymentBenefits = [
    {
      icon: Clock,
      title: "Timely Completion",
      description: "Structured execution with clear milestones and oversight by PIAs and IEs ensures adherence to 2025 deadline for connecting 640,000 villages."
    },
    {
      icon: Users,
      title: "Improved Coordination",
      description: "Unified framework for BSNL, PIAs, IEs, and subcontractors minimizes coordination issues, ensuring seamless deployment across diverse terrains."
    },
    {
      icon: Shield,
      title: "High-Quality Infrastructure",
      description: "Rigorous PDCA cycles and geospatial documentation (six-digit accuracy) ensure reliable infrastructure, reducing maintenance costs."
    },
    {
      icon: Target,
      title: "Stakeholder Accountability",
      description: "Defined roles for BSNL, private players, and BharatNet Udyamis enhance accountability, reducing errors in network deployment."
    }
  ];

  const revenueBenefits = [
    {
      icon: TrendingUp,
      title: "Increased Bandwidth Utilization",
      description: "Structured execution ensures robust network, enabling BSNL to lease bandwidth to operators, ISPs, with estimated ₹1,000 crore annual revenues."
    },
    {
      icon: Wifi,
      title: "Last-Mile Revenue Growth",
      description: "Udyami model with 50:50 revenue-sharing drives FTTH connections (1.28 million achieved by May 2025), boosting subscription-based revenue."
    },
    {
      icon: Shield,
      title: "Service Reliability",
      description: "Strong SLAs with uptime guarantees and penalties ensure consistent network performance, fostering trust and increasing revenue streams."
    },
    {
      icon: Globe,
      title: "Digital Service Expansion",
      description: "Reliable connectivity enables e-governance, e-health, and e-education services, attracting content providers and increasing indirect revenue."
    },
    {
      icon: IndianRupee,
      title: "Cost Efficiency",
      description: "Reduced maintenance costs through proactive operations and automated monitoring lower opex, improving net revenue despite ₹39,825 crore disbursed."
    }
  ];

  const socioEconomicImpacts = [
    {
      icon: Globe,
      title: "Digital Inclusion",
      description: "Connecting 640,000 villages empowers rural communities, driving economic growth and increasing demand for digital services."
    },
    {
      icon: Users,
      title: "Employment Opportunities",
      description: "Udyami model and maintenance contracts create jobs with incentives of ₹8,900-₹12,900 per FTTH connection, enhancing local economies."
    },
    {
      icon: Building,
      title: "Competitive Positioning",
      description: "Reliable BharatNet network positions BSNL as a key player in rural broadband, countering private operators like Jio and Airtel."
    }
  ];

  const ispFeatures = [
    {
      icon: HardDrive,
      title: "600 km OFC Network",
      description: "ISP with about 600 km OFC in Delhi with running broadband customers"
    },
    {
      icon: Globe,
      title: "Live Network Asset Data",
      description: "Use of T-TEG for hosting live network asset data with real-time synchronization"
    },
    {
      icon: MapPin,
      title: "100 km HDD Deployment",
      description: "New HDD deployment utilizing Geotron integrated to T-TEG web and mobile application"
    },
    {
      icon: FileCheck,
      title: "BoQ Verification",
      description: "T-TEG to verify deployment BoQ, material and progress tracking"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section - VIP Professional Style */}
      <section className="relative pt-32 pb-24">
        <div className="absolute inset-0">
          <img 
            src={usecaseHero} 
            alt="Use Cases" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-10">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/20 to-secondary/20 text-primary px-6 py-3 rounded-full text-sm font-semibold mb-8 border border-primary/30">
              <Briefcase className="w-5 h-5" />
              Enterprise Solutions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Cases</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-10">
              Discover how T-TEG platform is transforming infrastructure deployment for 
              large telcos, ISPs, and field contractors with measurable business outcomes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="lg" className="px-8">
                Explore Solutions
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Current Engagement Banner */}
      <section className="py-6 bg-gradient-to-r from-primary via-primary/90 to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-medium">
            T-TEG is currently engaging with BSNL and appointed Project Implementation Agencies 
            for usage of the platform under suitable models
          </p>
        </div>
      </section>

      {/* Large Telco OFC - BharatNet Case */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Building className="w-4 h-4" />
                Large Telco OFC
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                BharatNet in <span className="text-primary">Sales Phase</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                The BharatNet project aims to provide broadband connectivity to 250,000 Gram Panchayats 
                and 625,000 villages. T-TEG platform plays a pivotal role in addressing implementation gaps, 
                ensuring operational efficiency, and supporting revenue generation.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-xl border border-border text-center">
                  <div className="text-3xl font-bold text-primary">3 Years</div>
                  <div className="text-sm text-muted-foreground">Deployment Phase</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border text-center">
                  <div className="text-3xl font-bold text-secondary">7 Years</div>
                  <div className="text-sm text-muted-foreground">Operational Phase</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={usecaseTelco} 
                alt="Large Telco OFC" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl -z-10"></div>
            </div>
          </div>

          {/* Deployment Benefits */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
              Enhanced Project Success in <span className="text-primary">Deployment Phase</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {deploymentBenefits.map((benefit, index) => (
                <Card key={index} className="group hover:shadow-elevated transition-all duration-300 border-border/50 hover:border-primary/30 bg-gradient-to-b from-card to-card/80">
                  <CardHeader>
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                      <benefit.icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Revenue Benefits */}
          <div className="mb-16 bg-gradient-to-br from-muted/30 to-muted/10 p-8 md:p-12 rounded-3xl">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
              Revenue Realization in <span className="text-primary">Operational Phase</span>
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {revenueBenefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-5 bg-card rounded-xl border border-border shadow-soft">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">{benefit.title}</h4>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Socio-Economic Impact */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
              Long-Term <span className="text-primary">Socio-Economic Impact</span>
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {socioEconomicImpacts.map((impact, index) => (
                <Card key={index} className="text-center group hover:shadow-elevated transition-all border-border/50 hover:border-primary/30">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <impact.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{impact.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {impact.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ISP Digitisation Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img 
                src={usecaseIsp} 
                alt="ISP Digitisation" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-2xl -z-10"></div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Wifi className="w-4 h-4" />
                ISP Digitisation
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                ISP Digitisation on <span className="text-primary">T-TEG</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Empowering Internet Service Providers with comprehensive digital transformation 
                through the T-TEG platform for network asset management and deployment tracking.
              </p>
              
              <div className="space-y-4">
                {ispFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Field Contractors Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Wrench className="w-4 h-4" />
              Field Contractors
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Empowering <span className="text-primary">Field Contractors</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              T-TEG platform is currently under testing with several large contractors, 
              providing them with tools for efficient project management, real-time tracking, 
              and seamless coordination with stakeholders.
            </p>
            <div className="bg-gradient-to-br from-muted/30 to-muted/10 p-8 rounded-2xl border border-border">
              <div className="flex items-center justify-center gap-3 mb-4">
                <CheckCircle className="w-8 h-8 text-primary" />
                <span className="text-xl font-semibold text-foreground">Active Testing Phase</span>
              </div>
              <p className="text-muted-foreground">
                Multiple large contractors are currently evaluating and testing the T-TEG platform 
                for their infrastructure deployment projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Conclusion CTA */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary/90 to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Driving Digital Inclusion & Economic Growth
          </h2>
          <p className="text-lg opacity-90 max-w-4xl mx-auto mb-10">
            Structured execution ensures timely, high-quality deployment and reliable operations, 
            enabling BSNL to achieve BharatNet's connectivity goals and generate sustainable revenue. 
            T-TEG's platform addresses critical gaps in coordination, automation, and data accuracy, 
            positioning BSNL for success in Phase III and beyond.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="secondary" size="lg" className="px-8">
              Partner with Us
            </Button>
            <Button variant="outline" size="lg" className="px-8 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Download Case Study
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default UseCasesPage;
