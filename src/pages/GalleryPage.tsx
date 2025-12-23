import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppForm from "@/components/WhatsAppForm";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";
import gallery9 from "@/assets/gallery-9.jpg";
import gallery10 from "@/assets/gallery-10.jpg";

const galleryImages = [
  { src: gallery1, alt: "Team at exhibition booth" },
  { src: gallery2, alt: "Product demonstration at C-DOT" },
  { src: gallery3, alt: "T-TEG equipment display" },
  { src: gallery4, alt: "Team collaboration" },
  { src: gallery5, alt: "BSNL 4G/5G event" },
  { src: gallery6, alt: "Nationwide telecom event" },
  { src: gallery7, alt: "BSNL partnership meeting" },
  { src: gallery8, alt: "Equipment showcase" },
  { src: gallery9, alt: "Product presentation" },
  { src: gallery10, alt: "Field site inspection" },
];

const GalleryPage = () => {
  return (
    <>
      <Helmet>
        <title>Gallery | TRANSTEG LIFECYCLE PVT. LTD</title>
        <meta
          name="description"
          content="Explore TRANSTEG's presence at industry events, exhibitions, and field operations showcasing our telecom infrastructure solutions."
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-[132px]">
          {/* Hero Section */}
          <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Our Gallery
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our presence at industry events, exhibitions, and field operations
              </p>
            </div>
          </section>

          {/* Gallery Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {galleryImages.map((image, index) => (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-xl aspect-square shadow-elevated hover:shadow-lg transition-all duration-300"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4">
                        <p className="text-white text-sm font-medium">{image.alt}</p>
                      </div>
                    </div>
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

export default GalleryPage;
