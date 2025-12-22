import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>TRANSTEG LIFECYCLE PVT. LTD | Telecom, Electricity & City Gas Infrastructure</title>
        <meta 
          name="description" 
          content="TRANSTEG LIFECYCLE PVT. LTD - India's leading infrastructure company specializing in telecom, electricity distribution, and city gas networks. 500+ projects across 20+ states." 
        />
        <meta name="keywords" content="telecom infrastructure, electricity distribution, city gas, India, TRANSTEG, tower installation, smart grid, pipeline network" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Services />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
