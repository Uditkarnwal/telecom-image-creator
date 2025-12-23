import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Network, 
  Workflow, 
  MapPin, 
  Cable, 
  Eye, 
  Database, 
  Award, 
  Monitor,
  Calendar,
  Video
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const TTEGPlatformPage = () => {
  const platformFeatures = [
    {
      icon: Network,
      title: "T-TEG Overview",
      description: "Transforms lifecycle management for telecommunications, electricity, and gas utility assets with a fully digitized platform."
    },
    {
      icon: Workflow,
      title: "End-to-End Digitization",
      description: "Covers design, planning, vendor selection, IoT-enabled workflows, and operational execution throughout the asset's design life."
    },
    {
      icon: MapPin,
      title: "Real-Time Data Capture",
      description: "For Horizontal Direction Drilling (HDD), Open Trench (OT) and Aerial deployments: Utilizes web and mobile interfaces to ensure accountability, traceability, and streamlined Plan-Do-Check-Approve cycles."
    },
    {
      icon: Cable,
      title: "Optical Fiber Focus",
      description: "Captures precise X-Y-Z geospatial coordinates, configuration details, and operational status for optical fiber cable management."
    },
    {
      icon: Eye,
      title: "Real-Time Visibility",
      description: "Provides authorized stakeholders with a comprehensive, real-time view of asset location and configurations."
    },
    {
      icon: Database,
      title: "Data Foundation",
      description: "Supports KPI, SLA, and TAT-driven network operations as a critical component of a data lake architecture."
    },
    {
      icon: Award,
      title: "Operational Excellence",
      description: "Enables proactive customer experience management and minimizes MTTR for enhanced network operations."
    },
    {
      icon: Monitor,
      title: "NOC Integration",
      description: "Empowers state-of-the-art Network Operations Centers (NOCs) to drive business outcomes through actionable insights."
    }
  ];

  const events = [
    { name: "IMC 2024", type: "Conference" },
    { name: "Bharat Telecom 2025", type: "Summit" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-gradient-hero">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              T-TEG <span className="text-primary">Platform</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              A fully digitized platform transforming lifecycle management for telecommunications, 
              electricity, and gas utility assets with end-to-end visibility and control.
            </p>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Platform <span className="text-primary">Capabilities</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive features designed to revolutionize TEG infrastructure management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {platformFeatures.map((feature, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-elevated transition-all duration-300 border-border/50 hover:border-primary/30"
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

      {/* Events Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Events & <span className="text-primary">Showcases</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join us at industry events to see the T-TEG platform in action
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {events.map((event, index) => (
              <Card key={index} className="text-center hover:shadow-card transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{event.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <span className="text-sm text-muted-foreground">{event.type}</span>
                </CardContent>
              </Card>
            ))}
            <Card className="text-center hover:shadow-card transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <Video className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Videos</CardTitle>
              </CardHeader>
              <CardContent>
                <span className="text-sm text-muted-foreground">Platform Demos</span>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TTEGPlatformPage;
