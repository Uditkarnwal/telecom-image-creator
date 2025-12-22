import { Radio, Zap, Flame, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Radio,
    title: "Telecom Infrastructure",
    description: "End-to-end telecom solutions including tower installation, fiber optic networks, and 5G infrastructure deployment.",
    color: "primary",
    features: ["Tower Installation & Maintenance", "Fiber Optic Network", "5G Infrastructure", "Site Acquisition"],
  },
  {
    icon: Zap,
    title: "Electricity Distribution",
    description: "Comprehensive power distribution solutions from substations to last-mile connectivity for urban and rural areas.",
    color: "secondary",
    features: ["Substation Setup", "Underground Cabling", "Smart Grid Solutions", "Power Line Maintenance"],
  },
  {
    icon: Flame,
    title: "City Gas Distribution",
    description: "Complete city gas network development including pipeline laying, metering systems, and safety implementations.",
    color: "accent",
    features: ["Pipeline Network", "Gas Metering Systems", "Safety Compliance", "Industrial Connections"],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-services">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Expertise
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Comprehensive Infrastructure Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            We deliver excellence across three core sectors of India's infrastructure 
            development with proven expertise and innovative approaches.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                service.color === "primary" ? "bg-primary" : 
                service.color === "secondary" ? "bg-secondary" : "bg-accent"
              }`}>
                <service.icon className={`w-8 h-8 ${
                  service.color === "primary" ? "text-primary-foreground" : 
                  service.color === "secondary" ? "text-secondary-foreground" : "text-accent-foreground"
                }`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-foreground/80">
                    <CheckCircle className={`w-4 h-4 ${
                      service.color === "primary" ? "text-primary" : 
                      service.color === "secondary" ? "text-secondary" : "text-accent"
                    }`} />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button variant="ghost" className="group-hover:text-primary transition-colors p-0">
                Learn More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
