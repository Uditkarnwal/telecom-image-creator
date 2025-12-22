import { MapPin, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "5G Network Expansion",
    location: "Maharashtra",
    category: "Telecom",
    status: "Completed",
    year: "2024",
    description: "Deployed 150+ 5G towers across major cities in Maharashtra.",
    color: "primary",
  },
  {
    title: "Smart Grid Implementation",
    location: "Gujarat",
    category: "Electricity",
    status: "Completed",
    year: "2023",
    description: "Complete smart grid system for 5 districts with advanced metering.",
    color: "secondary",
  },
  {
    title: "City Gas Pipeline Network",
    location: "Uttar Pradesh",
    category: "City Gas",
    status: "Ongoing",
    year: "2024",
    description: "400km pipeline network connecting 3 major cities.",
    color: "accent",
  },
  {
    title: "Rural Electrification",
    location: "Rajasthan",
    category: "Electricity",
    status: "Completed",
    year: "2023",
    description: "Electrified 200+ remote villages with sustainable solutions.",
    color: "secondary",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
            Our Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore our landmark projects that showcase our expertise and commitment 
            to transforming India's infrastructure.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Color Bar */}
              <div className={`h-2 ${
                project.color === "primary" ? "bg-primary" : 
                project.color === "secondary" ? "bg-secondary" : "bg-accent"
              }`} />
              
              <div className="p-8">
                {/* Category & Status */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.color === "primary" ? "bg-primary/10 text-primary" : 
                    project.color === "secondary" ? "bg-secondary/10 text-secondary" : "bg-accent/10 text-accent"
                  }`}>
                    {project.category}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === "Completed" 
                      ? "bg-secondary/10 text-secondary" 
                      : "bg-primary/10 text-primary"
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6">{project.description}</p>

                {/* Meta */}
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {project.year}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12">
          <Button variant="heroOutline" size="lg">
            View All Projects
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
