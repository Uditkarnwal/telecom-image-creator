import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppForm from "@/components/WhatsAppForm";
import { Button } from "@/components/ui/button";
import { Download, Play } from "lucide-react";
import transtegLogo from "@/assets/transteg-logo.png";

const TEGPage = () => {
  return (
    <>
      <Helmet>
        <title>T-TEG App | TRANSTEG LIFECYCLE PVT. LTD</title>
        <meta
          name="description"
          content="Download the T-TEG mobile app for telecom, electricity and city gas infrastructure management."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-[132px]">
          {/* Hero Section */}
          <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                T-TEG Mobile App
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Real-time documentation engine for telecom, electricity & city gas infrastructure
              </p>
            </div>
          </section>

          {/* Video Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="relative rounded-2xl overflow-hidden shadow-elevated bg-card">
                  <video
                    controls
                    className="w-full aspect-video"
                    poster=""
                  >
                    <source src="/videos/teg-demo.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </section>

          {/* Download Section */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto">
                <div className="bg-card rounded-2xl p-8 shadow-elevated flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={transtegLogo}
                      alt="T-TEG Logo"
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-2xl font-bold text-foreground mb-2">
                      Download T-TEG App
                    </h2>
                    <p className="text-muted-foreground mb-4">
                      Get the app on your Android device for seamless infrastructure management
                    </p>
                    <Button size="lg" className="gap-2">
                      <Download className="w-5 h-5" />
                      Download APK
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-foreground text-center mb-12">
                App Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                {[
                  {
                    title: "Real-time GPS",
                    description: "Accurate GPS positioning with less than 20cm accuracy",
                  },
                  {
                    title: "Auto Documentation",
                    description: "Automatic capture of trench depth and asset details",
                  },
                  {
                    title: "Live Dashboards",
                    description: "Track progress and material consumption in real-time",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="bg-card rounded-xl p-6 shadow-elevated text-center"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Play className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <WhatsAppForm />
      </div>
    </>
  );
};

export default TEGPage;
