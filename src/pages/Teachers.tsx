import { useEffect } from "react";
import Layout from "@/components/Layout";
import TeachersSection from "@/components/home/TeachersSection";

const Teachers = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      <div className="pt-8">
        <TeachersSection />
      </div>
    </Layout>
  );
};

export default Teachers;
