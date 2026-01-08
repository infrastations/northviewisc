import { useEffect } from "react";
import Layout from "@/components/Layout";
import GallerySection from "@/components/home/GallerySection";

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="pt-8">
        <GallerySection />
      </div>
    </Layout>
  );
};

export default Gallery;
