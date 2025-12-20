import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import WelcomeSection from "@/components/home/WelcomeSection";
import NewsEventsSection from "@/components/home/NewsEventsSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import GallerySection from "@/components/home/GallerySection";
import TeachersSection from "@/components/home/TeachersSection";
import ContactSection from "@/components/home/ContactSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <WelcomeSection />
      <NewsEventsSection />
      <WhyChooseSection />
      <GallerySection />
      <TeachersSection />
      <ContactSection />
    </Layout>
  );
};

export default Index;
