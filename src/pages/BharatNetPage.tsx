import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { 
  Globe, 
  Calendar, 
  Target, 
  AlertTriangle, 
  CheckCircle,
  TrendingUp,
  Building,
  Wifi,
  Cable,
  Users,
  MapPin,
  IndianRupee
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import bharatnetHero from "@/assets/bharatnet-hero.jpg";
import gramPanchayat from "@/assets/bharatnet-gram-panchayat.jpg";
import fiberLaying from "@/assets/bharatnet-fiber-laying.jpg";

const BharatNetPage = () => {
  const phase1Challenges = [
    {
      title: "Fragmented Execution",
      description: "Multiple CPSUs and subcontractors caused coordination failures."
    },
    {
      title: "BSNL's Financial Strain",
      description: "Limited maintenance capacity due to BSNL's financial constraints."
    },
    {
      title: "Weak Accountability",
      description: "A 2021 CAG report noted no penalties for maintenance failures, leading to outages."
    },
    {
      title: "Logistical Barriers",
      description: "Difficult terrain and decentralized operations hindered progress."
    }
  ];

  const phase2Stats = [
    { value: "214,325", label: "GPs Connected" },
    { value: "693,303 km", label: "Fiber Laid" },
    { value: "1,281,564", label: "FTTH Connections" },
    { value: "104,574", label: "Wi-Fi Hotspots" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0">
          <img 
            src={bharatnetHero} 
            alt="BharatNet Rural Connectivity" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/80 to-background"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-10">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Globe className="w-4 h-4" />
              Digital India Initiative
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              About <span className="text-primary">BharatNet</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Transforming Rural Connectivity - India's ambitious project to deliver high-speed 
              broadband to 250,000+ Gram Panchayats across 625,000 villages.
            </p>
          </div>
        </div>
      </section>

      {/* Project Genesis */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Calendar className="w-4 h-4" />
                Project Genesis (2011-2013)
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Birth of <span className="text-primary">Digital India</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Launched in <span className="text-foreground font-semibold">October 2011</span> as the 
                  National Optical Fibre Network (NOFN), rebranded <span className="text-foreground font-semibold">BharatNet in 2015</span>, 
                  the project aims to deliver high-speed broadband (100 Mbps) to ~250,000 Gram Panchayats (GPs), 
                  covering 625,000 villages under India's Digital India initiative.
                </p>
                <p>
                  Designed as a <span className="text-foreground font-semibold">middle-mile network</span>, 
                  it leverages optical fiber from CPSUs (BSNL, RailTel, PowerGrid) to connect block headquarters 
                  to GPs, enabling e-governance, e-health, e-education, and agricultural services.
                </p>
                <p>
                  Funded by the <span className="text-foreground font-semibold">Universal Service Obligation Fund (USOF)</span>, 
                  now Digital Bharat Nidhi, it seeks to bridge the urban-rural digital divide.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src={gramPanchayat} 
                alt="Gram Panchayat with WiFi" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Phase I */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target className="w-4 h-4" />
              Phase I (2014-2017)
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Initial Rollout & <span className="text-primary">Challenges</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-primary" />
                  Progress Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  Stagnation marked 2011-2014, with only <span className="text-foreground font-semibold">350 km of 300,000 km</span> of 
                  fiber laid. Post-2014, the project gained momentum with increased funding and Digital India alignment.
                </p>
                <p>
                  Phase I connected <span className="text-foreground font-semibold">~122,000 GPs by December 2017</span>, 
                  laying 300,000 km of fiber, but faced operational challenges with poor network availability.
                </p>
                <div className="bg-destructive/10 p-4 rounded-lg mt-4">
                  <p className="text-destructive text-sm">
                    BSNL claimed 150,000 GPs connected, but &gt;70% suffered poor reliability, with only a fraction operational.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <AlertTriangle className="w-6 h-6 text-destructive" />
                  Phase I Challenges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {phase1Challenges.map((challenge, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm">{challenge.title}</h4>
                        <p className="text-muted-foreground text-sm">{challenge.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Phase II */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img 
                src={fiberLaying} 
                alt="Fiber Cable Installation" 
                className="rounded-2xl shadow-elevated w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/10 rounded-2xl -z-10"></div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Cable className="w-4 h-4" />
                Phase II (2017-2023)
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Expanded <span className="text-primary">Coverage</span>
              </h2>
              <div className="space-y-4 text-muted-foreground mb-8">
                <p>
                  Targeted <span className="text-foreground font-semibold">150,000 additional GPs</span> using 
                  underground/aerial fiber, radio, and satellite by August 2023, with State-led, CPSU-led, 
                  and Private Sector-led models.
                </p>
                <p>
                  By May 2025, 214,325 GPs were connected, with 693,303 km of fiber, 1,281,564 FTTH connections, 
                  and 104,574 Wi-Fi hotspots. Only 199,000 villages (30.4%) had broadband by January 2025.
                </p>
                <p className="text-destructive">
                  Maintenance issues persisted, with tenders addressing repairs, yet reliable connectivity 
                  was limited to ~50,000 GPs.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {phase2Stats.map((stat, index) => (
                  <div key={index} className="bg-card p-4 rounded-xl border border-border text-center">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Phase III */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 text-primary-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Building className="w-4 h-4" />
              Phase III (2023-2025)
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Future of Rural Connectivity
            </h2>
            <p className="text-lg opacity-90 max-w-3xl mx-auto">
              Approved in August 2023 with <span className="font-semibold">₹1.39 lakh crore</span>, 
              Phase III targets all 640,000 villages by upgrading 164,000 GPs and connecting 47,000 new GPs 
              using a ring topology IP-MPLS network.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-primary-foreground/10 p-6 rounded-xl backdrop-blur-sm">
              <Building className="w-10 h-10 mb-4" />
              <h3 className="font-semibold text-lg mb-2">Three-Tier Structure</h3>
              <p className="text-sm opacity-80">
                BSNL provides bandwidth at 7,269 blocks, private players manage middle-mile connectivity 
                with 10-year maintenance contracts, and BharatNet Udyamis deliver last-mile via PPP.
              </p>
            </div>
            <div className="bg-primary-foreground/10 p-6 rounded-xl backdrop-blur-sm">
              <MapPin className="w-10 h-10 mb-4" />
              <h3 className="font-semibold text-lg mb-2">NOC & GIS Platform</h3>
              <p className="text-sm opacity-80">
                Includes Centralized/State NOCs (CNOC/S-NOCs), a GIS platform, and oversight by 
                Project Implementation Agencies (PIAs), Independent Engineers (IEs), and BSNL local teams.
              </p>
            </div>
            <div className="bg-primary-foreground/10 p-6 rounded-xl backdrop-blur-sm">
              <IndianRupee className="w-10 h-10 mb-4" />
              <h3 className="font-semibold text-lg mb-2">₹1.39 Lakh Crore Investment</h3>
              <p className="text-sm opacity-80">
                Massive government investment to ensure complete rural connectivity across all 
                640,000 villages in India by 2025.
              </p>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-flex flex-wrap justify-center gap-4">
              <div className="bg-primary-foreground/20 px-6 py-3 rounded-full">
                <span className="font-bold">640,000</span> Target Villages
              </div>
              <div className="bg-primary-foreground/20 px-6 py-3 rounded-full">
                <span className="font-bold">164,000</span> GP Upgrades
              </div>
              <div className="bg-primary-foreground/20 px-6 py-3 rounded-full">
                <span className="font-bold">47,000</span> New GPs
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BharatNetPage;
