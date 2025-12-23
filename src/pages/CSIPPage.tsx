import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Share2, 
  Database, 
  Cpu, 
  Smartphone,
  MapPin,
  LayoutList,
  Package,
  Wrench,
  Eye,
  Cloud,
  Brain,
  CheckCircle,
  Bell,
  Ticket
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import csipHero from "@/assets/csip-hero.jpg";
import csipIotDevices from "@/assets/csip-iot-devices.jpg";
import csipMobileApp from "@/assets/csip-mobile-app.jpg";

const CSIPPage = () => {
  const dataLakeFeatures = [
    {
      title: "GEOTRON",
      description: "<20 cm accurate GPS for precise asset location tracking"
    },
    {
      title: "Depthking",
      description: "Depth profile generator for underground asset mapping"
    },
    {
      title: "Future Integration",
      description: "Cable fault locator / GPR / OTDR / Splicing machine readings"
    }
  ];

  const groundDataFeatures = [
    {
      icon: LayoutList,
      title: "Customized Surveys",
      description: "Surveys customized to data collection at various stages of deployment"
    },
    {
      icon: Package,
      title: "Asset Capture",
      description: "Comprehensive asset capture in deployment with real-time synchronization"
    }
  ];

  const coordinationFeatures = [
    {
      icon: Bell,
      title: "Alerts & Reports",
      description: "Real-time alerts and comprehensive reporting for stakeholders"
    },
    {
      icon: Ticket,
      title: "Trouble Ticket Routing",
      description: "Intelligent routing of trouble tickets to appropriate teams"
    }
  ];

  const platformCapabilities = [
    {
      icon: LayoutList,
      title: "Lifecycle Management",
      description: "Covers design to operations, ensuring complete traceability throughout the asset lifecycle."
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Tracks assets from bill of quantities to reconciliation, capturing physical and functional data."
    },
    {
      icon: Wrench,
      title: "Maintenance and Resolution",
      description: "Supports preventive maintenance, trouble tickets, and work orders to minimize MTTR."
    },
    {
      icon: Eye,
      title: "Real-Time Visibility",
      description: "Provides geographical progress views and automated depth charts with <20 cm accuracy."
    },
    {
      icon: Cpu,
      title: "GEOTRON and Depthking",
      description: "Integrates IoT for precise asset data (duct depth, equipment images) and survey forms."
    },
    {
      icon: Cloud,
      title: "Cloud Access",
      description: "Delivers context-specific data (fault coordinates) to field teams in real-time."
    },
    {
      icon: Brain,
      title: "AI-Driven NOCs",
      description: "Automates transactions for operational excellence with intelligent decision support."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0">
          <img 
            src={csipHero} 
            alt="C-SIP Platform" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Share2 className="w-4 h-4" />
              BharatNet Phase 3
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              C-SIP: <span className="text-primary">Creation of Shared Infrastructure Platform</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Our comprehensive offering for BharatNet 3 - enabling scalable, reliable 
              infrastructure through integrated IoT, AI-driven operations, and real-time visibility.
            </p>
            <Button variant="hero" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Building Data Lake Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Database className="w-4 h-4" />
                Building the Data Lake
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Evolved NOC with <span className="text-primary">Integrated IoT Devices</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Intervention-free data capture through advanced IoT devices that seamlessly 
                integrate with the network operations center for real-time monitoring and analytics.
              </p>
              
              <div className="space-y-4">
                {dataLakeFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-background rounded-xl border border-border">
                    <CheckCircle className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-primary/10 rounded-xl">
                <h4 className="font-semibold text-foreground mb-2">PIA - IE - BSNL Interaction</h4>
                <p className="text-sm text-muted-foreground">
                  Mobile App-based task assignment and closures for seamless coordination 
                  between Project Implementation Agencies, Independent Engineers, and BSNL teams.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={csipIotDevices} 
                alt="IoT Devices for Infrastructure" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Ground Data Collection & Coordination */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img 
                src={csipMobileApp} 
                alt="Mobile App for Field Operations" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/10 rounded-2xl -z-10"></div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Smartphone className="w-4 h-4" />
                Ground-Up Data Collection
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Collect Data from <span className="text-primary">the Ground Up</span>
              </h2>
              
              <div className="space-y-4 mb-8">
                {groundDataFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-card rounded-xl border border-border">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-primary" />
                  PIA - IE - BSNL Coordination
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {coordinationFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <feature.icon className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <h5 className="font-medium text-foreground text-sm">{feature.title}</h5>
                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Platform <span className="text-primary">Capabilities</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive suite of features designed to support BharatNet's infrastructure goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformCapabilities.map((capability, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-elevated transition-all duration-300 border-border/50 hover:border-primary/30"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <capability.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{capability.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {capability.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* T-TEG Commitment */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            T-TEG: Scalable & Reliable Infrastructure for BharatNet
          </h2>
          <p className="text-lg opacity-90 max-w-3xl mx-auto mb-8">
            T-TEG ensures scalable, reliable infrastructure for BharatNet's goals through 
            cutting-edge technology, proven methodologies, and deep domain expertise in 
            telecommunications infrastructure management.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-primary-foreground/10 px-8 py-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold mb-1">&lt;20 cm</div>
              <div className="text-sm opacity-80">GPS Accuracy</div>
            </div>
            <div className="bg-primary-foreground/10 px-8 py-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold mb-1">Real-Time</div>
              <div className="text-sm opacity-80">Data Sync</div>
            </div>
            <div className="bg-primary-foreground/10 px-8 py-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold mb-1">AI-Driven</div>
              <div className="text-sm opacity-80">Operations</div>
            </div>
            <div className="bg-primary-foreground/10 px-8 py-4 rounded-xl backdrop-blur-sm">
              <div className="text-3xl font-bold mb-1">640K+</div>
              <div className="text-sm opacity-80">Villages Target</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-secondary to-secondary/80 text-secondary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Partner with Us for BharatNet Phase 3
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Leverage our C-SIP platform to achieve your infrastructure deployment goals 
            with efficiency, transparency, and precision.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="default" size="lg" className="bg-background text-foreground hover:bg-background/90">
              Request Demo
            </Button>
            <Button variant="outline" size="lg" className="border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CSIPPage;
