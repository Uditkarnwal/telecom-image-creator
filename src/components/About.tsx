import { Target, Users, Award, Shield } from "lucide-react";

const features = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To transform India's infrastructure landscape through innovative solutions and sustainable practices.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Over 200+ skilled professionals with decades of combined experience in infrastructure development.",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "ISO certified processes ensuring the highest standards of quality and safety in every project.",
  },
  {
    icon: Shield,
    title: "Trusted Partner",
    description: "Partnered with leading government and private organizations across the nation.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium">
              About TRANSTEG
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              Building India's Future Infrastructure
            </h2>
            
            <p className="text-lg text-muted-foreground">
              TRANSTEG LIFECYCLE PVT. LTD is a premier infrastructure development company 
              specializing in the transformation of telecom, electricity, and city gas networks. 
              With over 15 years of experience, we have successfully delivered 500+ projects 
              across 20+ states in India.
            </p>
            
            <p className="text-muted-foreground">
              Our commitment to excellence, innovation, and sustainability has made us a 
              trusted partner for both government agencies and private corporations. We leverage 
              cutting-edge technology and industry best practices to deliver reliable, 
              efficient, and cost-effective infrastructure solutions.
            </p>

            {/* Stats Bar */}
            <div className="flex flex-wrap gap-8 pt-6 border-t border-border">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">₹2000Cr+</div>
                <div className="text-sm text-muted-foreground mt-1">Project Value</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary">200+</div>
                <div className="text-sm text-muted-foreground mt-1">Team Members</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent">50+</div>
                <div className="text-sm text-muted-foreground mt-1">Active Clients</div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="bg-background p-6 rounded-xl shadow-soft hover:shadow-card transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
