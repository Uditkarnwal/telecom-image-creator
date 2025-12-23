import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import slider1 from "@/assets/slider-1.jpg";
import slider2 from "@/assets/slider-2.jpg";
import slider3 from "@/assets/slider-3.jpg";
import slider4 from "@/assets/slider-4.jpg";
import slider5 from "@/assets/slider-5.jpg";

const slides = [
  {
    image: slider1,
    title: "Telecom Infrastructure",
    subtitle: "Optical Fiber Network Solutions",
    description: "Building India's digital backbone with advanced OFC laying and network infrastructure.",
  },
  {
    image: slider2,
    title: "Electricity Distribution",
    subtitle: "Smart Grid Solutions",
    description: "Powering progress with reliable electricity transmission and distribution networks.",
  },
  {
    image: slider3,
    title: "City Gas Distribution",
    subtitle: "Pipeline Infrastructure",
    description: "Delivering clean energy through efficient city gas pipeline networks.",
  },
  {
    image: slider4,
    title: "Network Operations Center",
    subtitle: "24/7 Monitoring & Analytics",
    description: "Real-time monitoring and data-driven infrastructure management.",
  },
  {
    image: slider5,
    title: "BharatNet Project",
    subtitle: "Rural Connectivity Mission",
    description: "Connecting Gram Panchayats with high-speed fiber optic networks.",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-20 h-full container mx-auto px-4 flex items-center">
            <div className="max-w-2xl text-background space-y-6">
              <div
                className={`inline-block px-4 py-2 bg-primary rounded-full text-sm font-medium text-primary-foreground transition-all duration-500 ${
                  index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                {slide.subtitle}
              </div>
              <h2
                className={`text-4xl md:text-5xl lg:text-6xl font-bold transition-all duration-500 ${
                  index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: "300ms" }}
              >
                {slide.title}
              </h2>
              <p
                className={`text-lg md:text-xl text-background/90 max-w-xl transition-all duration-500 ${
                  index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: "400ms" }}
              >
                {slide.description}
              </p>
              <div
                className={`flex gap-4 transition-all duration-500 ${
                  index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: "500ms" }}
              >
                <Button variant="hero" size="lg">
                  Learn More
                </Button>
                <Button variant="heroOutline" size="lg" className="border-background text-background hover:bg-background/10">
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-background/20 hover:bg-background/40 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-background/20 hover:bg-background/40 backdrop-blur-sm rounded-full flex items-center justify-center text-background transition-all"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-primary w-8"
                : "bg-background/50 hover:bg-background/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
