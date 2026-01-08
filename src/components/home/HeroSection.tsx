import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap, Users, Phone, Mail, MapPin, Facebook, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

import heroBg1 from "@/assets/hero-bg-1.png";
import heroBg2 from "@/assets/hero-bg-2.png";
import heroBg3 from "@/assets/hero-bg-3.png";
import heroBg4 from "@/assets/hero-bg-4.png";
import heroBg5 from "@/assets/hero-bg-5.png";
import heroBg6 from "@/assets/hero-bg-6.png";
import heroBg7 from "@/assets/hero-bg-7.png";
import heroBg8 from "@/assets/hero-bg-8.png";
import heroBg9 from "@/assets/hero-bg-9.png";
import heroBg10 from "@/assets/hero-bg-10.png";
import heroBg11 from "@/assets/hero-bg-11.png";

// Reordered: 2nd image first, then others, with 1st image at the end, plus new images
const heroImages = [heroBg2, heroBg3, heroBg4, heroBg5, heroBg6, heroBg7, heroBg8, heroBg9, heroBg10, heroBg11, heroBg1];

const HeroSection = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Base background with first image to prevent flash */}
      <div className="absolute inset-0">
        <img
          src={heroImages[0]}
          alt="School background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/60" />
      </div>
      
      {/* Background Images Slideshow */}
      {heroImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={img}
            alt={`School life ${index + 1}`}
            className="w-full h-full object-cover"
          />
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/60" />
        </div>
      ))}

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-secondary/50 rounded-full opacity-30"></div>
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-secondary rounded-full opacity-30"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge - Updated with School Code */}
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-up">
            <span className="w-2 h-2 bg-secondary rounded-full"></span>
            <span className="text-primary-foreground text-sm font-medium">School Code: 421106 • EMIS: 310079025</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-4 animate-fade-up stagger-1">
            Northview International
            <span className="block text-secondary mt-2">School & College</span>
          </h1>

          {/* School Code & EMIS under name */}
          <p className="text-primary-foreground/90 text-base md:text-lg font-medium mb-6 animate-fade-up stagger-2">
            স্কুল কোড: ৪২১১০৬ • EMIS: ৩১০০৭৯০২৫
          </p>

          {/* Subheading */}
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-up stagger-2">
            Building tomorrow's leaders with quality education and strong values
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up stagger-4">
            <Link to="/apply">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-gold-dark font-semibold px-8 py-6 text-lg shadow-gold group">
                Apply Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/about-us/school-speech">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-gold-dark px-8 py-6 text-lg shadow-gold">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 animate-fade-up stagger-5">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <GraduationCap className="w-8 h-8 text-secondary" />
              </div>
              <p className="text-3xl font-bold text-primary-foreground">500+</p>
              <p className="text-primary-foreground/70 text-sm">Students</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <p className="text-3xl font-bold text-primary-foreground">30+</p>
              <p className="text-primary-foreground/70 text-sm">Teachers</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-primary-foreground/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-secondary" />
              </div>
              <p className="text-3xl font-bold text-primary-foreground">10</p>
              <p className="text-primary-foreground/70 text-sm">Classes</p>
            </div>
          </div>

          {/* Image Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImageIndex
                    ? "bg-secondary w-8"
                    : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Contact Info Bar at Bottom - Two Rows */}
          <div className="mt-12 animate-fade-up stagger-5 space-y-4">
            {/* First Row: Established & Location */}
            <div className="flex flex-wrap justify-center items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full">
                <Calendar className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground text-sm">Established 2019</span>
              </div>

              <a 
                href="https://maps.google.com/?q=Bottola,Khilkhet,Dhaka-1229" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/20 transition-all group"
              >
                <MapPin className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground text-sm">Bottola, Khilkhet, Dhaka-1229</span>
              </a>
            </div>

            {/* Second Row: Phone, Email & Facebook */}
            <div className="flex flex-wrap justify-center items-center gap-4">
              <a 
                href="tel:+8801758158170" 
                className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/20 transition-all group"
              >
                <Phone className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground text-sm">+8801758-158170</span>
              </a>
              
              <a 
                href="mailto:northviewisc2019@gmail.com" 
                className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/20 transition-all group"
              >
                <Mail className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground text-sm hidden sm:inline">northviewisc2019@gmail.com</span>
                <span className="text-primary-foreground text-sm sm:hidden">Email Us</span>
              </a>

              <a 
                href="https://www.facebook.com/Northvcsc" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/20 transition-all group"
              >
                <Facebook className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground text-sm">Facebook</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Wave SVG */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
