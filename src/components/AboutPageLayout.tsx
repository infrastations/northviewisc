import { ReactNode, useEffect } from "react";
import Layout from "@/components/Layout";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AboutPageLayoutProps {
  title: string;
  bengaliTitle?: string;
  children: ReactNode;
}

const AboutPageLayout = ({ title, bengaliTitle, children }: AboutPageLayoutProps) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Layout>
      {/* Page Header */}
      <section className="gradient-maroon py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              {title}
            </h1>
            {bengaliTitle && (
              <p className="text-primary-foreground/80 text-lg font-bengali">{bengaliTitle}</p>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl shadow-card p-8 md:p-12">
              {children}

              {/* Back Button */}
              <div className="mt-10 pt-8 border-t border-border">
                <Link to="/">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <ArrowLeft className="mr-2 w-4 h-4" />
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPageLayout;
