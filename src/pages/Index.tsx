import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import HeroSlider from "@/components/HeroSlider";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import TEGButton from "@/components/TEGButton";
import Footer from "@/components/Footer";
import WhatsAppForm from "@/components/WhatsAppForm";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>TRANSTEG LIFECYCLE PVT. LTD | Telecom, Electricity & City Gas Infrastructure</title>
        <meta 
          name="description" 
          content="TRANSTEG LIFECYCLE PVT. LTD - India's first TEG aggregation platform connecting utility companies with verified vendors for telecom, electricity, and city gas infrastructure." 
        />
        <meta name="keywords" content="TEG platform, telecom infrastructure, electricity distribution, city gas, India, TRANSTEG, aggregation platform, utility vendors" />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-[132px]">
          <HeroSlider />
          <Hero />
          <Services />
          <Projects />
          <Contact />
          <TEGButton />
        </main>
        <Footer />
        <WhatsAppForm />
      </div>
    </>
  );
};

export default Index;
