import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Shield, 
  Target, 
  AlertTriangle, 
  FileCheck, 
  Cog, 
  LayoutList, 
  Package,
  Wrench,
  Brain,
  Users,
  MapPin,
  Cpu,
  Cloud
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ttegHero from "@/assets/tteg-hero.jpg";
import nocOperations from "@/assets/noc-operations.jpg";
import geotronDevice from "@/assets/geotron-device.jpg";

const TTEGDetailsPage = () => {
  const coreFeatures = [
    {
      icon: Shield,
      title: "T-TEG Core Philosophy",
      description: "Leverages a proven paradigm of rigorous quality control and precise data capture at the departmental level, maintained through dynamic, controlled workflows to ensure real-time accuracy and system reliability."
    },
    {
      icon: Target,
      title: "Confidence Preservation",
      description: "Recognizes that even minor lapses in system confidence can undermine substantial investments, as field teams may disengage, citing distrust, thereby jeopardizing operational efficacy."
    },
    {
      icon: AlertTriangle,
      title: "High-Stakes Utility Operations",
      description: "Addresses multi-billion-dollar utility business cases where field contractor deployments are pivotal, with errors in this phase proving costly and often undetectable for buried assets."
    },
    {
      icon: FileCheck,
      title: "As-Built Accuracy",
      description: "Ensures precise as-built documentation to validate contractor invoicing and align with strategic business objectives, eliminating discrepancies in asset records."
    },
    {
      icon: Cog,
      title: "Automation and Objectivity",
      description: "Prioritizes manual-intervention-free asset data capture through paperless workflows, streamlining the asset lifecycle and removing subjective decision-making to enhance operational integrity."
    },
    {
      icon: LayoutList,
      title: "Comprehensive Lifecycle Management",
      description: "Captures the entire asset lifecycle from planning to decommissioning, ensuring complete visibility and control at every stage."
    }
  ];

  const advancedFeatures = [
    {
      icon: Package,
      title: "Advanced Asset Inventory Management",
      description: "Manages the asset inventory from planned bill of quantities to on-ground material reconciliation during project handover, encompassing physical attributes, network functionality, and performance metrics for both active (via EMS) and passive (via mobile-driven workflows) assets."
    },
    {
      icon: Wrench,
      title: "Proactive Maintenance and Issue Resolution",
      description: "Facilitates preventive maintenance, multimedia evidence capture, trouble ticket management with tailored checklists, and work order execution, ensuring alignment with operational objectives."
    },
    {
      icon: Brain,
      title: "AI/ML-Driven NOC Operations",
      description: "Empowers a state-of-the-art Network Operations Center (NOC) with AI/ML engines operating on a controlled data lake, automating daily transactions for trouble tickets and work orders to optimize efficiency and responsiveness."
    },
    {
      icon: Users,
      title: "Current Platform Capabilities",
      description: "Supports a contractor cockpit for seamless hiring of freelance resources via an integrated marketplace, workforce management, and task assignment through a sophisticated task engine, with real-time geographical views of work locations, workforce allocation, and project progress in table and map formats."
    },
    {
      icon: MapPin,
      title: "Precision Geo-Referencing",
      description: "Generates automated distance-versus-depth charts with geo-reference accuracy of less than 20 cm, enhancing spatial data reliability for buried and surface assets."
    },
    {
      icon: Cpu,
      title: "GEOTRON IoT Integration and Depthking",
      description: "Incorporates GEOTRON, an advanced IoT device developed by Transteg, delivering sub-20 cm accuracy, seamlessly integrated with T-TEG's mobile and web applications to map critical asset data (e.g., duct depth, manhole images, optical fiber joints, splitters, termination panels, equipment, racks, and power supplies) and support pre-designed survey and deployment forms."
    },
    {
      icon: Cloud,
      title: "Cloud-Based Data Accessibility",
      description: "Hosts captured data on the T-TEG cloud, enabling tailored, context-specific delivery to field teams, such as prior survey reports or geo-coordinates of potential fault locations, to enhance operational efficiency and decision-making."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section with Image */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0">
          <img 
            src={ttegHero} 
            alt="T-TEG Infrastructure Deployment" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              T-TEG <span className="text-primary">Details</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Deep dive into the comprehensive features and capabilities of the T-TEG platform 
              that revolutionizes utility infrastructure management.
            </p>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Core <span className="text-primary">Philosophy & Features</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Foundational principles that drive the T-TEG platform excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreFeatures.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-elevated transition-all duration-300 border-border/50 hover:border-primary/30 bg-card"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* NOC Operations Section with Image */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                AI/ML-Powered <span className="text-primary">NOC Operations</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our state-of-the-art Network Operations Center leverages artificial intelligence 
                and machine learning to provide real-time monitoring, predictive analytics, and 
                automated issue resolution for utility infrastructure.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-muted-foreground">Real-time asset monitoring and alerts</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-muted-foreground">Automated trouble ticket management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-muted-foreground">Predictive maintenance scheduling</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-muted-foreground">Data lake architecture for analytics</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src={nocOperations} 
                alt="NOC Operations Center" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/5 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* GEOTRON Section with Image */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <img 
                src={geotronDevice} 
                alt="GEOTRON IoT Device" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/5 rounded-2xl -z-10"></div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                GEOTRON <span className="text-primary">IoT Integration</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                GEOTRON is an advanced IoT device developed by Transteg, delivering sub-20 cm 
                geo-reference accuracy for precise asset mapping and depth profiling.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-xl border border-border/50">
                  <div className="text-2xl font-bold text-primary mb-1">&lt;20 cm</div>
                  <div className="text-sm text-muted-foreground">Geo-Reference Accuracy</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border/50">
                  <div className="text-2xl font-bold text-primary mb-1">X-Y-Z</div>
                  <div className="text-sm text-muted-foreground">Coordinate Capture</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border/50">
                  <div className="text-2xl font-bold text-primary mb-1">Real-Time</div>
                  <div className="text-sm text-muted-foreground">Data Sync</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border/50">
                  <div className="text-2xl font-bold text-primary mb-1">Mobile</div>
                  <div className="text-sm text-muted-foreground">Integration</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Advanced <span className="text-primary">Capabilities</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge features for comprehensive utility infrastructure management
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {advancedFeatures.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-elevated transition-all duration-300 border-border/50 hover:border-primary/30"
              >
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-2">{feature.title}</CardTitle>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TTEGDetailsPage;
