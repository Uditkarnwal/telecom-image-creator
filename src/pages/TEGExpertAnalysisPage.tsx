import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Search, 
  BarChart3, 
  Shield, 
  FileCheck,
  AlertTriangle,
  CheckCircle,
  Zap,
  Target,
  TrendingUp,
  Users,
  Clock,
  MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import tegAnalysisHero from "@/assets/teg-analysis-hero.jpg";
import tegInspection from "@/assets/teg-inspection.jpg";
import tegAnalytics from "@/assets/teg-analytics.jpg";

const TEGExpertAnalysisPage = () => {
  const analysisServices = [
    {
      icon: Search,
      title: "Infrastructure Assessment",
      description: "Comprehensive evaluation of existing TEG infrastructure including fiber networks, electrical grids, and gas pipelines to identify gaps and optimization opportunities."
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Data-driven analysis of network performance, uptime metrics, and service quality indicators to benchmark against industry standards."
    },
    {
      icon: Shield,
      title: "Risk Assessment",
      description: "Identification and quantification of operational, safety, and compliance risks in TEG deployments with mitigation strategies."
    },
    {
      icon: FileCheck,
      title: "Compliance Audit",
      description: "Thorough review of regulatory compliance including safety standards, environmental regulations, and industry certifications."
    },
    {
      icon: MapPin,
      title: "Asset Mapping & Documentation",
      description: "Precision geo-referencing and as-built documentation of underground and surface assets with X-Y-Z coordinate capture."
    },
    {
      icon: TrendingUp,
      title: "Capacity Planning",
      description: "Strategic analysis for network expansion, load forecasting, and infrastructure scaling to meet future demand."
    }
  ];

  const analysisProcess = [
    {
      step: "01",
      title: "Discovery & Scoping",
      description: "Understanding your infrastructure landscape, business objectives, and specific analysis requirements."
    },
    {
      step: "02",
      title: "Data Collection",
      description: "Field surveys, document review, and IoT-based data capture using precision equipment like GEOTRON."
    },
    {
      step: "03",
      title: "Analysis & Modeling",
      description: "AI/ML-powered analysis, GIS mapping, and network modeling to derive actionable insights."
    },
    {
      step: "04",
      title: "Recommendations",
      description: "Detailed report with prioritized recommendations, risk mitigation strategies, and implementation roadmap."
    }
  ];

  const keyBenefits = [
    { icon: Clock, title: "Reduced MTTR", value: "40%", description: "Faster fault identification" },
    { icon: Shield, title: "Risk Reduction", value: "60%", description: "Preventive issue detection" },
    { icon: Zap, title: "Efficiency Gain", value: "35%", description: "Operational optimization" },
    { icon: Target, title: "Cost Savings", value: "25%", description: "Maintenance cost reduction" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0">
          <img 
            src={tegAnalysisHero} 
            alt="TEG Expert Analysis" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Search className="w-4 h-4" />
              Expert Analysis Services
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              TEG <span className="text-primary">Expert Analysis</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Comprehensive analysis and assessment services for Telecom, Electricity, and Gas 
              infrastructure to optimize performance, reduce risks, and ensure compliance.
            </p>
            <Button variant="hero" size="lg">
              Request Analysis
            </Button>
          </div>
        </div>
      </section>

      {/* Key Benefits Stats */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            {keyBenefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-primary-foreground/10 rounded-xl backdrop-blur-sm">
                <benefit.icon className="w-10 h-10 mx-auto mb-3" />
                <div className="text-4xl font-bold mb-1">{benefit.value}</div>
                <div className="font-semibold mb-1">{benefit.title}</div>
                <div className="text-sm opacity-80">{benefit.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analysis Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Analysis Services</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive suite of expert analysis services tailored for TEG infrastructure
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analysisServices.map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-elevated transition-all duration-300 border-border/50 hover:border-primary/30"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Field Inspection Section */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src={tegInspection} 
                alt="TEG Infrastructure Inspection" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/10 rounded-2xl -z-10"></div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Search className="w-4 h-4" />
                Field Inspection
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                On-Ground <span className="text-primary">Expert Assessment</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our team of certified engineers conducts thorough field inspections of your 
                TEG infrastructure, utilizing advanced equipment for precise measurements 
                and comprehensive documentation.
              </p>
              <ul className="space-y-3">
                {[
                  "Underground asset verification with sub-20cm accuracy",
                  "Fiber optic cable integrity testing and analysis",
                  "Gas pipeline pressure and safety assessments",
                  "Electrical grid load analysis and thermal imaging"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Dashboard Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                <BarChart3 className="w-4 h-4" />
                Data Analytics
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                AI-Powered <span className="text-primary">Analytics Platform</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Leverage our advanced analytics platform powered by AI/ML algorithms 
                to gain deep insights into your infrastructure performance, predict 
                potential failures, and optimize maintenance schedules.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-xl border border-border">
                  <div className="text-2xl font-bold text-primary mb-1">Real-Time</div>
                  <div className="text-sm text-muted-foreground">Monitoring Dashboard</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border">
                  <div className="text-2xl font-bold text-primary mb-1">Predictive</div>
                  <div className="text-sm text-muted-foreground">Maintenance Alerts</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border">
                  <div className="text-2xl font-bold text-primary mb-1">GIS</div>
                  <div className="text-sm text-muted-foreground">Asset Mapping</div>
                </div>
                <div className="bg-card p-4 rounded-xl border border-border">
                  <div className="text-2xl font-bold text-primary mb-1">Custom</div>
                  <div className="text-sm text-muted-foreground">Report Generation</div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <img 
                src={tegAnalytics} 
                alt="TEG Analytics Dashboard" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Analysis Process */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Analysis Process</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A systematic approach to deliver comprehensive insights and actionable recommendations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {analysisProcess.map((process, index) => (
              <div key={index} className="relative">
                <div className="bg-background p-6 rounded-xl border border-border shadow-soft h-full">
                  <div className="text-5xl font-bold text-primary/20 mb-4">{process.step}</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{process.title}</h3>
                  <p className="text-muted-foreground text-sm">{process.description}</p>
                </div>
                {index < analysisProcess.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Optimize Your TEG Infrastructure?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto mb-8">
            Get in touch with our experts for a comprehensive analysis of your 
            telecom, electricity, or gas infrastructure.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="secondary" size="lg">
              Schedule Consultation
            </Button>
            <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TEGExpertAnalysisPage;
